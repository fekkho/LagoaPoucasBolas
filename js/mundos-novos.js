// Lagoa Poucas Bolas — desenho das fontes termais, do lago congelado e da fossa abissal.
// Cada cenário tem: build (fundo fixo), live (o que se mexe), fog (névoa de profundidade),
// platform (onde o pescador senta) e, se precisar, over (desenhado por cima dos peixes).

(() => {
  const { ell, poly, curve, line } = Extras;
  const { hash, noise1, fillGrad, ridge, ground, rock } = Mundos.util;
  const TAU = Math.PI * 2;

  // o brilho de cada cor é pintado uma vez e depois só copiado
  const brilhos = {};
  function glowAt(c, x, y, r, cor, a) {
    let s = brilhos[cor];
    if (!s) {
      s = brilhos[cor] = document.createElement('canvas');
      s.width = s.height = 256;
      const q = s.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, Art.rgba(cor, 1));
      g.addColorStop(1, Art.rgba(cor, 0));
      q.fillStyle = g;
      q.fillRect(0, 0, 256, 256);
    }
    const antes = c.globalAlpha;
    c.globalAlpha = antes * Math.max(0, Math.min(1, a));
    c.drawImage(s, x - r, y - r, r * 2, r * 2);
    c.globalAlpha = antes;
  }
  // faixa vertical da aurora, uma por cor
  const faixas = {};
  function faixa(rgb) {
    if (faixas[rgb]) return faixas[rgb];
    const s = faixas[rgb] = document.createElement('canvas');
    s.width = 4;
    s.height = 128;
    const q = s.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, `rgba(${rgb},0)`);
    g.addColorStop(0.8, `rgba(${rgb},1)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    q.fillStyle = g;
    q.fillRect(0, 0, 4, 128);
    return s;
  }
  function surface(c, W, waterY, t, cor, amp = 1.6) {
    c.strokeStyle = cor;
    c.lineWidth = 1.3;
    c.beginPath();
    for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, waterY + Math.sin(x * 0.045 + t * 1.7) * amp);
    c.stroke();
  }
  function beams(c, W, waterY, sandY, t, rgb, a0) {
    if (Gfx.simples) return;
    for (let i = 0; i < Math.ceil(W / 190); i++) {
      const x = 150 + i * 190 + Math.sin(t * 0.3 + i) * 30, a = a0 * (0.7 + 0.4 * Math.sin(t * 0.7 + i * 1.7));
      const g = c.createLinearGradient(0, waterY, 0, sandY);
      g.addColorStop(0, `rgba(${rgb},${a})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      poly(c, g, [x, waterY, x + 46, waterY, x - 44, sandY, x - 130, sandY]);
    }
  }

  // ---------- FONTES TERMAIS ----------
  const volX = W => W * 0.7;
  const volTop = waterY => waterY - Math.min(150, waterY * 0.7);
  const ventsX = W => [0.36, 0.62, 0.88].map(k => W * k);

  const termas = {
    semNuvens: true,
    build(g, W, H, waterY, sandY) {
      fillGrad(g, 0, 0, W, waterY + 2, [[0, '#241c33'], [0.45, '#68404f'], [0.8, '#c4684a'], [1, '#eea868']]);
      const vx = volX(W), top = volTop(waterY);
      glowAt(g, vx, top, 230, '#ff9a4a', 0.55);
      ridge(g, W, waterY, waterY - 26, 60, 0.008, '#57394a', 5);

      // vulcão
      const cone = g.createLinearGradient(0, top, 0, waterY);
      cone.addColorStop(0, '#4a2f38');
      cone.addColorStop(1, '#2a1e2a');
      curve(g, cone, vx - 230, waterY + 2, [[vx - 70, waterY - 30, vx - 28, top], [vx, top + 8, vx + 28, top], [vx + 80, waterY - 30, vx + 250, waterY + 2]]);
      g.save();
      g.shadowColor = '#ff6a1f';
      g.shadowBlur = 12;
      curve(g, '#ff9a3c', vx - 6, top + 4, [[vx - 20, top + 40, vx - 10, top + 70], [vx - 34, top + 96, vx - 26, waterY - 12]], 3);
      curve(g, '#ff7a2a', vx + 10, top + 4, [[vx + 12, top + 30, vx + 26, top + 56], [vx + 26, top + 74, vx + 48, top + 90]], 2.2);
      ell(g, '#ffb35c', vx, top + 2, 24, 3.5);
      g.restore();
      ridge(g, W, waterY, waterY - 6, 30, 0.02, '#231a24', 17);

      // terraços de pedra clara com piscinas
      const tx = W - 30;
      for (let i = 0; i < 4; i++) {
        const y = waterY - 42 + i * 12, w = 46 + i * 26;
        ell(g, ['#e8d6bd', '#d9bfa0', '#c7a685', '#a98768'][i], tx, y + 6, w, 11);
        ell(g, '#7fd0c4', tx, y + 2, w - 9, 5.5);
        ell(g, 'rgba(255,255,255,0.3)', tx - w * 0.3, y + 1, w * 0.25, 1.4);
      }

      fillGrad(g, 0, waterY, W, H - waterY, [[0, '#8fd0b8'], [0.1, '#48a39a'], [0.45, '#256a70'], [0.8, '#2c3440'], [1, '#3a1d1c']]);
      fillGrad(g, 0, waterY, W, 20, [[0, 'rgba(255,170,100,0.4)'], [1, 'rgba(255,170,100,0)']]);

      ground(g, W, H, sandY, '#33262a', '#140d10');
      for (let i = 0; i < Math.ceil(W / 130); i++) {
        const w = 20 + hash(i * 7 + 3) * 38;
        rock(g, 40 + i * 130 + hash(i * 5) * 70, sandY + 8, w, w * 0.7, '#4a3a40', '#1c1418', i * 11 + 2);
      }
      // rachaduras de lava no fundo
      g.save();
      g.shadowColor = '#ff6a1f';
      g.shadowBlur = 14;
      for (let i = 0; i < W / 90; i++) {
        let x = hash(i + 4) * W, y = sandY + 12 + hash(i + 9) * 12;
        const pts = [x, y];
        for (let k = 0; k < 4; k++) pts.push(x += 8 + hash(i * 4 + k) * 12, y += (hash(i * 3 + k) - 0.5) * 11);
        line(g, i % 2 ? '#ff8a35' : '#ffb04d', 2, pts);
      }
      g.restore();
      // chaminés
      for (const x of ventsX(W)) {
        poly(g, '#2a2026', [x - 26, sandY + 12, x - 11, sandY - 42, x + 10, sandY - 46, x + 28, sandY + 12]);
        ell(g, '#ff8a3c', x, sandY - 44, 10, 3);
      }
    },
    live(c, W, H, waterY, sandY, t) {
      const vx = volX(W), top = volTop(waterY);
      glowAt(c, vx, top, 70 + Math.sin(t * 2.3) * 8, '#ffae5a', 0.4);
      for (let i = 0; i < 9; i++) {
        const k = (t * 0.06 + i / 9) % 1;
        ell(c, `rgba(60,44,56,${0.5 * (1 - k)})`, vx + k * 130 + Math.sin(i * 3) * 8, top - 6 - k * 74, 12 + k * 42, 8 + k * 20);
      }
      for (let i = 0; i < 12; i++) {
        const k = (t * 0.45 + hash(i)) % 1;
        ell(c, `rgba(255,180,80,${1 - k})`, vx + (hash(i + 3) - 0.5) * 90 * k, top - Math.sin(k * 2.6) * 52, 1.5);
      }
      beams(c, W, waterY, sandY, t, '255,225,180', 0.05);
      fillGrad(c, 0, sandY - 90, W, H - sandY + 90, [[0, 'rgba(255,110,40,0)'], [1, `rgba(255,110,40,${0.2 + Math.sin(t * 1.4) * 0.05})`]]);
      // colunas de bolhas quentes
      ventsX(W).forEach((x, v) => {
        for (let i = 0; i < 16; i++) {
          const k = (t * (0.16 + hash(i + v * 20) * 0.1) + i / 16) % 1;
          const y = sandY - 46 - k * (sandY - waterY - 50);
          c.strokeStyle = `rgba(255,235,210,${0.5 * (1 - k * 0.7)})`;
          c.lineWidth = 1.1;
          c.beginPath();
          c.arc(x + Math.sin(t * 2 + i * 1.7 + k * 8) * (4 + k * 18), y, 1.6 + hash(i) * 3.4, 0, TAU);
          c.stroke();
        }
      });
      // algas vermelhas
      for (let i = 0; i < Math.ceil(W / 70); i++) {
        const x = hash(i * 5 + 7) * W, hgt = 26 + hash(i + 2) * 60;
        c.strokeStyle = i % 2 ? 'rgba(150,62,58,0.85)' : 'rgba(176,104,54,0.8)';
        c.lineWidth = 3;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(x, sandY + 10);
        for (let s = 1; s <= 5; s++) c.lineTo(x + Math.sin(t * 1.5 + s * 0.8 + i) * s * 2.2, sandY + 10 - (hgt / 5) * s);
        c.stroke();
      }
      surface(c, W, waterY, t, 'rgba(255,235,205,0.7)');
      // vapor
      for (let i = 0; i < Math.ceil(W / 60); i++) {
        const k = (t * 0.11 + hash(i + 8)) % 1, x = hash(i + 1) * W + Math.sin(t * 0.5 + i) * 14;
        ell(c, `rgba(255,236,220,${0.17 * Math.sin(k * Math.PI)})`, x, waterY - k * 74, 22 + k * 34, 10 + k * 16);
      }
    },
    fog: ['rgba(30,20,24,0)', 'rgba(30,18,22,0.08)', 'rgba(24,10,10,0.34)'],
    platform(c, waterY, t, deckY) {
      const g = c.createLinearGradient(0, deckY, 0, waterY + 70);
      g.addColorStop(0, '#6a5358');
      g.addColorStop(1, '#22181d');
      poly(c, g, [-10, deckY - 4, 250, deckY - 4, 262, deckY + 6, 252, waterY + 8, 226, waterY + 34, 150, waterY + 62, 60, waterY + 84, -10, waterY + 92]);
      poly(c, '#8a6e6c', [-10, deckY - 5, 250, deckY - 5, 262, deckY + 5, 200, deckY + 3, 120, deckY + 6, 40, deckY + 2, -10, deckY + 5]);
      for (let i = 0; i < 7; i++) line(c, 'rgba(0,0,0,0.25)', 1.4, [14 + i * 34, deckY + 12 + (i % 3) * 5, 24 + i * 34, deckY + 22 + (i % 2) * 8]);
      c.save();
      c.shadowColor = '#ff6a1f';
      c.shadowBlur = 9;
      line(c, '#ff8a35', 1.8, [40, waterY + 22, 62, waterY + 30, 76, waterY + 26, 98, waterY + 38]);
      line(c, '#ff8a35', 1.6, [150, waterY + 14, 166, waterY + 24, 186, waterY + 22]);
      c.restore();
    },
  };

  // ---------- LAGO CONGELADO ----------
  const gelo = {
    semNuvens: true,
    build(g, W, H, waterY, sandY) {
      fillGrad(g, 0, 0, W, waterY + 2, [[0, '#0b1730'], [0.5, '#1f4564'], [0.85, '#5f93a8'], [1, '#a9ced3']]);
      for (let i = 0; i < W / 9; i++) ell(g, `rgba(255,255,255,${0.25 + hash(i + 3) * 0.6})`, hash(i) * W, hash(i + 70) * waterY * 0.65, 0.5 + hash(i + 5) * 0.8);

      // montanhas com neve no topo
      const peak = (x, w, h, cor, neve) => {
        poly(g, cor, [x - w, waterY + 2, x - w * 0.3, waterY - h * 0.66, x, waterY - h, x + w * 0.36, waterY - h * 0.6, x + w, waterY + 2]);
        poly(g, neve, [x - w * 0.34, waterY - h * 0.62, x, waterY - h, x + w * 0.38, waterY - h * 0.58, x + w * 0.2, waterY - h * 0.64, x + w * 0.07, waterY - h * 0.5, x - w * 0.08, waterY - h * 0.66, x - w * 0.2, waterY - h * 0.52]);
      };
      for (let i = 0; i < Math.ceil(W / 190) + 1; i++) peak(i * 190 + hash(i) * 60, 130 + hash(i + 4) * 50, 74 + hash(i + 8) * 46, '#4d7188', '#cfe2e8');
      ridge(g, W, waterY, waterY - 8, 20, 0.012, '#d5e5ea', 8);
      for (let i = 0; i < W / 24; i++) {
        const x = i * 24 + hash(i) * 14, h = 18 + hash(i + 6) * 20, y = waterY - 6;
        for (let k = 0; k < 3; k++) {
          poly(g, '#24424c', [x - 8 + k * 2, y - k * h * 0.28, x, y - h * 0.5 - k * h * 0.28, x + 8 - k * 2, y - k * h * 0.28]);
          poly(g, '#dbe9ec', [x - 4 + k, y - h * 0.24 - k * h * 0.28, x, y - h * 0.5 - k * h * 0.28, x + 2, y - h * 0.3 - k * h * 0.28]);
        }
      }
      // cabana
      const x = W * 0.8, y = waterY - 6;
      poly(g, '#4a3226', [x - 24, y, x - 24, y - 24, x + 24, y - 24, x + 24, y]);
      for (let i = 1; i < 4; i++) line(g, 'rgba(0,0,0,0.3)', 1, [x - 24, y - i * 6, x + 24, y - i * 6]);
      poly(g, '#e6f0f2', [x - 32, y - 22, x, y - 46, x + 32, y - 22]);
      g.fillStyle = '#4a3226';
      g.fillRect(x + 11, y - 50, 7, 14);
      glowAt(g, x - 8, y - 12, 34, '#ffc46b', 0.5);
      g.fillStyle = '#ffd78a';
      g.fillRect(x - 14, y - 17, 11, 9);
      g.fillStyle = '#2c1d16';
      g.fillRect(x + 4, y - 17, 10, 17);

      fillGrad(g, 0, waterY, W, H - waterY, [[0, '#9ed0da'], [0.1, '#4f93ad'], [0.45, '#1f5074'], [1, '#081a33']]);

      ground(g, W, H, sandY, '#7f9aa8', '#2a4052');
      for (let i = 0; i < Math.ceil(W / 85); i++) {
        const cx = hash(i * 9 + 2) * W, s = 0.6 + hash(i + 5) * 1.1;
        for (let k = 0; k < 4; k++) {
          const a = (k - 1.5) * 0.36, hh = (26 + hash(i + k) * 34) * s, bx = cx + k * 7 * s;
          const px = bx + Math.sin(a) * hh, py = sandY + 8 - Math.cos(a) * hh, w = 5 * s;
          poly(g, 'rgba(150,215,235,0.75)', [bx - w, sandY + 10, px - w * 0.7, py + 9 * s, px, py, bx, sandY + 10]);
          poly(g, 'rgba(225,248,255,0.8)', [bx, sandY + 10, px, py, px + w * 0.7, py + 9 * s, bx + w, sandY + 10]);
        }
      }
    },
    live(c, W, H, waterY, sandY, t) {
      // aurora boreal
      c.save();
      c.globalCompositeOperation = 'screen';
      for (let k = 0; k < (Gfx.simples ? 1 : 3); k++) {
        const rgb = ['90,240,170', '80,200,230', '170,110,230'][k];
        for (let x = 0; x < W; x += 9) {
          const n = Math.sin(x * 0.008 + t * 0.22 + k * 2) + Math.sin(x * 0.019 - t * 0.16 + k);
          const y = waterY * (0.34 + k * 0.07) + n * 13, hh = waterY * 0.34 * (0.7 + 0.3 * Math.sin(x * 0.05 + t * 0.7 + k));
          const a = 0.2 * (0.55 + 0.45 * Math.sin(x * 0.012 + t * 0.35 + k * 1.4));
          c.globalAlpha = Math.max(0, a);
          c.drawImage(faixa(rgb), 1, 0, 2, 128, x, y - hh, 9, hh + 9);
        }
      }
      c.restore();
      for (let i = 0; i < 5; i++) {
        const k = (t * 0.12 + i / 5) % 1;
        ell(c, `rgba(225,232,236,${0.35 * (1 - k)})`, W * 0.8 + 14 + Math.sin(t + i) * 3 + k * 18, waterY - 58 - k * 38, 3 + k * 9);
      }
      beams(c, W, waterY, sandY, t, '200,245,255', 0.07);

      // blocos de gelo boiando: a maior parte fica embaixo d'água
      for (let i = 0; i < Math.ceil(W / 210); i++) {
        const x = 330 + i * 210 + hash(i) * 70 + Math.sin(t * 0.15 + i) * 8, w = 34 + hash(i + 2) * 36;
        const y = waterY + Math.sin(t * 0.9 + i * 2) * 1.6, d = 26 + hash(i + 7) * 34;
        poly(c, 'rgba(175,225,238,0.42)', [x - w, y, x - w * 0.7, y + d * 0.7, x - w * 0.1, y + d, x + w * 0.5, y + d * 0.75, x + w, y]);
        poly(c, 'rgba(235,252,255,0.28)', [x - w * 0.2, y, x - w * 0.1, y + d, x + w * 0.2, y]);
        poly(c, '#eaf5f7', [x - w, y + 1, x - w * 0.8, y - 8, x - w * 0.1, y - 11, x + w * 0.7, y - 7, x + w, y + 1]);
        line(c, 'rgba(120,170,190,0.6)', 1, [x - w, y + 1, x + w, y + 1]);
      }
      // cristais cintilando
      for (let i = 0; i < W / 70; i++) {
        const s = Math.max(0, Math.sin(t * 1.6 + i * 2.3)) * 4;
        Art.star(c, hash(i * 9 + 4) * W, sandY - 6 - hash(i + 12) * 34, s, 'rgba(235,252,255,0.9)');
      }
      surface(c, W, waterY, t, 'rgba(240,252,255,0.75)', 1);
      for (let i = 0; i < W / (Gfx.simples ? 27 : 9); i++) {
        const v = 16 + hash(i + 1) * 24, y = (hash(i + 2) * waterY + t * v) % waterY;
        ell(c, 'rgba(255,255,255,0.85)', (hash(i) * W + Math.sin(t * 0.8 + i) * 12 - y * 0.2 + W) % W, y, 0.7 + hash(i + 4) * 1.3);
      }
    },
    fog: ['rgba(8,30,52,0)', 'rgba(8,30,52,0.1)', 'rgba(4,16,34,0.42)'],
    platform(c, waterY, t, deckY) {
      const g = c.createLinearGradient(0, deckY, 0, waterY + 80);
      g.addColorStop(0, '#d6edf3');
      g.addColorStop(0.35, '#8fc3d6');
      g.addColorStop(1, 'rgba(60,120,155,0.35)');
      poly(c, g, [-10, deckY - 2, 248, deckY - 2, 260, deckY + 12, 246, waterY + 12, 214, waterY + 48, 130, waterY + 66, 50, waterY + 92, -10, waterY + 98]);
      poly(c, 'rgba(255,255,255,0.35)', [60, deckY + 8, 100, deckY + 8, 84, waterY + 50, 66, waterY + 40]);
      poly(c, 'rgba(255,255,255,0.25)', [180, deckY + 8, 200, deckY + 8, 202, waterY + 26, 188, waterY + 34]);
      curve(c, '#f6fbfc', -10, deckY - 5, [[110, deckY - 10, 246, deckY - 5], [262, deckY - 1, 258, deckY + 8], [246, deckY + 12, 236, deckY + 5], [222, deckY + 13, 204, deckY + 5], [180, deckY + 12, 150, deckY + 5], [120, deckY + 14, 90, deckY + 5], [50, deckY + 12, -10, deckY + 7]]);
      for (let i = 0; i < 5; i++) poly(c, 'rgba(215,242,250,0.9)', [100 + i * 30, deckY + 8, 106 + i * 30, deckY + 8, 103 + i * 30, deckY + 18 + (i % 3) * 6]);
    },
  };

  // ---------- FOSSA ABISSAL ----------
  const abismo = {
    semNuvens: true,
    build(g, W, H, waterY, sandY) {
      fillGrad(g, 0, 0, W, waterY + 2, [[0, '#04060e'], [0.55, '#101c36'], [1, '#33486a']]);
      for (let i = 0; i < W / 8; i++) ell(g, `rgba(225,235,255,${0.2 + hash(i + 3) * 0.6})`, hash(i) * W, hash(i + 70) * waterY * 0.8, 0.4 + hash(i + 5) * 0.8);
      const mx = W * 0.66, my = waterY * 0.42;
      glowAt(g, mx, my, 190, '#bcd0f0', 0.5);
      ell(g, '#e6ecf4', mx, my, 27);
      for (const [x, y, r] of [[-9, -6, 6], [8, 5, 8], [4, -12, 3.5], [-12, 10, 4]]) ell(g, 'rgba(150,168,196,0.45)', mx + x, my + y, r);
      for (let i = 0; i < Math.ceil(W / 130); i++) {
        const x = i * 130 + hash(i) * 70, y = waterY - 14 - hash(i + 2) * 26;
        for (let k = 0; k < 3; k++) ell(g, 'rgba(14,20,38,0.55)', x + k * 34, y - (k % 2) * 8, 46, 11);
      }
      fillGrad(g, 0, waterY, W, H - waterY, [[0, '#2c5672'], [0.1, '#163a57'], [0.4, '#0a1c34'], [1, '#02040b']]);

      // paredões da fossa
      for (const s of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          g.fillStyle = k ? '#070c18' : 'rgba(16,28,48,0.75)';
          g.beginPath();
          const edge = s < 0 ? 0 : W;
          g.moveTo(edge, waterY + 130 + k * 70);
          for (let y = waterY + 130 + k * 70; y <= H; y += 18) g.lineTo(edge - s * ((y - waterY - 120) * (0.36 - k * 0.12) + noise1(y * 0.04 + s * 9 + k * 5) * 32), y);
          g.lineTo(edge, H);
          g.fill();
        }
      }
      ground(g, W, H, sandY, '#1c2434', '#05070d');
      // esqueleto de baleia
      const bx = W * 0.5;
      g.save();
      g.translate(bx, sandY + 8);
      g.globalAlpha = 0.6;
      curve(g, '#8e9aa8', -110, -14, [[0, -34, 120, -6]], 6);
      for (let i = 0; i < 8; i++) curve(g, '#8e9aa8', -62 + i * 20, -21, [[-74 + i * 20, -62 + Math.abs(i - 3) * 6, -48 + i * 20, -66 + Math.abs(i - 3) * 7]], 3.4);
      curve(g, '#8e9aa8', -110, -14, [[-170, -36, -186, 2], [-150, 4, -110, -6]]);
      ell(g, '#05070d', -140, -12, 6, 5);
      g.restore();
      for (let i = 0; i < Math.ceil(W / 240); i++) {
        const x = 70 + i * 240 + hash(i) * 110, hh = 46 + hash(i + 3) * 54;
        poly(g, '#10151f', [x - 20, sandY + 12, x - 8, sandY - hh, x + 7, sandY - hh - 6, x + 22, sandY + 12]);
      }
    },
    live(c, W, H, waterY, sandY, t) {
      // relâmpago distante
      const f = t % 11;
      if (f < 0.5 && Math.sin(f * 40) > -0.2) fillGrad(c, 0, 0, W, waterY, [[0, 'rgba(170,190,255,0)'], [1, `rgba(190,205,255,${0.34 * (1 - f * 2)})`]]);
      for (let i = 0; i < 10; i++) {
        const w = (66 - i * 4) * (0.7 + 0.3 * Math.sin(t * 2 + i * 1.3));
        c.fillStyle = `rgba(205,222,245,${0.34 - i * 0.03})`;
        c.fillRect(W * 0.66 - w / 2 + Math.sin(t * 1.5 + i) * 7, waterY + 5 + i * 5, w, 1.6);
      }
      // neve marinha
      for (let i = 0; i < W / 14; i++) {
        const span = sandY - waterY - 20;
        ell(c, 'rgba(190,210,230,0.25)', hash(i) * W + Math.sin(t * 0.4 + i) * 8, waterY + 20 + (hash(i + 5) * span + t * 9) % span, 0.6 + hash(i + 2));
      }
      for (const [k, x] of ventsX(W).entries()) {
        for (let i = 0; i < 7; i++) {
          const p = (t * 0.14 + i / 7 + k * 0.2) % 1;
          ell(c, `rgba(10,14,22,${0.4 * (1 - p)})`, x + Math.sin(t + i + k) * 8 * p, sandY - 30 - p * 110, 7 + p * 20, 6 + p * 14);
        }
      }
      surface(c, W, waterY, t, 'rgba(175,200,230,0.55)', 3);
    },
    // escuridão com a luz da isca, e por cima tudo o que brilha sozinho
    over(c, W, H, waterY, sandY, t, hook, entities) {
      const r = 250 + Math.sin(t * 2) * 6, hy = Math.max(hook.y, waterY + 40);
      c.save();
      c.beginPath();
      c.rect(0, waterY + 4, W, H);
      c.clip();
      const g = c.createRadialGradient(hook.x, hy, 30, hook.x, hy, r);
      g.addColorStop(0, 'rgba(1,3,9,0)');
      g.addColorStop(0.55, 'rgba(1,3,9,0.3)');
      g.addColorStop(1, 'rgba(1,3,9,0.72)');
      c.fillStyle = g;
      c.fillRect(0, waterY, W, H - waterY);
      glowAt(c, hook.x, hy, 120, '#9fd8ff', 0.16);

      c.globalCompositeOperation = 'lighter';
      // corais de luz
      for (let i = 0; !Gfx.simples && i < Math.ceil(W / 62); i++) {
        const x = hash(i * 5 + 3) * W, cor = ['#45e0d0', '#7a7cff', '#e060c8', '#7ff08a'][i % 4], hh = 18 + hash(i + 6) * 50;
        const s = Math.sin(t * 0.9 + i) * 5, a = 0.45 + 0.35 * Math.sin(t * 1.6 + i * 1.9);
        curve(c, Art.rgba(cor, 0.35), x, sandY + 8, [[x + s * 0.4, sandY - hh * 0.5, x + s, sandY - hh]], 2);
        glowAt(c, x + s, sandY - hh, 15, cor, a);
        ell(c, cor, x + s, sandY - hh, 2.2);
      }
      // águas-vivas
      for (let i = 0; !Gfx.simples && i < Math.ceil(W / 330); i++) {
        const x = (hash(i + 30) * W + Math.sin(t * 0.12 + i) * 70 + W) % W, p = Math.sin(t * 1.5 + i * 2);
        const y = waterY + (sandY - waterY) * (0.3 + hash(i + 31) * 0.4) + Math.sin(t * 0.5 + i) * 22, cor = i % 2 ? '#c86ae0' : '#58c8f0';
        glowAt(c, x, y, 44, cor, 0.3);
        curve(c, Art.rgba(cor, 0.4), x - 15 - p, y + 2, [[x - 14, y - 20 - p * 2, x, y - 20 - p * 2], [x + 14, y - 20 - p * 2, x + 15 + p, y + 2], [x, y + 8, x - 15 - p, y + 2]]);
        for (let k = 0; k < 5; k++) curve(c, Art.rgba(cor, 0.4), x - 10 + k * 5, y + 4, [[x - 14 + k * 6 + Math.sin(t * 2 + k) * 5, y + 22, x - 10 + k * 5, y + 40 - p * 4]], 1.2);
      }
      for (const e of entities) {
        if (e.kind === 'fish' && e.sp.brilho) glowAt(c, e.x, e.y, e.sp.len * e.scale * 0.75, e.sp.brilho, 0.34);
      }
      c.restore();
    },
    fog: ['rgba(2,6,16,0)', 'rgba(2,6,16,0.1)', 'rgba(1,2,8,0.3)'],
    bob: true,
    platform(c, waterY, t, deckY) {
      Mundos.boat(c, waterY, t, deckY);
      // lampião na popa
      line(c, '#3a3f42', 2.4, [52, deckY - 4, 52, deckY - 62, 64, deckY - 62]);
      glowAt(c, 64, deckY - 50, 62, '#ffc46b', 0.42 + Math.sin(t * 7) * 0.04);
      c.fillStyle = '#ffd98a';
      Art.roundRect(c, 60, deckY - 57, 8, 12, 2);
      c.fill();
      line(c, '#2b2f33', 1.6, [58, deckY - 58, 70, deckY - 58]);
      line(c, '#2b2f33', 1.6, [59, deckY - 44, 69, deckY - 44]);
    },
  };

  // ---------- PEIXES DE OUTRO FORMATO ----------
  function eye(c, sp, x, y, r) {
    ell(c, sp.cores.eye || '#c4a248', x, y, r);
    ell(c, '#0d0d0d', x + r * 0.15, y, r * 0.55);
    ell(c, 'rgba(255,255,255,0.85)', x + r * 0.3, y - r * 0.3, r * 0.2);
  }
  Object.assign(Mundos.FORMAS, {
    // boca enorme e uma luz pendurada na testa
    tamboril(c, sp, L, ry, t, sil, lw, wig) {
      const k = sp.cores, fin = sil || Art.rgba(k.fin, 0.9), luz = sp.brilho || '#9fe6ff';
      curve(c, fin, -0.28 * L, -ry * 0.16, [[-0.4 * L, -ry * 0.5 + wig * 3, -0.54 * L, -ry * 0.62 + wig * 5], [-0.46 * L, 0, -0.54 * L, ry * 0.56 + wig * 5], [-0.4 * L, ry * 0.45, -0.28 * L, ry * 0.16]]);
      curve(c, fin, 0.0, -ry * 0.8, [[-0.14 * L, -ry * 1.35, -0.26 * L, -ry * 1.05], [-0.24 * L, -ry * 0.7, -0.28 * L, -ry * 0.4]]);
      curve(c, fin, -0.04 * L, ry * 0.8, [[-0.16 * L, ry * 1.25, -0.24 * L, ry * 1.0], [-0.2 * L, ry * 0.7, -0.26 * L, ry * 0.4]]);
      const g = c.createLinearGradient(0, -ry, 0, ry);
      g.addColorStop(0, Art.shade(k.body, -0.35));
      g.addColorStop(0.45, k.body);
      g.addColorStop(1, k.belly);
      curve(c, sil || g, 0.36 * L, -ry * 0.34, [[0.26 * L, -ry, 0.02 * L, -ry * 0.98], [-0.2 * L, -ry * 0.86, -0.32 * L, -ry * 0.1], [-0.32 * L, 0, -0.32 * L, ry * 0.1], [-0.2 * L, ry * 0.98, 0.1 * L, ry], [0.42 * L, ry * 0.96, 0.48 * L, ry * 0.1], [0.3 * L, ry * 0.52, 0.14 * L, ry * 0.1], [0.26 * L, ry * 0.04, 0.36 * L, -ry * 0.34]]);
      c.shadowBlur = 0;
      const lx = 0.5 * L, ly = -ry * 0.9 + wig * 2;
      curve(c, sil || k.accent, 0.2 * L, -ry * 0.78, [[0.34 * L, -ry * 1.5, lx, ly]], Math.max(1.4, L * 0.014));
      if (sil) { ell(c, sil, lx, ly, L * 0.035); return; }
      curve(c, '#1a0d12', 0.37 * L, -ry * 0.26, [[0.26 * L, ry * 0.06, 0.15 * L, ry * 0.12], [0.3 * L, ry * 0.5, 0.46 * L, ry * 0.12], [0.43 * L, -ry * 0.04, 0.37 * L, -ry * 0.26]]);
      c.fillStyle = '#efe9d8';
      c.beginPath();
      for (let i = 0; i < 5; i++) {
        const u = i / 5, x = (0.36 - u * 0.17) * L, y = ry * (-0.2 + u * 0.28);
        c.moveTo(x, y); c.lineTo(x + 0.004 * L, y + ry * 0.22); c.lineTo(x - 0.026 * L, y + ry * 0.05);
        const x2 = (0.44 - u * 0.22) * L, y2 = ry * (0.19 + Math.sin(u * 3) * 0.12);
        c.moveTo(x2, y2); c.lineTo(x2 - 0.012 * L, y2 - ry * 0.24); c.lineTo(x2 - 0.03 * L, y2 + ry * 0.03);
      }
      c.fill();
      for (let i = 0; i < 14; i++) ell(c, Art.rgba(k.accent, 0.5), (hash(i + 2) * 0.42 - 0.26) * L, (hash(i + 30) - 0.4) * ry, ry * (0.03 + hash(i) * 0.05));
      curve(c, Art.rgba(k.fin, 0.95), 0.02 * L, ry * 0.3, [[-0.08 * L, ry * 0.34 + wig * 2, -0.14 * L, ry * 0.62], [-0.02 * L, ry * 0.6, 0.02 * L, ry * 0.3]]);
      eye(c, sp, 0.2 * L, -ry * 0.42, Math.max(2, ry * 0.12));
      glowAt(c, lx, ly, L * 0.17, luz, 0.6 + 0.25 * Math.sin(t * 8));
      ell(c, '#f4ffff', lx, ly, L * 0.032);
    },

    // polvo de orelhas (dumbo)
    polvo(c, sp, L, ry, t, sil) {
      const k = sp.cores, f = Math.sin(t * 4) * ry * 0.22;
      for (let i = 0; i < 7; i++) {
        const x = (-0.26 + i * 0.08) * L, s = Math.sin(t * 4 + i) * ry * 0.14;
        curve(c, sil || (i % 2 ? k.body : Art.shade(k.body, -0.22)), x, ry * 0.2, [[x - 0.06 * L + s, ry * 0.8, x - 0.02 * L + s, ry * (1.02 - (i % 2) * 0.16)]], ry * 0.2);
      }
      for (const s of [-1, 1]) curve(c, sil || k.fin, s * 0.24 * L, -ry * 0.46, [[s * 0.46 * L, -ry * 1.1 - f, s * 0.52 * L, -ry * 0.6 - f], [s * 0.42 * L, -ry * 0.3, s * 0.24 * L, -ry * 0.2]]);
      const g = c.createLinearGradient(0, -ry, 0, ry * 0.5);
      g.addColorStop(0, Art.shade(k.body, 0.18));
      g.addColorStop(1, k.body);
      curve(c, sil || g, -0.32 * L, ry * 0.22, [[-0.36 * L, -ry, 0, -ry], [0.36 * L, -ry, 0.32 * L, ry * 0.22], [0, ry * 0.5, -0.32 * L, ry * 0.22]]);
      c.shadowBlur = 0;
      if (sil) return;
      ell(c, 'rgba(255,255,255,0.22)', -0.08 * L, -ry * 0.68, 0.12 * L, ry * 0.12, -0.2);
      eye(c, sp, 0.02 * L, -ry * 0.12, Math.max(2.4, ry * 0.14));
      eye(c, sp, 0.22 * L, -ry * 0.12, Math.max(2.4, ry * 0.14));
    },
  });

  Object.assign(Mundos, { termas, gelo, abismo });
})();
