// Lagoa Poucas Bolas — conta com Discord, progresso na nuvem e rankings (Supabase).
// O projeto Supabase fica em js/config.js; as tabelas e regras, em supabase/lagoa.sql.
// Jogar e usar a loja exigem login; álbum, ranking e ajuda abrem sem conta.

const Cloud = {
  lib: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.min.js',
  storageKey: 'lpb-auth',

  logged: false,
  player: null, // { nome, foto }
  admin: false, // só mostra o botão do painel; quem confere de verdade é o banco
  maint: null, // aviso de manutenção, quando o jogo está pausado
  queue: Promise.resolve(),
  _client: null,

  configured() { return !!(CONFIG.supabaseUrl && CONFIG.supabaseKey); },

  // carrega o Supabase só quando precisa
  client() {
    if (!this.configured()) return Promise.reject(new Error('sem_config'));
    if (!this._client) {
      this._client = new Promise((ok, fail) => {
        const create = () => ok(window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, {
          auth: { storageKey: this.storageKey, flowType: 'pkce' },
        }));
        if (window.supabase) return create();
        const s = document.createElement('script');
        s.src = this.lib;
        s.onload = create;
        s.onerror = () => { this._client = null; s.remove(); fail(new Error('rede')); };
        document.head.append(s);
      });
    }
    return this._client;
  },

  async rpc(name, args) {
    const sb = await this.client();
    const { data, error } = await sb.rpc(name, args);
    if (error) throw error;
    return data;
  },

  // uma gravação por vez, na ordem em que aconteceram
  enqueue(fn) {
    const p = this.queue.then(fn);
    this.queue = p.catch(() => {});
    return p;
  },

  message(e) {
    const m = (e && e.message) || '';
    if (e && (e.code === 'PGRST202' || e.code === '42883')) return 'O banco da Lagoa precisa ser atualizado.';
    if (m.includes('sem_config')) return 'O login ainda não foi configurado.';
    if (m.includes('manutencao')) return 'O jogo está em manutenção. Volte daqui a pouco.';
    if (m.includes('cenario_bloqueado')) return 'Este cenário ainda está bloqueado para você.';
    if (m.includes('codigo_invalido')) return 'Código inválido ou vencido.';
    if (m.includes('codigo_usado')) return 'Você já resgatou este código.';
    if (m.includes('partida_invalida')) return 'Esta partida não pôde ser validada.';
    if (m.includes('compra_recusada')) return 'Compra recusada: moedas insuficientes.';
    if (m.includes('sem_discord')) return 'Entre usando uma conta do Discord.';
    return 'Sem conexão com o servidor. Tente de novo.';
  },

  // ---------- conta ----------
  async init() {
    if (!this.configured() || !location.protocol.startsWith('http')) return;
    this.checkStatus();
    setInterval(() => this.checkStatus(), 60000);
    const q = new URLSearchParams(location.search);
    if (q.has('error')) {
      history.replaceState(null, '', location.pathname);
      UI.notice(q.get('error') === 'access_denied' ? 'Login cancelado.' : 'O Discord não concluiu o login. Tente de novo.');
      return;
    }
    let stored = false;
    try { stored = !!localStorage.getItem(this.storageKey); } catch (e) { /* bloqueado */ }
    if (!stored && !q.has('code')) return;

    UI.setConnecting(true);
    const connect = async () => {
      const sb = await this.client();
      const { data } = await sb.auth.getSession();
      if (!data.session) return null;
      return this.rpc('lagoa_entrar', { p_local: Save.exportLocal() });
    };
    try {
      const st = await Promise.race([
        connect(),
        new Promise((_, fail) => setTimeout(() => fail(new Error('tempo')), 12000)),
      ]);
      if (st) {
        this.logged = true;
        this.player = { nome: st.nome, foto: st.foto };
        this.admin = !!st.admin;
        Save.applyServer(st);
        Save.loadScene();
        enterScene(Save.cenario);
      } else if (q.has('code')) {
        UI.notice('O Discord não concluiu o login. Tente de novo.');
      }
    } catch (e) {
      UI.notice(`${this.message(e)} Não deu para abrir sua conta: recarregue a página.`);
    }
    UI.setConnecting(false);
  },

  async login() {
    if (!this.configured()) { UI.notice('O login ainda não foi configurado.'); return; }
    if (!location.protocol.startsWith('http')) {
      UI.notice('O login só funciona no site, não no arquivo aberto direto do computador.');
      return;
    }
    UI.setConnecting(true);
    try {
      const sb = await this.client();
      const { error } = await sb.auth.signInWithOAuth({
        provider: 'discord',
        options: { redirectTo: location.origin + location.pathname, scopes: 'identify' },
      });
      if (error) throw error;
    } catch (e) {
      UI.setConnecting(false);
      UI.notice(this.message(e));
    }
  },

  async logout() {
    await this.queue;
    try { await (await this.client()).auth.signOut({ scope: 'local' }); } catch (e) { /* sai mesmo sem rede */ }
    try { localStorage.removeItem(this.storageKey); } catch (e) { /* bloqueado */ }
    this.logged = false;
    this.player = null;
    this.admin = false;
    Save.load();
    enterScene(Save.cenario);
    UI.showMenu();
  },

  // ---------- partidas ----------
  startRun(run) {
    if (!this.logged) return;
    run.cloudId = this.enqueue(() => this.rpc('lagoa_iniciar', { p_cenario: run.cenario }));
    run.cloudId.catch(e => {
      // o banco recusou: melhor avisar agora do que no fim da partida
      const m = (e && e.message) || '';
      if (m.includes('manutencao')) this.checkStatus();
      if (m.includes('manutencao') || m.includes('cenario_bloqueado') || e.code === 'PGRST202') abortRound(run, this.message(e));
    });
  },

  // ---------- manutenção ----------
  async checkStatus() {
    if (document.hidden && this.statusSeen) return;
    try {
      const st = await this.rpc('lagoa_status');
      this.statusSeen = true;
      this.maint = st.manutencao ? (st.aviso || 'Voltamos daqui a pouco.') : null;
    } catch (e) { return; } // sem resposta: fica como estava
    UI.updateAccount();
  },

  panel() { return this.rpc('lagoa_painel'); },
  async setMaintenance(on, aviso) {
    const st = await this.rpc('lagoa_manutencao', { p_ligar: on, p_aviso: aviso });
    this.maint = st.manutencao ? (st.aviso || 'Voltamos daqui a pouco.') : null;
    UI.updateAccount();
    return st;
  },

  async finishRun(run) {
    if (!run.cloudId) { UI.setSync(run, 'guest'); return; }
    UI.setSync(run, 'saving');
    try {
      const st = await this.enqueue(async () => this.rpc('lagoa_terminar', {
        p_partida: await run.cloudId,
        p_peixes: run.catches.map(c => ({ id: c.id, cm: c.cm, combo: c.combo, perfeito: c.perfect })),
      }));
      this.apply(st);
      UI.setSync(run, 'saved');
    } catch (e) {
      UI.setSync(run, 'error', this.message(e));
    }
  },

  // ---------- loja ----------
  async shop(action, item) {
    const st = await this.enqueue(() => this.rpc(action === 'buy' ? 'lagoa_comprar' : 'lagoa_equipar', { p_item: item.id }));
    this.apply(st);
  },

  // devolve o item que o código liberou
  async redeem(codigo) {
    const r = await this.enqueue(() => this.rpc('lagoa_resgatar', { p_codigo: codigo }));
    this.apply(r.estado);
    return ITEM_BY_ID[r.item];
  },

  apply(st) {
    if (!this.logged) return;
    Save.applyServer(st, state === 'over' || state === 'menu' ? null : run);
    UI.updateCoins();
  },
};
