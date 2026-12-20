// Lagoa Poucas Bolas — a pescadora: corpo, cabelos e a versão feminina de cada item.
// O item comprado é o mesmo para os dois personagens; aqui só muda o nome e o desenho.
// ITENS_F: id do item -> o que troca na versão feminina (o que não aparece fica igual).
//   decote = gola aberta · cinto = cor do cinto · enfeite = [tipo, x, y, cor] por cima do chapéu

const ITENS_F = {
  // chapéus
  chapeu_bone:      { enfeite: ['flor', -4, -70, '#d8c7a0'] },
  chapeu_boneaz:    { enfeite: ['flor', -4, -70, '#e8e4d8'] },
  chapeu_bonepreto: { enfeite: ['flor', -4, -70, '#c2607e'] },
  chapeu_gorro:     { nome: 'Gorro com pompom', enfeite: ['pompom', 5, -83, '#e6d9c4'] },
  chapeu_balde:     { nome: 'Chapéu de pescadora', enfeite: ['flor', -2, -71, '#d98a5a'] },
  chapeu_palha:     { nome: 'Chapéu de praia', tipo: 'praia' },
  chapeu_capitao:   { nome: 'Quepe de capitã', enfeite: ['laco', -6, -69, '#d9ac3e'] },
  chapeu_coroa:     { nome: 'Tiara da Rainha Bolota', tipo: 'tiara' },
  chapeu_viseira:   { enfeite: ['laco', -6, -68.5, '#3f7f8c'] },
  chapeu_bandana:   { nome: 'Lenço com laço', tipo: 'lenco' },
  chapeu_aviador:   { nome: 'Gorro de aviadora', enfeite: ['laco', 1, -52, '#c9a862'] },
  chapeu_cowboy:    { nome: 'Chapéu de vaqueira', cor: '#b08a62', cor2: '#7a3040', enfeite: ['pena', -4, -69, '#e8dcc6'] },
  chapeu_fedora:    { nome: 'Chapéu de aba larga', tipo: 'abalarga' },
  chapeu_mineiro:   { enfeite: ['flor', -2, -74, '#e8e4d8'] },
  chapeu_cartola:   { nome: 'Cartola com véu', tipo: 'minicartola' },
  chapeu_viking:    { nome: 'Elmo de valquíria', tipo: 'valquiria' },
  chapeu_pirata:    { nome: 'Tricórnio de capitã pirata', enfeite: ['flor', -6, -75, '#c23a52'] },
  chapeu_polvo:     { enfeite: ['laco', -3, -90, '#f0c8a0'] },
  chapeu_tubarao:   { nome: 'Capuz de tubaroa', enfeite: ['laco', -4, -79, '#d06a7e'] },
  chapeu_samurai:   { nome: 'Kabuto de onna-musha', enfeite: ['flor', -5, -70, '#f0b8c4'] },
  chapeu_escafandro: { enfeite: ['flor', -5, -76, '#e0705a'] },
  chapeu_aureola:   { enfeite: ['flor', -5, -70, '#fff3c8'] },
  chapeu_fogo:      { nome: 'Tiara de fogo', enfeite: ['flor', -6, -68, '#ffb35c'] },
  chapeu_betta:     { enfeite: ['flor', 13, -71, '#f0b8c4'] },

  // casacos
  casaco_oliva:    { nome: 'Jaqueta oliva acinturada', cinto: '#33281e' },
  casaco_marinho:  { nome: 'Jaqueta marinho acinturada', cinto: '#1c2834' },
  casaco_xadrez:   { nome: 'Camisa xadrez amarrada', decote: true, cinto: '#662822' },
  casaco_colete:   { decote: true, cinto: '#5c4f34' },
  casaco_chuva:    { nome: 'Capa de chuva acinturada', cinto: '#8a6614' },
  casaco_couro:    { nome: 'Jaqueta de couro curta', decote: true, cinto: '#1d1411' },
  casaco_moletom:  { cor: '#8c7480', cor2: '#6d5964' },
  casaco_listras:  { nome: 'Blusa de marinheira', decote: true, cinto: '#2a3f5c' },
  casaco_florida:  { nome: 'Blusa florida', decote: true, cinto: '#f0b45a' },
  casaco_salva:    { cinto: '#1d2226' },
  casaco_puffer:   { nome: 'Acolchoada com cinto', cinto: '#2c1016' },
  casaco_terno:    { nome: 'Blazer alinhado', tipo: 'blazer', cinto: '#15161b' },
  casaco_capitao:  { nome: 'Casaco de capitã', cinto: '#d9ac3e' },
  casaco_quimono:  { decote: true },
  casaco_armadura: { nome: 'Armadura de valquíria', cinto: '#b08a3c' },
  casaco_neon:     { cinto: '#48e0e6' },
  casaco_manto:    { nome: 'Manto da rainha', cinto: '#d9ac3e' },

  // calças
  calca_jeans:    { nome: 'Jeans justo' },
  calca_caqui:    { nome: 'Saia cáqui', tipo: 'saia' },
  calca_camufla:  { nome: 'Legging verde-mata' },
  calca_galocha:  { nome: 'Legging com galochas' },
  calca_moletom:  { nome: 'Legging preta' },
  calca_bermuda:  { nome: 'Shorts' },
  calca_couro:    { nome: 'Saia de couro', tipo: 'saia', meia: '#2a211e' },
  calca_xadrez:   { nome: 'Saia xadrez', tipo: 'saia', risco: 'xadrez', meia: '#2c2326' },
  calca_social:   { nome: 'Saia social', tipo: 'saia', meia: '#3a3234' },
  calca_pirata:   { nome: 'Saia listrada pirata', tipo: 'saia', risco: 'listras' },
  calca_neon:     { nome: 'Legging neon' },

  // a aba "Barba" vira "Cabelo"
  barba_curta:      { nome: 'Cabelo castanho', tipo: 'longo' },
  barba_nenhuma:    { nome: 'Cabelo curtinho', tipo: 'curtinho' },
  barba_bigode:     { nome: 'Chanel', tipo: 'chanel' },
  barba_ruiva:      { nome: 'Ondas ruivas', tipo: 'ondas' },
  barba_grisalha:   { nome: 'Coque grisalho', tipo: 'coque' },
  barba_velho:      { nome: 'Cabeleira da velha do rio', tipo: 'cabeleira' },
  barba_preta:      { nome: 'Cabelo preto liso', tipo: 'longo' },
  barba_loira:      { nome: 'Rabo de cavalo loiro', tipo: 'rabo' },
  barba_cavanhaque: { nome: 'Trança de lado', tipo: 'lateral' },
  barba_rosa:       { nome: 'Chanel rosa', tipo: 'chanel' },
  barba_tranca:     { nome: 'Trança viking', tipo: 'tranca' },
  barba_azul:       { nome: 'Cabeleira azul', tipo: 'cabeleira' },
  barba_polvo:      { nome: 'Cabelo de tentáculos', tipo: 'tentaculos' },
  barba_brasa:      { nome: 'Cabelo em brasa', tipo: 'brasa' },

  // rosto
  rosto_redondo:  { nome: 'Óculos gatinho', tipo: 'gatinho', cor: '#7a2f3c' },
  rosto_escuro:   { nome: 'Óculos escuros grandes', tipo: 'grande' },
  rosto_aviador:  { nome: 'Óculos aviador rosé', tipo: 'rose' },
  rosto_tapaolho: { nome: 'Tapa-olho bordado', tipo: 'bordado' },
  rosto_cachimbo: { nome: 'Cachimbo fino', cor: '#7a2f3c' },
  rosto_mergulho: { cor: '#c2607e' },
  rosto_monoculo: { nome: 'Monóculo de pérolas', tipo: 'perolas' },
  rosto_oni:      { nome: 'Máscara kitsune', tipo: 'kitsune' },
};

const Fem = (() => {
  const { ell, poly, curve, line } = Extras;
  const cache = {};
  function item(i) {
    if (!i || !ITENS_F[i.id]) return i;
    return cache[i.id] || (cache[i.id] = { ...i, ...ITENS_F[i.id] });
  }

  // ---------- CORPO ----------
  function torsoPath(c, b) {
    c.beginPath();
    c.moveTo(-15, 1);
    c.lineTo(12, 1);
    c.quadraticCurveTo(10, -10, 8, -17);
    c.quadraticCurveTo(16, -27, 12, -35 + b);
    c.quadraticCurveTo(9, -42 + b, 8, -46 + b);
    c.quadraticCurveTo(0, -51 + b, -8, -46 + b);
    c.quadraticCurveTo(-15, -33, -9, -18);
    c.quadraticCurveTo(-13, -9, -15, 1);
    c.closePath();
  }
  // gola, sombra da cintura e cinto (já recortado no tronco)
  function coat(c, k, pele, b) {
    if (k.decote) {
      poly(c, pele.cor, [0, -52 + b, 12, -50 + b, 12, -38 + b]);
      line(c, Art.shade(k.cor, -0.3), 1.4, [-1, -50 + b, 12, -37.5 + b]);
    }
    curve(c, 'rgba(0,0,0,0.16)', -14, -30, [[-3, -20, -13, 2], [-22, -10, -14, -30]]);
    if (k.cinto) {
      line(c, k.cinto, 3.2, [-14, -16.5, 12, -17.5]);
      c.fillStyle = '#d8c48a';
      c.fillRect(4, -19.4, 3, 4);
    }
  }

  function saia(c, k) {
    c.save();
    curve(c, k.cor, -16, -3, [[-12, -12, 5, -11], [18, -13, 28, -12], [34, -4, 32, 5], [10, 6, -15, 5], [-19, 2, -16, -3]]);
    c.clip();
    if (k.risco === 'xadrez') {
      for (let x = -16; x < 34; x += 7) line(c, k.cor3, 1.1, [x, -14, x + 2, 8]);
      for (const y of [-8, -2, 4]) line(c, k.cor2, 2, [-20, y, 36, y]);
    } else if (k.risco === 'listras') {
      for (let x = -14; x < 34; x += 7) line(c, k.cor3, 2.2, [x, -14, x + 2, 8]);
    } else {
      for (let x = -8; x < 30; x += 8) line(c, 'rgba(0,0,0,0.2)', 1, [x, -6, x + 2, 6]);
    }
    line(c, 'rgba(0,0,0,0.28)', 2, [-18, 5, 33, 4.6]);
    c.restore();
  }

  function bota(c, cor, x) {
    c.fillStyle = cor;
    Art.roundRect(c, x - 0.5, 14, 10, 15, 3);
    c.fill();
    Art.roundRect(c, x, 23, 17, 7.5, 3);
    c.fill();
    c.fillStyle = Art.shade(cor, -0.45);
    c.fillRect(x, 29, 4.5, 3);
    c.fillRect(x + 8, 29.4, 8.5, 1.8);
  }

  // ---------- ROSTO ----------
  function face(c, pele, b) {
    ell(c, 'rgba(190,70,60,0.2)', 10.5, -59.5 + b, 2.8, 1.8);
    line(c, '#1d1712', 1.2, [10.4, -65.2 + b, 12.6, -66 + b, 14.8, -65.6 + b]);
    line(c, '#1d1712', 0.8, [10.6, -65.2 + b, 9, -66.4 + b]);
    curve(c, 'rgba(40,26,20,0.75)', 10, -68.6 + b, [[12.5, -70.2 + b, 15, -68.8 + b]], 0.9);
    curve(c, '#a8404a', 11.6, -55.2 + b, [[14, -57.2 + b, 16, -55.8 + b], [14.4, -53.6 + b, 11.6, -55.2 + b]]);
  }
  const brinco = (c, b) => ell(c, '#e0b84e', 0.8, -57.4 + b, 1.2);

  // ---------- CABELOS ----------
  // tras = antes da cabeça · frente = por cima do rosto, antes do chapéu
  const fio = (c, _, pts) => { for (const p of pts) curve(c, 'rgba(255,240,220,0.2)', p[0], p[1], [p.slice(2)], 0.8); };
  function mecha(c, f, t, len, larg, onda) {
    const s = Math.sin(t * 1.4) * 1.4, y = -58 + len;
    if (!onda) {
      curve(c, f.cor, -2, -75, [[-13, -70, -11, -50], [-10 - larg, y + 14, -9 - larg + s, y], [-4 - larg * 0.4 + s, y + 4, 0 + s * 0.5, y - 4], [1, -46, 4, -56], [4, -68, -2, -75]]);
    } else {
      curve(c, f.cor, -2, -76, [[-15, -72, -12, -58], [-17 - larg, -52, -13 - larg * 0.5, -44], [-20 - larg + s, -38, -14 - larg + s, y + 8], [-18 - larg + s, y + 1, -10 - larg + s, y], [-5, y + 5, -1 + s * 0.5, y - 5], [-5, y - 14, 1, -42], [-2, -50, 4, -56], [4, -68, -2, -76]]);
    }
    fio(c, f, [[-5, -68, -10, -54, -8 - larg * 0.6 + s, y + 6], [-2, -62, -5, -48, -4 + s * 0.6, y + 4]]);
  }
  function gomos(c, f, pts, r) {
    pts.forEach(([x, y], i) => {
      ell(c, i % 2 ? Art.shade(f.cor, -0.2) : f.cor, x, y, r * (1 - i * 0.07), r * 0.86, 0.3);
      line(c, 'rgba(0,0,0,0.22)', 0.7, [x - r * 0.5, y - r * 0.3, x + r * 0.5, y + r * 0.3]);
    });
  }
  const TRAS = {
    longo: (c, f, t) => mecha(c, f, t, 34, 2),
    ondas: (c, f, t) => mecha(c, f, t, 34, 2, true),
    cabeleira: (c, f, t) => mecha(c, f, t, 52, 5, true),
    chanel(c, f) {
      curve(c, f.cor, -2, -76, [[-14, -73, -11, -57], [-11, -50, -5, -49], [3, -49, 5, -55], [4, -68, -2, -76]]);
      fio(c, f, [[-6, -68, -9, -58, -6, -51]]);
    },
    coque(c, f) {
      ell(c, f.cor, -10, -69, 6.4, 6);
      curve(c, 'rgba(0,0,0,0.25)', -14, -71, [[-9, -74, -6, -68]], 0.9);
      fio(c, f, [[-14, -67, -10, -64, -6, -68]]);
    },
    rabo(c, f, t) {
      const s = Math.sin(t * 1.5) * 2.5;
      curve(c, f.cor, -5, -73, [[-20, -76, -20, -56], [-20, -46, -25 + s, -36], [-15 + s, -36, -13, -48], [-12, -60, -4, -66]]);
      fio(c, f, [[-9, -71, -18, -64, -19 + s * 0.6, -42]]);
      ell(c, '#8f2c34', -8, -70, 1.8, 3.4, 0.3);
    },
    tranca(c, f, t) {
      const s = Math.sin(t * 1.3) * 1.5;
      gomos(c, f, [0, 1, 2, 3, 4, 5, 6].map(i => [-8 - i * 0.9 + s * i * 0.2, -59 + i * 6]), 4.8);
      c.fillStyle = '#d9ac3e';
      c.fillRect(-17 + s * 1.3, -19, 6, 2.6);
      poly(c, f.cor, [-17 + s * 1.3, -16.4, -11 + s * 1.3, -16.4, -15 + s * 1.5, -9]);
    },
    tentaculos(c, f, t) {
      for (let i = 0; i < 6; i++) {
        const s = Math.sin(t * 1.8 + i * 0.9) * 3, x = -8 + i * 1.8, len = 30 + (i % 3) * 7;
        curve(c, i % 2 ? f.cor : Art.shade(f.cor, -0.22), x, -66, [[x - 12 + s, -66 + len * 0.55, x - 8 - s, -66 + len]], 4);
        ell(c, Art.shade(f.cor, 0.4), x - 7 + s * 0.4, -66 + len * 0.6, 0.9);
      }
    },
    brasa(c, f, t) {
      c.save();
      c.shadowColor = 'rgba(255,120,30,0.9)';
      c.shadowBlur = 11;
      mecha(c, { cor: '#8a2c12' }, t, 32, 3, true);
      for (let i = 0; i < 6; i++) {
        const s = Math.sin(t * 6 + i * 1.7) * 3, y = -70 + i * 7;
        curve(c, i % 2 ? '#ffc04d' : f.cor, -3, y, [[-12, y + 2, -19 + s, y + 9], [-11, y + 11, -3, y + 8]]);
      }
      c.restore();
    },
  };
  const FRENTE = {
    lateral(c, f, t) {
      const s = Math.sin(t * 1.3);
      gomos(c, f, [0, 1, 2, 3, 4].map(i => [-1 + i * 0.5 + s * i * 0.2, -55 + i * 5.2]), 4.2);
      ell(c, '#8f2c34', 1 + s, -30, 2.6, 1.6);
      poly(c, f.cor, [-1.4 + s, -29, 3.4 + s, -29, 1 + s, -23]);
    },
    chanel(c, f) { curve(c, f.cor, 1, -72, [[7, -66, 5, -54], [1, -50, -3, -53], [-2, -64, 1, -72]]); },
  };
  function hairBack(c, f, b, t) {
    if (!TRAS[f.tipo]) return;
    c.save();
    c.translate(0, b);
    TRAS[f.tipo](c, f, t);
    c.restore();
  }
  function hairFront(c, f, b, t, hat) {
    const cor = f.tipo === 'brasa' ? '#c04a18' : f.cor;
    c.save();
    c.translate(0, b);
    // com chapéu o cabelo assenta mais
    const top = hat ? -76 : -79.5;
    curve(c, cor, 16, -68, [[13, top, 4, top + 1], [-8.5, top + 2, -7.5, -62], [-7, -56, -3, -55], [1, -60, 2, -66], [10, -67, 16, -68]]);
    if (!hat) fio(c, { cor }, [[12, -72, 4, -77, -4, -68], [9, -70, 2, -73, -3, -62]]);
    if (FRENTE[f.tipo]) FRENTE[f.tipo](c, f, t);
    c.restore();
  }

  // ---------- ENFEITES ----------
  const ENFEITES = {
    flor(c, x, y, cor) {
      for (let i = 0; i < 5; i++) ell(c, i % 2 ? cor : Art.shade(cor, -0.12), x + Math.cos(i * 1.257) * 2.6, y + Math.sin(i * 1.257) * 2.6, 2.1);
      ell(c, '#d9a13a', x, y, 1.4);
    },
    laco(c, x, y, cor) {
      curve(c, cor, x, y, [[x - 8, y - 7, x - 8, y], [x - 8, y + 5, x, y]]);
      curve(c, cor, x, y, [[x + 7, y - 7, x + 7, y], [x + 7, y + 5, x, y]]);
      line(c, cor, 1.6, [x, y, x - 4, y + 7]);
      line(c, cor, 1.6, [x, y, x + 2, y + 7]);
      ell(c, Art.shade(cor, -0.3), x, y, 1.6);
    },
    pompom(c, x, y, cor) {
      ell(c, cor, x, y, 5);
      for (let i = 0; i < 7; i++) ell(c, Art.shade(cor, i % 2 ? -0.1 : 0.15), x + Math.cos(i * 0.9) * 3.6, y + Math.sin(i * 0.9) * 3.6, 1.8);
    },
    pena(c, x, y, cor) {
      curve(c, cor, x, y, [[x - 14, y - 10, x - 18, y - 22], [x - 2, y - 18, x, y]]);
      curve(c, 'rgba(0,0,0,0.3)', x, y, [[x - 8, y - 10, x - 17, y - 21]], 0.7);
    },
  };
  function enfeite(c, h, b) {
    if (!h.enfeite) return;
    const [tipo, x, y, cor] = h.enfeite;
    ENFEITES[tipo](c, x, y + b, cor);
  }

  // ---------- CHAPÉUS, CASACO E MÁSCARAS PRÓPRIOS ----------
  Object.assign(Extras.mapas.HATS, {
    praia(c, h) {
      curve(c, Art.shade(h.cor, -0.12), -25, -60, [[-10, -70, 5, -69], [22, -70, 33, -60], [18, -61, 5, -63], [-10, -62, -25, -60]]);
      curve(c, h.cor, -6, -67, [[-6, -84, 5, -84], [16, -84, 16, -67], [5, -64, -6, -67]]);
      for (let i = 0; i < 4; i++) curve(c, 'rgba(90,60,20,0.25)', -5, -70 - i * 3.4, [[5, -68 - i * 3.4, 15, -70 - i * 3.4]], 0.7);
      curve(c, h.cor2, -6, -68, [[5, -64.500, 16, -68], [16, -71, 15.800, -72], [5, -69, -6, -72]]);
      ENFEITES.laco(c, -7, -69, h.cor2);
    },
    tiara(c, h) {
      curve(c, h.cor, -6, -71, [[5, -76, 16, -70], [15, -80, 13, -81], [11, -77, 9, -78], [7, -88, 5, -90], [3, -80, 0, -79], [-3, -82, -5, -82], [-6, -76, -6, -71]]);
      curve(c, h.cor2, -6, -71, [[5, -76, 16, -70]], 1.4);
      ell(c, '#c23a52', 5, -79, 2, 2.8);
      ell(c, '#e8f4f6', 5, -90, 1.4);
      ell(c, '#e8f4f6', 13, -81, 1.1);
      ell(c, '#e8f4f6', -5, -82, 1.1);
    },
    lenco(c, h) {
      curve(c, h.cor, -7, -63, [[-9, -79, 5, -79], [15, -78, 16, -71], [5, -71, 1, -62]]);
      for (const [x, y] of [[-3, -70], [2, -75], [8, -75], [-3, -65], [4, -71.500]]) ell(c, 'rgba(255,245,230,0.8)', x, y, 0.9);
      ENFEITES.laco(c, 7, -79, h.cor);
    },
    abalarga(c, h) {
      curve(c, h.cor, -22, -60, [[-8, -71, 6, -70], [24, -70, 31, -58], [18, -63, 5, -64], [-8, -64, -22, -60]]);
      curve(c, h.cor, -5, -67, [[-7, -83, 2, -83], [6, -79, 11, -82], [17, -80, 15, -67]]);
      curve(c, '#8f2c34', -5, -67.500, [[5, -65, 15, -67.500], [15.500, -70, 15.400, -71.500], [5, -69, -5.400, -71.500]]);
      ENFEITES.pena(c, -4, -70, '#c9ced1');
    },
    minicartola(c, h) {
      c.save();
      c.translate(3, -74);
      c.rotate(-0.22);
      ell(c, h.cor, 0, 0, 14, 2.800);
      poly(c, h.cor, [-8, 0, -9.500, -19, 9.500, -19, 8, 0]);
      ell(c, '#34363c', 0, -19, 9.500, 2);
      poly(c, h.cor2, [-8.200, -2, -8.600, -6.500, 8.600, -6.500, 8.200, -2]);
      ENFEITES.flor(c, -7, -4, '#c23a52');
      c.restore();
      // véu
      c.save();
      c.beginPath();
      c.moveTo(6, -76); c.lineTo(18, -72); c.lineTo(19, -60); c.lineTo(8, -61);
      c.clip();
      for (let i = -3; i < 8; i++) {
        line(c, 'rgba(20,20,26,0.55)', 0.5, [4 + i * 3, -78, 12 + i * 3, -58]);
        line(c, 'rgba(20,20,26,0.55)', 0.5, [12 + i * 3, -78, 4 + i * 3, -58]);
      }
      c.restore();
    },
    valquiria(c, h) {
      for (let i = 0; i < 4; i++) curve(c, i % 2 ? '#d5dadd' : '#f0f2f2', -1, -70 + i * 1.500, [[-14, -74 + i * 2, -22 + i * 3, -93 + i * 7], [-5, -86 + i * 5, 4, -74]]);
      curve(c, h.cor, -6, -66, [[-7, -84, 5, -84], [18, -84, 16, -67], [5, -70, -6, -66]]);
      curve(c, '#d9ac3e', -6, -66.500, [[5, -71, 16, -67.500]], 2.600);
      line(c, '#d9ac3e', 2, [6, -83, 8, -70]);
      ell(c, '#3f9a78', 11, -70, 1.700);
    },
  });

  Extras.mapas.COATS.blazer = (c, k) => {
    poly(c, '#eee8de', [0, -52, 13, -50, 10, -26]);
    poly(c, k.cor2, [-4, -51, 2, -50, 10, -24, 3, -31]);
    poly(c, k.cor, [9, -48, 14, -44, 14, -30, 10, -24]);
    ell(c, '#d9ac3e', 8, -21, 1.2);
    ell(c, '#d9ac3e', 8, -11, 1.2);
    ell(c, k.cor3, -3, -37, 2);
    ell(c, Art.shade(k.cor3, 0.3), -3, -37, 0.9);
  };

  Object.assign(Extras.mapas.FACES, {
    gatinho(c, f) {
      line(c, f.cor, 1.1, [1, -65, 9, -65.5]);
      curve(c, 'rgba(220,235,240,0.35)', 8.5, -66, [[9, -60, 12.5, -60], [16.500, -60.5, 16.800, -67]]);
      curve(c, f.cor, 16.800, -67, [[16.500, -60.5, 12.5, -60], [9, -60, 8.5, -66]], 1);
      curve(c, f.cor, 6, -69.5, [[10, -67.800, 17, -67], [12, -65, 8.5, -65.5]]);
    },
    grande(c, f) {
      line(c, f.cor, 1.6, [0, -65.5, 9, -66]);
      ell(c, f.cor, 12.6, -63.5, 5.4, 5.2);
      ell(c, '#4a2c34', 12.8, -62.6, 3.8, 3.4);
      line(c, 'rgba(255,255,255,0.4)', 1, [10.2, -66, 11.5, -63]);
    },
    rose(c, f) {
      line(c, f.cor, 1, [0, -66, 17, -66.3]);
      curve(c, 'rgba(200,96,120,0.8)', 7.5, -66, [[7.5, -58.5, 12.5, -58.5], [17.5, -59.5, 17.5, -66]]);
      curve(c, f.cor, 7.5, -66, [[7.5, -58.5, 12.5, -58.5], [17.5, -59.5, 17.5, -66]], 0.9);
      line(c, 'rgba(255,255,255,0.5)', 0.9, [9.5, -64.5, 11, -61.5]);
    },
    bordado(c, f) {
      line(c, '#8f2c34', 1.2, [-4, -62, 16, -69]);
      ell(c, f.cor, 12.6, -64, 3.9, 4.1);
      c.strokeStyle = '#d9ac3e';
      c.lineWidth = 0.7;
      c.beginPath();
      c.ellipse(12.6, -64, 3.1, 3.3, 0, 0, Math.PI * 2);
      c.stroke();
      Art.star(c, 12.6, -64, 2.2, '#d9ac3e');
    },
    perolas(c, f, t) {
      Extras.mapas.FACES.monoculo(c, { cor: f.cor }, t);
      for (let i = 0; i < 6; i++) {
        const u = i / 5, x = 10 * (1 - u) ** 2 + 8 * u * (1 - u) + 8 * u * u, y = -61 * (1 - u) ** 2 - 100 * u * (1 - u) - 40 * u * u;
        ell(c, '#f2ece0', x, y, 1.1);
      }
    },
    kitsune(c) {
      poly(c, '#f2ede2', [3, -72, 2, -86, 9, -76]);
      poly(c, '#f2ede2', [10, -75, 14, -87, 17, -72]);
      poly(c, '#b5382e', [4.4, -75, 3.6, -82, 7.4, -76.5]);
      poly(c, '#b5382e', [12, -76, 14, -83, 15.4, -74]);
      curve(c, '#f2ede2', 3, -73, [[12, -79, 18, -70], [19, -65, 25, -59], [19, -53, 9, -52], [3, -58, 3, -73]]);
      curve(c, '#1a0f0f', 9, -65, [[12.5, -68, 16, -65.5], [12.500, -64, 9, -65]]);
      curve(c, '#b5382e', 8, -67.5, [[12.5, -71.5, 17, -68]], 1.2);
      line(c, '#b5382e', 1, [6, -59, 13, -60.5]);
      line(c, '#b5382e', 1, [7, -56, 13, -58]);
      ell(c, '#1a0f0f', 23.6, -59.3, 1.5, 1.2);
      ell(c, '#b5382e', 12, -73.5, 1.3, 1.8);
    },
  });

  return { item, torsoPath, coat, saia, bota, face, brinco, hairBack, hairFront, enfeite };
})();
