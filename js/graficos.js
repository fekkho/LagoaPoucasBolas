// Lagoa Poucas Bolas — opções gráficas. A escolha fica guardada neste aparelho.

const Gfx = {
  key: 'lpb-graficos',
  toque: matchMedia('(pointer: coarse)').matches,

  modos: {
    auto: { nome: 'Automático', desc: 'Bonito e econômico. Se o aparelho não der conta, a resolução baixa sozinha.', resolucao: 'media', quadros: '60', efeitos: 'normais' },
    leve: { nome: 'Leve', desc: 'Gasta o mínimo: esquenta menos e poupa bateria.', resolucao: 'baixa', quadros: '30', efeitos: 'simples' },
    maximo: { nome: 'Máximo', desc: 'Tudo no talo. Pede um aparelho forte e esquenta mais.', resolucao: 'alta', quadros: 'livre', efeitos: 'completos' },
  },
  campos: [
    { id: 'resolucao', nome: 'Resolução', opcoes: [['baixa', 'Baixa'], ['media', 'Média'], ['alta', 'Alta']] },
    { id: 'quadros', nome: 'Quadros por segundo', opcoes: [['30', '30'], ['60', '60'], ['livre', 'Sem limite']] },
    { id: 'efeitos', nome: 'Efeitos', opcoes: [['simples', 'Simples'], ['normais', 'Normais'], ['completos', 'Completos']] },
  ],

  modo: 'auto',
  opcoes: {},

  load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(this.key)); } catch (e) { /* bloqueado ou estragado */ }
    const { resolucao, quadros, efeitos } = this.modos.auto;
    this.opcoes = { resolucao, quadros, efeitos };
    if (!s) return;
    if (s.modo === 'custom') {
      for (const c of this.campos) if (c.opcoes.some(o => o[0] === s[c.id])) this.opcoes[c.id] = s[c.id];
      this.modo = 'custom';
    } else if (this.modos[s.modo]) this.setModo(s.modo, true);
  },
  save() {
    try { localStorage.setItem(this.key, JSON.stringify({ modo: this.modo, ...this.opcoes })); } catch (e) { /* bloqueado */ }
  },
  setModo(id, quiet) {
    const { resolucao, quadros, efeitos } = this.modos[id];
    this.modo = id;
    this.opcoes = { resolucao, quadros, efeitos };
    if (!quiet) this.save();
  },
  setCampo(id, valor) {
    this.opcoes[id] = valor;
    const igual = Object.keys(this.modos).find(m => this.campos.every(c => this.modos[m][c.id] === this.opcoes[c.id]));
    this.modo = igual || 'custom';
    this.save();
  },

  // ---------- o que o jogo consulta ----------
  get simples() { return this.opcoes.efeitos === 'simples'; },
  // resolução: teto de pixels por ponto da tela e de pixels no total
  get limite() {
    return {
      baixa: [1.25, 1.0e6],
      media: this.toque ? [1.75, 1.7e6] : [2, 3.7e6],
      alta: [3, 8.4e6],
    }[this.opcoes.resolucao];
  },
  // quantas vezes por segundo o cenário e o personagem são repintados
  get cenaFps() { return { simples: 15, normais: 30, completos: 120 }[this.opcoes.efeitos]; },
  get genteFps() { return { simples: 12, normais: 20, completos: 60 }[this.opcoes.efeitos]; },
  get poses() { return { simples: 12, normais: 16, completos: 32 }[this.opcoes.efeitos]; },
  // intervalo mínimo entre quadros, em ms (com folga para telas de 60, 120 e 144 Hz)
  intervalo(ativo) {
    if (this.opcoes.quadros === 'livre') return 0;
    return ativo && this.opcoes.quadros === '60' ? 10.5 : 26;
  },
};
Gfx.load();
