// Lagoa Poucas Bolas — telas em HTML (menu, ajuda, pausa, resultados, álbum).

const UI = {
  screens: ['menu', 'help', 'pause', 'over', 'album', 'shop', 'rank', 'worlds', 'admin', 'gfx'],
  albumTab: 'lagoa',
  rankBack: 'menu',
  rankTab: 'semana',
  current: 'menu',
  shopBack: 'menu',
  shopTab: 'vara',
  shopItem: null,
  albumBack: 'menu',

  $(id) { return document.getElementById(id); },

  init() {
    this.$('btn-play').onclick = () => startRound();
    this.$('btn-album').onclick = () => this.openAlbum('menu');
    this.$('btn-help').onclick = () => this.show('help');
    this.$('btn-help-back').onclick = () => this.showMenu();
    this.$('btn-pause').onclick = () => pauseGame();
    this.$('btn-resume').onclick = () => resumeGame();
    this.$('btn-quit').onclick = () => quitToMenu();
    this.$('btn-again').onclick = () => startRound();
    this.$('btn-over-album').onclick = () => this.openAlbum('over');
    this.$('btn-over-menu').onclick = () => quitToMenu();
    this.$('btn-album-back').onclick = () => this.back();
    this.$('btn-shop').onclick = () => (Cloud.logged ? this.showShop('menu') : Cloud.login());
    this.$('btn-over-shop').onclick = () => this.showShop('over');
    this.$('btn-shop-back').onclick = () => this.back();
    this.$('btn-buy').onclick = () => this.buyOrEquip();
    for (const id of ['corpo_m', 'corpo_f']) this.$(id).onclick = () => this.setBody(id);
    this.$('week').onclick = () => { this.rankTab = 'semana'; this.showRank('menu'); };
    this.$('btn-rank').onclick = () => this.showRank('menu');
    this.$('btn-over-rank').onclick = () => this.showRank('over');
    this.$('btn-rank-back').onclick = () => this.back();
    this.$('scene-prev').onclick = () => this.stepScene(-1);
    this.$('scene-next').onclick = () => this.stepScene(1);
    this.$('btn-worlds').onclick = () => this.showWorlds();
    this.$('btn-worlds-back').onclick = () => this.back();
    this.$('btn-admin').onclick = () => this.showAdmin();
    this.$('btn-admin-back').onclick = () => this.back();
    this.$('btn-admin-toggle').onclick = () => this.toggleMaintenance();
    this.$('btn-admin-refresh').onclick = () => this.loadAdmin();
    this.$('btn-login').onclick = () => Cloud.login();
    this.$('btn-logout').onclick = () => Cloud.logout();
    this.$('btn-gfx').onclick = () => this.showGfx('menu');
    this.$('btn-pause-gfx').onclick = () => this.showGfx('pause');
    this.$('btn-gfx-back').onclick = () => this.back();
    const mute = this.$('btn-mute');
    const speaker = '<path d="M4 9h4l5-4v14l-5-4H4z"/>';
    const setMuteIcon = () => {
      mute.innerHTML = `<svg viewBox="0 0 24 24">${speaker}${Sfx.muted
        ? '<path d="M17 9l5 5M22 9l-5 5"/>'
        : '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'}</svg>`;
    };
    setMuteIcon();
    mute.onclick = () => {
      Sfx.muted = !Sfx.muted;
      Save.data.muted = Sfx.muted;
      Save.persist();
      setMuteIcon();
      Sfx.init();
    };
  },

  // telas que cobrem o jogo: não vale a pena animar a água atrás delas
  covers() { return ['shop', 'worlds', 'rank', 'album', 'help', 'admin', 'pause'].includes(this.current); },

  hideAll() {
    for (const s of this.screens) this.$(s).classList.add('hidden');
  },

  show(id) {
    this.hideAll();
    this.$(id).classList.remove('hidden');
    this.current = id;
  },

  // volta de álbum, loja ou ajuda para a tela de onde o jogador veio
  back() {
    if (this.current === 'gfx' && this.gfxBack === 'pause') { this.show('pause'); return; }
    if (!['gfx', 'album', 'shop', 'help', 'rank', 'worlds', 'admin'].includes(this.current)) return;
    const to = this.current === 'album' ? this.albumBack : this.current === 'shop' ? this.shopBack : this.current === 'rank' ? this.rankBack : 'menu';
    if (to === 'over') this.show('over');
    else this.showMenu();
  },

  // ---------- OPÇÕES GRÁFICAS ----------
  showGfx(back) {
    this.gfxBack = back;
    this.show('gfx');
    this.renderGfx();
  },
  renderGfx() {
    const pick = (id, label, on, action) => {
      const b = this.el('button', '', label);
      b.setAttribute('aria-pressed', on);
      b.onclick = () => {
        action();
        applyGfx();
        this.renderGfx();
        [...this.$('gfx').querySelectorAll('[aria-pressed]')].find(x => x.dataset.id === id).focus({ preventScroll: true });
      };
      b.dataset.id = id;
      return b;
    };
    this.$('gfx-modes').replaceChildren(...Object.entries(Gfx.modos).map(([id, m]) => pick(id, m.nome, Gfx.modo === id, () => Gfx.setModo(id))));
    this.$('gfx-desc').textContent = Gfx.modo === 'custom' ? 'Do seu jeito.' : Gfx.modos[Gfx.modo].desc;
    this.$('gfx-rows').replaceChildren(...Gfx.campos.map(c => {
      const row = this.el('div', 'gfx-row'), set = this.el('div', 'bodies');
      set.setAttribute('role', 'group');
      set.setAttribute('aria-label', c.nome);
      set.append(...c.opcoes.map(([v, nome]) => pick(`${c.id}-${v}`, nome, Gfx.opcoes[c.id] === v, () => Gfx.setCampo(c.id, v))));
      row.append(this.el('span', '', c.nome), set);
      return row;
    }));
  },

  // ---------- CONTA ----------
  updateAccount() {
    const p = Cloud.logged ? Cloud.player : null;
    const on = Cloud.logged, closed = !!Cloud.maint && !Cloud.admin, locked = on && !Save.unlocked(Save.cenario);
    this.$('play-hint').textContent = closed ? 'Em manutenção' : !on ? 'Entre com o Discord' : locked ? 'Cenário bloqueado' : '2 minutos, 3 iscas';
    this.$('btn-play').disabled = closed || locked || !!this.connecting;
    this.$('btn-play').classList.toggle('locked', locked);
    this.$('btn-again').disabled = closed;
    this.$('maint').classList.toggle('hidden', !Cloud.maint);
    this.$('maint-text').textContent = Cloud.maint || '';
    this.$('btn-admin').classList.toggle('hidden', !Cloud.admin);
    this.$('btn-login').classList.toggle('hidden', on);
    this.$('btn-logout').classList.toggle('hidden', !on);
    this.$('account').classList.toggle('guest', !on);

    // cartão do jogador
    const d = Save.data, xp = Save.xp(), n = nivelDe(xp), top = n >= NIVEL_MAX;
    const from = xpDoNivel(n), to = xpDoNivel(n + 1), part = top ? 1 : (xp - from) / (to - from);
    this.$('account-name').textContent = p ? p.nome : 'Visitante';
    this.$('account-title').textContent = p ? tituloDe(n, Save.fem()) : 'Entre para pescar e salvar';
    this.$('account-level').textContent = n;
    this.$('account-ring').style.setProperty('--p', `${part * 100}%`);
    this.$('account-ring').title = `Nível ${n}`;
    this.$('account-bar').style.width = `${part * 100}%`;
    this.$('account-xp').textContent = top ? 'Nível máximo' : `Faltam ${(to - xp).toLocaleString('pt-BR')} XP para o nível ${n + 1}`;
    const key = p ? `${p.nome}|${p.foto}` : '';
    if (this.picKey !== key) { // não recarrega a foto à toa
      this.picKey = key;
      this.$('account-pic').replaceChildren(this.avatar(p || { nome: '?' }));
    }
    const num = v => v.toLocaleString('pt-BR');
    this.$('menu-stats').innerHTML = [['Recorde', num(d.bestScore)], ['Peixes', num(d.totalFish)], ['Partidas', num(d.games)]]
      .map(([k, v]) => `<span><b>${v}</b>${k}</span>`).join('');
  },

  // ---------- ESCOLHA DO CENÁRIO NO MENU ----------
  stepScene(dir) {
    const i = CENARIOS.findIndex(c => c.id === Save.cenario);
    this.goScene(CENARIOS[(i + dir + CENARIOS.length) % CENARIOS.length].id);
  },
  goScene(id) {
    if (id === Save.cenario) return;
    Sfx.init();
    Sfx.slide();
    enterScene(id);
    this.renderScene();
    this.updateAccount();
    const cv = this.$('game');
    cv.classList.remove('swap');
    void cv.offsetWidth; // reinicia a transição
    cv.classList.add('swap');
  },
  // o que falta para abrir o cenário
  requirements(c) {
    const prev = CENARIOS[CENARIOS.indexOf(c) - 1];
    if (!prev || Save.unlocked(c.id)) return [];
    const found = Save.speciesFound(prev.id), all = fishOf(prev.id).length;
    return [
      { ok: Save.nivel() >= c.nivel, texto: `Chegar ao nível ${c.nivel} (você está no ${Save.nivel()})` },
      { ok: found === all, texto: `Pescar todas as espécies de ${prev.nome} (${found} de ${all})` },
    ];
  },
  renderScene() {
    const c = CENARIO_BY_ID[Save.cenario], open = Save.unlocked(c.id), all = fishOf(c.id).length, found = Save.speciesFound(c.id);
    this.locked = !open;
    this.$('menu-world').textContent = c.nome;
    this.$('scene-lock').classList.toggle('hidden', open);
    const info = this.$('scene-info');
    if (open) info.innerHTML = `<p>${c.desc}</p><p class="found">${found === all ? 'Álbum completo' : `${found} de ${all} espécies`}</p>`;
    else info.innerHTML = `<ul class="reqs">${this.requirements(c).map(r => `<li class="${r.ok ? 'ok' : ''}">${r.texto}</li>`).join('')}</ul>`;
    this.$('scene-dots').replaceChildren(...CENARIOS.map(x => {
      const b = document.createElement('button');
      b.className = (x === c ? 'on' : '') + (Save.unlocked(x.id) ? '' : ' shut');
      b.title = x.nome;
      b.setAttribute('aria-label', x.nome);
      b.onclick = () => this.goScene(x.id);
      return b;
    }));
  },
  avatar(p) {
    const letter = document.createElement('span');
    letter.className = 'avatar';
    letter.textContent = (p.nome || '?').charAt(0).toUpperCase();
    if (!p.foto) return letter;
    const img = document.createElement('img');
    img.className = 'avatar';
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => img.replaceWith(letter);
    img.src = p.foto;
    return img;
  },

  // enquanto a conta carrega não dá para jogar, para a partida não ficar sem dono
  setConnecting(on) {
    this.connecting = on;
    this.$('btn-play').disabled = on;
    this.$('btn-shop').disabled = on;
    this.$('btn-login').disabled = on;
    this.$('login-label').textContent = on ? 'Conectando…' : 'Entrar com Discord';
    if (!on) {
      if (this.current === 'menu') this.showMenu();
      else this.updateAccount();
    }
  },

  notice(text) {
    const n = this.$('notice');
    n.textContent = text;
    n.classList.remove('hidden');
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => n.classList.add('hidden'), 6000);
  },

  // situação do salvamento, na tela de resultado
  setSync(r, status, detail) {
    if (status === 'saved') { this.rankCache = {}; if (this.current === 'menu') this.loadWeek(); }
    if (status === 'error' && this.current !== 'over') this.notice(`Partida não salva. ${detail}`);
    if (r !== run) return;
    const el = this.$('over-sync');
    el.className = `sync ${status}`;
    el.textContent = {
      guest: 'Partida sem conta: não foi salva.',
      saving: 'Salvando na sua conta…',
      saved: 'Salvo na sua conta.',
      error: `Não salvou. ${detail} `,
    }[status];
    if (status === 'error' && !detail.includes('validada')) {
      const b = document.createElement('button');
      b.className = 'link';
      b.textContent = 'Tentar de novo';
      b.onclick = () => Cloud.finishRun(r);
      el.appendChild(b);
    }
  },

  // ---------- RANKING ----------
  showRank(back) {
    this.rankBack = back;
    this.show('rank');
    this.loadRank();
  },

  // guarda cada ranking por 1 minuto, para não perguntar ao banco à toa
  rankCache: {},
  ranking(tipo) {
    const key = `${tipo}|${Cloud.logged}`, c = this.rankCache[key];
    if (c && Date.now() - c.em < 60000) return c.dados;
    const cache = this.rankCache;
    const dados = Cloud.queue // espera a última partida terminar de salvar
      .then(() => (tipo === 'pessoal' ? Cloud.rpc('lagoa_minhas') : Cloud.rpc('lagoa_ranking', { p_tipo: tipo })));
    cache[key] = { em: Date.now(), dados };
    dados.catch(() => { delete cache[key]; });
    return dados;
  },

  // a semana vira na segunda-feira, meia-noite de Brasília (mesma regra do banco)
  weekLeft(now = Date.now()) {
    const br = new Date(now - 3 * 3600e3), dia = (br.getUTCDay() + 6) % 7;
    const fim = Date.UTC(br.getUTCFullYear(), br.getUTCMonth(), br.getUTCDate() + 7 - dia) + 3 * 3600e3;
    const h = Math.ceil((fim - now) / 3600e3);
    return h > 48 ? `${Math.floor(h / 24)} dias` : h > 1 ? `${h} horas` : 'menos de 1 hora';
  },

  el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  },
  // retrato pequeno do cenário, pintado uma vez só
  thumbs: {},
  sceneThumb(id) {
    if (!CENARIO_BY_ID[id]) id = 'lagoa';
    if (!this.thumbs[id]) {
      const cv = document.createElement('canvas');
      cv.width = 400;
      cv.height = 220;
      const g = cv.getContext('2d');
      g.scale(0.5, 0.5);
      Art.drawThumb(g, 800, 440, 170, 415, 2, 0.5, id);
      this.thumbs[id] = `url(${cv.toDataURL('image/jpeg', 0.85)})`;
    }
    return this.thumbs[id];
  },

  // ---------- CARTÃO DA SEMANA, NO MENU ----------
  async loadWeek() {
    const box = this.$('week-list');
    this.$('week-left').textContent = `Zera em ${this.weekLeft()}`;
    if (!Cloud.configured() || !location.protocol.startsWith('http')) { this.$('week').classList.add('hidden'); return; }
    const say = text => box.replaceChildren(this.el('p', 'week-msg', text));
    if (!box.childElementCount) say('Carregando…');
    const ticket = this.weekTicket = {};
    try {
      const d = await this.ranking('semana');
      if (ticket !== this.weekTicket) return;
      if (!d.top.length) { say('Ninguém pescou nesta semana. O 1º lugar está livre!'); return; }
      const rows = d.top.slice(0, 5);
      if (d.eu && !rows.some(r => r.eu)) rows.splice(rows.length < 5 ? rows.length : 4, 1, d.eu);
      box.replaceChildren(...rows.map(r => {
        const row = this.el('span', `week-row p${Math.min(r.pos, 4)}${r.eu ? ' me' : ''}`);
        row.append(this.el('b', 'pos', r.pos), this.avatar(r), this.el('span', 'who', r.eu ? 'Você' : r.nome), this.el('b', 'pts', r.pontos.toLocaleString('pt-BR')));
        return row;
      }));
    } catch (e) {
      if (ticket === this.weekTicket) say('Não deu para carregar o ranking.');
    }
  },

  // ---------- PÁGINA DE RANKING ----------
  async loadRank() {
    const tab = this.rankTab, list = this.$('rank-list'), pod = this.$('podium'), me = this.$('rank-me');
    this.$('rank-tabs').replaceChildren(...[['semana', 'Semana'], ['geral', 'Geral'], ['pessoal', 'Minhas']].map(([id, nome]) => {
      const b = this.el('button', '', nome);
      b.setAttribute('aria-pressed', id === tab);
      b.onclick = () => { this.rankTab = id; this.loadRank(); };
      return b;
    }));
    this.$('rank-hint').textContent = {
      semana: `A melhor partida de cada um. Zera em ${this.weekLeft()}.`,
      geral: 'A melhor partida de cada um, desde sempre.',
      pessoal: 'Suas 20 melhores partidas.',
    }[tab];
    const body = this.$('rank-body');
    const msg = (text, label, action) => {
      body.classList.add('solo');
      const p = this.el('p', 'rank-msg', text);
      list.replaceChildren(p);
      pod.replaceChildren();
      me.replaceChildren();
      if (!label) return;
      const b = this.el('button', 'btn', label);
      b.onclick = action;
      p.append(document.createElement('br'), b);
    };
    const ticket = this.rankTicket = {};
    if (tab === 'pessoal' && !Cloud.logged) {
      msg('Entre para ver suas melhores partidas.', 'Entrar com Discord', () => Cloud.login());
      return;
    }
    msg('Carregando…');
    let data;
    try {
      data = await this.ranking(tab);
    } catch (e) {
      if (ticket === this.rankTicket) msg(Cloud.message(e), Cloud.configured() ? 'Tentar de novo' : null, () => this.loadRank());
      return;
    }
    if (ticket !== this.rankTicket) return;
    const rows = tab === 'pessoal' ? data : data.top;
    if (!rows.length) {
      msg(tab === 'semana' ? 'Ninguém pescou nesta semana ainda. O primeiro lugar está livre.' : 'Nenhuma partida registrada ainda.');
      return;
    }
    body.classList.remove('solo');
    list.scrollTop = body.scrollTop = 0;
    if (tab === 'pessoal') {
      pod.className = 'podium mine';
      pod.replaceChildren(this.bestCard(rows));
      list.replaceChildren(...rows.map(r => this.rankRow(r, rows[0].pontos, true)));
      me.replaceChildren();
      return;
    }
    pod.className = 'podium';
    pod.replaceChildren(...[0, 1, 2].map(i => this.podiumPlace(rows[i], i)));
    const rest = rows.slice(3);
    list.replaceChildren(...rest.map(r => this.rankRow(r, rows[0].pontos)));
    if (!rest.length) list.replaceChildren(this.el('p', 'rank-msg', 'Do 4º lugar em diante ainda está tudo livre.'));
    me.replaceChildren(...this.myPlace(data, rows));
  },

  podiumPlace(r, i) {
    const box = this.el('div', `place p${i + 1}${r && r.eu ? ' me' : ''}`);
    const who = this.el('div', 'place-who'), base = this.el('div', 'place-base');
    if (!r) {
      who.append(this.avatar({ nome: '?' }), this.el('b', 'who', 'Vaga livre'));
      base.append(this.el('span', 'place-n', i + 1));
      box.classList.add('vago');
    } else {
      who.append(this.avatar(r), this.el('b', 'who', r.nome), this.el('small', '', r.nivel ? `Nível ${r.nivel}` : ''));
      base.style.backgroundImage = `linear-gradient(rgba(8,16,21,0.25), rgba(8,16,21,0.82)), ${this.sceneThumb(r.cenario)}`;
      base.append(this.el('span', 'place-n', r.pos), this.el('b', 'place-pts', r.pontos.toLocaleString('pt-BR')),
        this.el('small', '', (CENARIO_BY_ID[r.cenario] || CENARIOS[0]).nome), this.el('small', 'rod', (ITEM_BY_ID[r.vara] || ITEM_BY_ID.vara_bambu).nome));
    }
    box.append(who, base);
    return box;
  },

  // resumo da aba "Minhas"
  bestCard(rows) {
    const b = rows[0], num = v => v.toLocaleString('pt-BR');
    const card = this.el('div', 'best-card');
    card.style.backgroundImage = `linear-gradient(rgba(8,16,21,0.2), rgba(8,16,21,0.88) 75%), ${this.sceneThumb(b.cenario)}`;
    const st = this.el('div', 'best-stats');
    for (const [k, v] of [['Peixes', num(b.peixes)], ['Média', num(Math.round(rows.reduce((s, r) => s + r.pontos, 0) / rows.length))], ['Partidas', num(Save.data.games)]]) {
      const s = this.el('span', '', k);
      s.prepend(this.el('b', '', v));
      st.append(s);
    }
    card.append(this.el('span', 'best-label', 'Sua melhor partida'), this.el('b', 'best-pts', num(b.pontos)),
      this.el('span', '', `${(CENARIO_BY_ID[b.cenario] || CENARIOS[0]).nome}, ${this.day(b.fim)}`), st);
    return card;
  },
  day(d) { return new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }); },

  rankRow(r, lider, mine) {
    const row = this.el('div', `rank-row${r.eu ? ' me' : ''}${mine && r.pos === 1 ? ' top' : ''}`);
    row.style.setProperty('--w', `${Math.max(2, (r.pontos / lider) * 100)}%`);
    const vara = (ITEM_BY_ID[r.vara] || ITEM_BY_ID.vara_bambu).nome, onde = (CENARIO_BY_ID[r.cenario] || CENARIOS[0]).nome;
    const pic = this.el('i', 'spot');
    pic.style.backgroundImage = this.sceneThumb(r.cenario);
    const who = this.el('div', 'who');
    who.append(this.el('b', '', mine ? this.day(r.fim) : r.nome), this.el('small', '', mine ? `${onde}, ${r.peixes} peixes, ${vara}` : `${r.nivel ? `Nível ${r.nivel}, ` : ''}${onde}, ${vara}`));
    row.append(this.el('span', 'pos', `${r.pos}º`));
    if (!mine) row.append(this.avatar(r));
    row.append(who, pic, this.el('b', 'pts', r.pontos.toLocaleString('pt-BR')));
    return row;
  },

  // rodapé: onde você está e quanto falta para subir
  myPlace(data, rows) {
    const eu = data.eu;
    if (!eu) {
      const p = this.el('div', 'my-hint');
      const b = this.el('button', 'btn', Cloud.logged ? 'Ir pescar' : 'Entrar com Discord');
      b.onclick = () => (Cloud.logged ? this.showMenu() : Cloud.login());
      p.append(this.el('span', '', Cloud.logged ? 'Você ainda não aparece neste ranking.' : 'Entre para disputar o ranking.'), b);
      return [p];
    }
    const acima = rows.filter(r => r.pontos > eu.pontos).pop(), num = v => v.toLocaleString('pt-BR');
    const naLista = rows.some(r => r.eu);
    const hint = !acima ? 'Você está em primeiro. Segura essa vara!'
      : naLista ? `Faltam ${num(acima.pontos - eu.pontos + 1)} pontos para passar ${acima.nome}.`
        : `Faltam ${num(acima.pontos - eu.pontos + 1)} pontos para entrar no top ${rows.length}.`;
    if (naLista) return [this.el('p', 'my-hint', hint)]; // a sua linha já está destacada na lista
    const row = this.rankRow({ ...eu, eu: true }, rows[0].pontos);
    return [this.el('p', 'my-hint', hint), row];
  },

  updateCoins() {
    for (const el of document.querySelectorAll('.coins')) el.textContent = Save.data.coins.toLocaleString('pt-BR');
  },

  showMenu() {
    this.$('menu-album').textContent = `${Save.speciesFound()} de ${FISH.length}`;
    this.$('menu-gfx').textContent = { auto: 'Auto', leve: 'Leve', maximo: 'Máximo' }[Gfx.modo] || 'Seu jeito';
    this.renderScene();
    this.updateCoins();
    this.updateAccount();
    this.loadWeek();
    // a entrada animada só aparece na primeira vez
    if (this.menuSeen) this.$('menu').classList.add('seen');
    this.menuSeen = true;
    this.show('menu');
  },

  // barra com o nível atual e quanto falta para o próximo
  levelBar() {
    const xp = Save.xp(), n = nivelDe(xp), top = n >= NIVEL_MAX;
    const from = xpDoNivel(n), to = xpDoNivel(n + 1);
    const el = document.createElement('div');
    el.className = 'level';
    el.innerHTML = `<b>Nível ${n}</b><i><u style="width:${top ? 100 : ((xp - from) / (to - from)) * 100}%"></u></i>` +
      `<small>${top ? 'Nível máximo' : `${(xp - from).toLocaleString('pt-BR')} / ${(to - from).toLocaleString('pt-BR')} XP`}</small>`;
    return el;
  },

  showResults(run, isBest) {
    const lv = this.$('over-level');
    lv.replaceChildren(this.levelBar());
    const say = text => { const p = document.createElement('p'); p.textContent = text; lv.appendChild(p); };
    if (run.nivel1 > run.nivel0) say(`Subiu para o nível ${run.nivel1}! Prêmio de ${run.premio.toLocaleString('pt-BR')} moedas.`);
    for (const c of CENARIOS) if (!run.abertos0.includes(c.id) && Save.unlocked(c.id)) say(`Cenário liberado: ${c.nome}. Escolha no menu.`);    this.$('over-score').textContent = run.score;
    this.$('over-best').textContent = isBest ? 'Novo recorde pessoal!' : `Recorde pessoal: ${Save.data.bestScore}`;
    this.$('over-best').classList.toggle('gold', isBest);

    const perfect = run.catches.filter(c => c.perfect).length;
    this.$('over-summary').innerHTML =
      `<span><b>${run.catches.length}</b> peixes</span>` +
      `<span><b>${perfect}</b> perfeitos</span>` +
      `<span><b>x${run.best}</b> maior combo</span>` +
      `<span><b>+${run.coins}</b> moedas</span>` +
      `<span><b>+${run.xp}</b> XP</span>`;

    // agrupa capturas por espécie
    const byId = {};
    for (const c of run.catches) {
      const g = byId[c.id] || (byId[c.id] = { n: 0, best: 0, pts: 0 });
      g.n++;
      g.pts += c.pts;
      g.best = Math.max(g.best, c.cm);
    }
    const list = this.$('over-list');
    list.innerHTML = '';
    const ids = Object.keys(byId).sort((a, b) =>
      RARITY_ORDER.indexOf(FISH_BY_ID[b].raridade) - RARITY_ORDER.indexOf(FISH_BY_ID[a].raridade));
    if (!ids.length) {
      list.innerHTML = '<p class="empty">Nenhum peixe dessa vez... a água é traiçoeira!</p>';
    }
    for (const id of ids) {
      const sp = FISH_BY_ID[id];
      const g = byId[id];
      const row = document.createElement('div');
      row.className = 'catch-row';
      const cv = this.fishCanvas(sp, 70, 40, false);
      row.appendChild(cv);
      const isNew = run.newSpecies.includes(id);
      const info = document.createElement('div');
      info.className = 'catch-info';
      info.innerHTML =
        `<div><b style="color:${RARITIES[sp.raridade].cor}">${sp.nome}</b>${isNew ? ' <span class="badge">NOVO</span>' : ''}</div>` +
        `<small>x${g.n} · maior ${fmtCm(g.best)}</small>`;
      row.appendChild(info);
      const pts = document.createElement('div');
      pts.className = 'catch-pts';
      pts.textContent = `+${g.pts}`;
      row.appendChild(pts);
      list.appendChild(row);
    }
    this.show('over');
  },

  fishCanvas(sp, w, h, silhouette) {
    const dpr = Math.min(4, (window.devicePixelRatio || 1) * 2);
    const c = document.createElement('canvas');
    c.width = w * dpr;
    c.height = h * dpr;
    c.style.width = w + 'px';
    c.style.height = h + 'px';
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    // caixa = largura e altura do desenho em relação ao corpo; mid = quanto o centro dele foge do corpo
    const caixa = sp.caixa || (sp.forma ? [1.2, 1.6] : [1.06, 1.55]);
    const mid = { raia: 0.2, lula: 0.06 }[sp.forma] || (sp.extras.includes('bico') ? -0.11 : 0.02);
    const fitW = (w * 0.86) / (sp.len * caixa[0]);
    const fitH = (h * 0.8) / (sp.len * sp.h * caixa[1] + 6);
    const s = Math.min(fitW, fitH);
    Art.drawFish(g, sp, w / 2 + sp.len * s * mid, h / 2, s, 1, 0.3, { silhouette: silhouette ? '#3a4b52' : null });
    return c;
  },

  openAlbum(back) {
    this.albumTab = Save.cenario;
    this.showAlbum(back);
    this.$('album-grid').scrollTop = 0;
  },

  showAlbum(back) {
    this.albumBack = back;
    const grid = this.$('album-grid');
    grid.innerHTML = '';
    const album = Save.data.album;
    const tabs = this.$('album-tabs');
    tabs.replaceChildren(...CENARIOS.map(c => {
      const b = document.createElement('button');
      b.textContent = `${c.nome} ${Save.speciesFound(c.id)}/${fishOf(c.id).length}`;
      b.className = c.id === this.albumTab ? 'on' : '';
      b.onclick = () => { this.albumTab = c.id; this.showAlbum(back); grid.scrollTop = 0; };
      return b;
    }));
    this.$('album-count').textContent = `${Save.speciesFound()}/${FISH.length} espécies`;
    const sorted = fishOf(this.albumTab).sort((a, b) => RARITY_ORDER.indexOf(a.raridade) - RARITY_ORDER.indexOf(b.raridade));
    for (const sp of sorted) {
      const e = album[sp.id];
      const known = e && e.count > 0;
      const rar = RARITIES[sp.raridade];
      const card = document.createElement('div');
      card.className = 'fish-card' + (known ? '' : ' unknown');
      card.style.setProperty('--rar', rar.cor);
      card.appendChild(this.fishCanvas(sp, 150, 84, !known));
      const body = document.createElement('div');
      body.className = 'fish-body';
      body.innerHTML = known
        ? `<div class="fish-name">${sp.nome}</div>
           <div class="rar">${rar.nome}</div>
           <p class="fish-desc">${sp.desc}</p>
           <div class="fish-stats"><span>Pescados <b>${e.count}</b></span><span>Recorde <b>${fmtCm(e.best)}</b></span></div>`
        : `<div class="fish-name">???</div>
           <div class="rar">${rar.nome}</div>
           <p class="fish-desc">Ainda não pescado. Tamanho: ${sp.size[0]} a ${sp.size[1]} cm.</p>`;
      card.appendChild(body);
      grid.appendChild(card);
    }
    this.show('album');
  },

  // ---------- LOJA ----------
  showShop(back) {
    this.shopBack = back;
    this.shopItem = this.shopDefault(this.shopTab);
    this.renderShop();
    this.show('shop');
  },

  // os especiais (de código) ficam no fim da aba, depois do mais caro
  shopItems(tab) {
    return ITEMS.filter(i => i.slot === tab).sort((a, b) => !!a.exclusivo - !!b.exclusivo || a.preco - b.preco);
  },
  // o que aparece na prévia ao abrir a aba
  shopDefault(tab) { return ITEM_BY_ID[(Save.look[tab] || Save.look.chapeu).id]; },

  renderShop() {
    this.updateCoins();
    for (const id of ['corpo_m', 'corpo_f']) this.$(id).setAttribute('aria-pressed', Save.data.look.corpo === id);
    const tabs = this.$('shop-tabs');
    tabs.innerHTML = '';
    for (const s of [...SLOTS, { id: 'codigo', nome: 'Código' }]) {
      const b = document.createElement('button');
      b.textContent = s.id === 'barba' && Save.fem() ? 'Cabelo' : s.nome;
      b.className = s.id === this.shopTab ? 'on' : '';
      b.onclick = () => {
        this.shopTab = s.id;
        this.shopItem = this.shopDefault(s.id);
        this.renderShop();
        this.$('shop-grid').scrollTop = 0;
      };
      tabs.appendChild(b);
    }

    const grid = this.$('shop-grid');
    const scroll = grid.scrollTop;
    grid.innerHTML = '';
    const onCode = this.shopTab === 'codigo';
    this.$('shop-code').classList.toggle('hidden', !onCode);
    grid.classList.toggle('hidden', onCode);
    if (onCode) this.renderCode();
    let especial = false;
    for (const item of this.shopItems(this.shopTab)) {
      if (item.exclusivo && !especial) { especial = true; grid.appendChild(this.el('h3', 'shop-sep', 'Chapéus especiais')); }
      const owned = Save.owns(item), on = Save.equipped(item);
      const card = document.createElement('button');
      card.className = 'shop-card' + (item === this.shopItem ? ' sel' : '') + (on ? ' on' : '');
      card.appendChild(this.itemCanvas(item, 150, 96));
      const name = document.createElement('b');
      name.textContent = Save.view(item).nome;
      card.appendChild(name);
      const st = document.createElement('span');
      if (on) { st.className = 'st equipped'; st.textContent = 'Equipado'; }
      else if (owned) { st.className = 'st'; st.textContent = item.exclusivo ? 'Exclusivo' : item.preco ? 'Comprado' : 'Grátis'; }
      else if (item.exclusivo) { st.className = 'st only'; st.textContent = 'Só com código'; }
      else {
        st.className = 'st price' + (Save.data.coins < item.preco ? ' poor' : '');
        st.innerHTML = `<i class="coin"></i>${item.preco.toLocaleString('pt-BR')}`;
      }
      card.appendChild(st);
      card.onclick = () => { this.shopItem = item; this.renderShop(); };
      grid.appendChild(card);
    }
    grid.scrollTop = scroll;
    this.renderShopInfo();
  },

  renderShopInfo() {
    const item = this.shopItem;
    this.$('shop-name').textContent = Save.view(item).nome;
    this.$('shop-desc').textContent = item.desc || 'Só visual: não muda a pescaria.';
    const pct = v => `${v > 1 ? '+' : '−'}${Math.round(Math.abs(v - 1) * 100)}%`;
    const fx = [];
    if (item.slot === 'vara') {
      if (item.zona !== 1) fx.push(`Zona verde ${pct(item.zona)}`);
      if (item.puxada !== 1) fx.push(`Puxada ${pct(item.puxada)}`);
      if (item.fuga !== 1) fx.push(`Fuga do peixe ${pct(item.fuga)}`);
      if (item.sorte !== 1) fx.push(`Chance de raros ${pct(item.sorte)}`);
      if (!fx.length) fx.push('Sem bônus');
    }
    this.$('shop-fx').innerHTML = fx.map(f => `<span>${f}</span>`).join('');
    const btn = this.$('btn-buy');
    const missing = item.preco - Save.data.coins;
    if (Save.equipped(item)) { btn.textContent = 'Equipado'; btn.disabled = true; }
    else if (Save.owns(item)) { btn.textContent = 'Equipar'; btn.disabled = false; }
    else if (item.exclusivo) { btn.textContent = 'Resgatar com código'; btn.disabled = false; }
    else if (missing > 0) { btn.textContent = `Faltam ${missing.toLocaleString('pt-BR')} moedas`; btn.disabled = true; }
    else { btn.textContent = `Comprar por ${item.preco.toLocaleString('pt-BR')}`; btn.disabled = false; }
  },

  // troca entre pescador e pescadora
  async setBody(id) {
    if (Save.data.look.corpo === id || this.bodyBusy) return;
    Sfx.init();
    this.bodyBusy = true;
    try {
      if (Cloud.logged) await Cloud.shop('equip', ITEM_BY_ID[id]);
      else Save.equip(ITEM_BY_ID[id]);
      Sfx.equip();
    } catch (e) {
      this.notice(Cloud.message(e));
    }
    this.bodyBusy = false;
    if (this.current === 'shop') this.renderShop();
  },

  async buyOrEquip() {
    const item = this.shopItem;
    Sfx.init();
    if (item.exclusivo && !Save.owns(item)) { this.shopTab = 'codigo'; this.renderShop(); return; }
    if (Cloud.logged) {
      const action = Save.owns(item) ? 'equip' : 'buy';
      const btn = this.$('btn-buy');
      btn.disabled = true;
      btn.textContent = action === 'buy' ? 'Comprando…' : 'Equipando…';
      try {
        await Cloud.shop(action, item);
        Sfx[action]();
      } catch (e) {
        this.notice(Cloud.message(e));
      }
      if (this.current === 'shop') this.renderShop();
      return;
    }
    if (Save.owns(item)) { if (Save.equip(item)) Sfx.equip(); }
    else if (Save.buy(item)) Sfx.buy();
    this.renderShop();
  },

  renderCode() {
    const form = this.$('shop-code'), input = this.$('code-input'), msg = this.$('code-msg'), btn = this.$('btn-code');
    msg.textContent = '';
    form.onsubmit = async e => {
      e.preventDefault();
      const codigo = input.value.trim();
      if (!codigo || btn.disabled) return;
      Sfx.init();
      btn.disabled = true;
      msg.className = 'code-msg';
      msg.textContent = 'Conferindo…';
      try {
        const item = await Cloud.redeem(codigo);
        input.value = '';
        input.blur();
        msg.textContent = '';
        Sfx.newFish();
        this.notice(`Código aceito: ${item.nome} é seu!`);
        if (this.current === 'shop') {
          this.shopTab = item.slot;
          this.shopItem = item;
          this.renderShop();
          this.$('shop-grid').querySelector('.sel').scrollIntoView({ block: 'center' });
        }
      } catch (err) {
        msg.className = 'code-msg bad';
        msg.textContent = Cloud.message(err);
      }
      btn.disabled = false;
    };
  },

  // miniatura: o pescador com o item, enquadrado na parte que muda
  itemCanvas(item, w, h) {
    const fem = Save.fem();
    const alto = ['viseira', 'bone', 'gorro', 'balde', 'palha', 'capitao', 'nenhum', 'bandana', 'aviador'].includes(item.tipo);
    const [fx, fy, s] = item.tipo === 'betta' ? [-4, -80, 1.6] : {
      vara: [66, -62, 0.62], chapeu: alto ? [6, -70, 2] : [6, -76, 1.6], casaco: [4, -26, 1.45],
      calca: [18, 8, 1.6], barba: fem ? [0, -52, 1.45] : [10, -50, 1.95], pele: [6, -60, 2],
      rosto: [13, -62, 2.4], pet: [-42, -28, 1.42],
    }[item.slot];
    const dpr = Math.min(3, (window.devicePixelRatio || 1) * 1.5);
    const c = document.createElement('canvas');
    c.width = w * dpr;
    c.height = h * dpr;
    const g = c.getContext('2d');
    g.setTransform(dpr * s, 0, 0, dpr * s, dpr * (w / 2 - fx * s), dpr * (h / 2 - fy * s));
    const look = Save.resolveLook({ [item.slot]: item.id });
    if (item.slot === 'pet') { g.translate(-44, 0); Extras.pet(g, item, 1); }
    else Angler.draw(g, look, 0, 0);
    return c;
  },

  // chamado a cada quadro: anima a prévia grande enquanto a loja está aberta
  tick(t) {
    if (this.current !== 'shop' || !this.shopItem || state === 'play' || state === 'catch') return;
    const c = this.$('shop-canvas');
    const w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; }
    const g = c.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, pw, ph);
    // a figura vai de x -72 a 156 e de y -134 a 46
    const s = Math.min(w / 236, h / 190);
    g.setTransform(dpr * s, 0, 0, dpr * s, dpr * (w / 2 - 42 * s), dpr * (h / 2 + 44 * s));
    g.fillStyle = '#4b3a2a';
    g.fillRect(-72, 8, 92, 6);
    g.fillStyle = '#7a5f44';
    g.fillRect(-72, 0, 92, 9);
    const look = Save.resolveLook({ [this.shopItem.slot]: this.shopItem.id });
    g.save();
    g.translate(-44, 0);
    Extras.pet(g, look.pet, t);
    g.restore();
    Angler.draw(g, look, t, 0);
  },

  // ---------- CENÁRIOS ----------
  showWorlds() {
    const grid = this.$('world-grid');
    grid.replaceChildren(...CENARIOS.map(c => {
      const open = Save.unlocked(c.id), here = c.id === Save.cenario;
      const card = document.createElement('article');
      card.className = `world${open ? '' : ' locked'}${here ? ' on' : ''}`;
      const cv = document.createElement('canvas');
      cv.width = 800;
      cv.height = 440;
      const g = cv.getContext('2d');
      Art.drawThumb(g, 800, 440, 170, 415, 2, 1, c.id);
      const fs = fishOf(c.id);
      [[fs[2], 250, 250, 1], [fs[8], 520, 300, -1], [fs[0], 620, 225, -1]].forEach(([f, x, y, dir]) =>
        Art.drawFish(g, f, x, y, 1.3, dir, 1, { silhouette: open ? null : 'rgba(6,16,22,0.8)' }));
      const body = document.createElement('div');
      body.className = 'world-body';
      const reqs = this.requirements(c);
      body.innerHTML = `<h3>${c.nome}</h3><p>${c.desc}</p>` +
        (open ? `<p class="found">${Save.speciesFound(c.id)} de ${fs.length} espécies no álbum</p>` : '') +
        (reqs.length ? `<ul class="reqs">${reqs.map(r => `<li class="${r.ok ? 'ok' : ''}">${r.texto}</li>`).join('')}</ul>` : '');
      const b = document.createElement('button');
      b.className = 'btn' + (open && !here ? ' big' : '');
      b.textContent = !open ? 'Bloqueado' : here ? 'Você está aqui' : 'Ir para cá';
      b.disabled = !open || here;
      b.onclick = () => { enterScene(c.id); this.showMenu(); };
      body.appendChild(b);
      card.append(cv, body);
      return card;
    }));
    this.show('worlds');
  },

  // ---------- PAINEL DE MANUTENÇÃO ----------
  showAdmin() {
    this.show('admin');
    this.loadAdmin();
  },

  async loadAdmin(st) {
    const info = this.$('admin-info'), btn = this.$('btn-admin-toggle');
    btn.disabled = true;
    try {
      st = st || await Cloud.panel();
      this.adminOn = st.manutencao;
      this.$('admin-state').textContent = st.manutencao ? 'Em manutenção' : 'No ar';
      this.$('admin-state').className = st.manutencao ? 'off' : 'on';
      info.textContent = st.abertas === 0
        ? 'Ninguém está em partida agora.'
        : `${st.abertas} ${st.abertas === 1 ? 'partida em andamento' : 'partidas em andamento'}.`;
      if (document.activeElement !== this.$('admin-msg')) this.$('admin-msg').value = st.aviso || '';
      btn.textContent = st.manutencao ? 'Voltar ao ar' : 'Pausar o jogo';
      btn.disabled = false;
    } catch (e) {
      info.textContent = Cloud.message(e);
    }
  },

  async toggleMaintenance() {
    const btn = this.$('btn-admin-toggle');
    btn.disabled = true;
    try {
      this.loadAdmin(await Cloud.setMaintenance(!this.adminOn, this.$('admin-msg').value.trim()));
    } catch (e) {
      this.$('admin-info').textContent = Cloud.message(e);
      btn.disabled = false;
    }
  },
};

function fmtCm(cm) {
  return cm.toFixed(1).replace('.', ',') + ' cm';
}
