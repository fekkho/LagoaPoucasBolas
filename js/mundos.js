// Lagoa Poucas Bolas — desenho do rio, do mar e dos peixes de formato diferente.
// A lagoa e os peixes comuns ficam em art.js; termas, gelo e abismo, em mundos-novos.js.

const Mundos = (() => {
  const { ell, poly, curve, line } = Extras;
  const TAU = Math.PI * 2;
  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function noise1(x) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return hash(i) * (1 - u) + hash(i + 1) * u;
  }
  function fillGrad(g, x, y, w, h, stops) {
    const gr = g.createLinearGradient(0, y, 0, y + h);
    for (const [p, c] of stops) gr.addColorStop(p, c);
    g.fillStyle = gr;
    g.fillRect(x, y, w, h);
  }
  function ridge(g, W, waterY, base, amp, freq, color, seed) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, waterY + 2);
    for (let x = 0; x <= W + 10; x += 6) {
      const n = noise1(x * freq + seed) * 0.65 + noise1(x * freq * 2.7 + seed * 3) * 0.35;
      g.lineTo(x, base - n * amp);
    }
    g.lineTo(W, waterY + 2);
    g.closePath();
    g.fill();
  }
  function ground(g, W, H, sandY, top, bottom) {
    const sg = g.createLinearGradient(0, sandY - 10, 0, H);
    sg.addColorStop(0, top);
    sg.addColorStop(1, bottom);
    g.fillStyle = sg;
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, sandY + Math.sin(x * 0.015) * 6 + noise1(x * 0.05) * 6);
    g.lineTo(W, H);
    g.closePath();
    g.fill();
  }
  function rock(g, x, y, w, h, top, bottom, seed) {
    const rg = g.createLinearGradient(0, y - h, 0, y);
    rg.addColorStop(0, top);
    rg.addColorStop(1, bottom);
    g.fillStyle = rg;
    g.beginPath();
    g.moveTo(x - w, y);
    for (let i = 1; i < 8; i++) {
      const a = Math.PI - (i / 8) * Math.PI;
      const k = 0.82 + hash(seed + i) * 0.3;
      g.lineTo(x + Math.cos(a) * w * k, y - Math.sin(a) * h * k);
    }
    g.lineTo(x + w, y);
    g.closePath();
    g.fill();
  }

  // ---------- RIO ----------
  const fallX = W => W * 0.8;
  const fallTop = waterY => waterY - Math.min(130, waterY * 0.62);

  const rio = {
    build(g, W, H, waterY, sandY) {
      fillGrad(g, 0, 0, W, waterY + 2, [[0, '#3c6178'], [0.5, '#8fb3b8'], [0.9, '#dcdcbf'], [1, '#e4dfc0']]);
      const sx = W * 0.5;
      const glow = g.createRadialGradient(sx, waterY * 0.35, 0, sx, waterY * 0.35, 300);
      glow.addColorStop(0, 'rgba(255,244,210,0.55)');
      glow.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, W, waterY);

      ridge(g, W, waterY, waterY - 44, 84, 0.007, 'rgba(112,142,142,0.8)', 21);
      ridge(g, W, waterY, waterY - 22, 70, 0.011, '#55776a', 34);

      // paredão da cachoeira
      const fx = fallX(W), top = fallTop(waterY);
      g.fillStyle = '#4b5a50';
      g.beginPath();
      g.moveTo(fx - 120, waterY + 2);
      g.lineTo(fx - 92, waterY - 40);
      g.lineTo(fx - 66, top + 30);
      g.lineTo(fx - 34, top + 2);
      g.lineTo(fx + 40, top - 4);
      g.lineTo(fx + 90, top + 12);
      g.lineTo(W + 10, top + 4);
      g.lineTo(W + 10, waterY + 2);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(20,30,28,0.18)';
      g.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        const x = fx - 70 + hash(i) * (W - fx + 70), y = top + 26 + hash(i + 40) * (waterY - top - 40);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + 2, y + 14 + hash(i + 8) * 22);
        g.stroke();
      }
      fillGrad(g, fx - 28, top, 56, waterY - top, [[0, '#e9f0ea'], [0.5, '#c3d9d8'], [1, '#e6efec']]);

      // mata: copas arredondadas
      const tree = (x, y, r, c) => {
        g.fillStyle = c;
        g.beginPath();
        for (let k = 0; k < 5; k++) g.ellipse(x + (hash(x + k) - 0.5) * r * 1.7, y - hash(x * 2 + k) * r * 0.8, r * 0.7, r * 0.55, 0, 0, TAU);
        g.fill();
      };
      for (let i = 0; i < Math.ceil(W / 26); i++) {
        const x = i * 26 + hash(i) * 14;
        if (Math.abs(x - fx) < 48) continue;
        const onCliff = x > fx - 30;
        tree(x, onCliff ? top + 8 : waterY - 10 - hash(i + 5) * 12, 13 + hash(i + 9) * 12, i % 2 ? '#2c4a35' : '#36583c');
      }
      for (let i = 0; i < Math.ceil(W / 22); i++) {
        const x = i * 22 + hash(i + 70) * 10;
        if (x > fx - 100) break;
        tree(x, waterY - 5, 8 + hash(i + 33) * 8, '#20382a');
      }
      for (let i = 0; i < 9; i++) rock(g, fx - 96 + i * 24, waterY + 4, 12 + hash(i + 11) * 10, 8 + hash(i + 15) * 12, '#66726a', '#39443f', i * 9);

      fillGrad(g, 0, waterY, W, H - waterY, [[0, '#7fa99a'], [0.12, '#4e8779'], [0.5, '#265c53'], [1, '#0d2b29']]);
      g.fillStyle = 'rgba(28,50,38,0.3)';
      g.fillRect(0, waterY, W, 9);

      // leito de seixos e rochas
      ground(g, W, H, sandY, '#4d5148', '#23282a');
      const cores = ['#6a7068', '#565d58', '#7a7766', '#47504d', '#665f52'];
      for (let i = 0; i < W / 7; i++) {
        const r = 3 + hash(i + 2) * 8;
        ell(g, cores[i % 5], hash(i * 3 + 1) * W, sandY + 4 + hash(i + 50) * 26, r, r * 0.55);
      }
      for (let i = 0; i < Math.ceil(W / 210); i++) {
        const w = 26 + hash(i * 7 + 1) * 34;
        rock(g, 90 + i * 210 + hash(i * 5) * 120, sandY + 8, w, w * 0.8, '#5f6b64', '#252d2c', i * 13 + 5);
      }
    },

    live(c, W, H, waterY, sandY, t) {
      // cachoeira
      const fx = fallX(W), top = fallTop(waterY);
      c.save();
      c.beginPath();
      c.rect(fx - 28, top, 56, waterY - top + 2);
      c.clip();
      for (let i = 0; i < 22; i++) {
        const x = fx - 27 + hash(i) * 54, len = 24 + hash(i + 5) * 40, span = waterY - top + len;
        const y = top - len + ((hash(i + 9) * span + t * (150 + hash(i + 2) * 90)) % span);
        c.fillStyle = i % 3 ? 'rgba(255,255,255,0.5)' : 'rgba(110,150,155,0.35)';
        c.fillRect(x, y, 1.6 + hash(i + 1) * 2, len);
      }
      c.restore();
      for (let i = 0; i < 8; i++) {
        const k = (t * 0.4 + i / 8) % 1;
        ell(c, `rgba(240,248,244,${0.28 * (1 - k)})`, fx - 34 + i * 10, waterY - 2 - k * 26, 12 + k * 18, 6 + k * 9);
      }

      // feixes de luz
      for (let i = 0; !Gfx.simples && i < Math.ceil(W / 220); i++) {
        const bx = 200 + i * 220 + Math.sin(t * 0.3 + i) * 24, a = 0.04 + 0.02 * Math.sin(t * 0.8 + i * 1.7);
        const lg = c.createLinearGradient(0, waterY, 0, sandY);
        lg.addColorStop(0, `rgba(235,250,215,${a})`);
        lg.addColorStop(1, 'rgba(235,250,215,0)');
        poly(c, lg, [bx, waterY, bx + 40, waterY, bx - 40, sandY, bx - 110, sandY]);
      }

      // correnteza: riscos que andam para a esquerda
      c.lineCap = 'round';
      for (let i = 0; i < Math.round(W / 26); i++) {
        const d = hash(i + 3), len = 40 + hash(i + 8) * 90, span = W + 300;
        const x = W + 150 - ((hash(i) * span + t * (150 + 130 * (1 - d))) % span);
        const y = waterY + 14 + d * (sandY - waterY - 30) + Math.sin(t + i) * 3;
        c.strokeStyle = `rgba(225,245,235,${0.05 + 0.1 * (1 - d)})`;
        c.lineWidth = 1 + (1 - d);
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + len / 2, y - 5 + Math.sin(t * 2 + i) * 3, x + len, y);
        c.stroke();
      }

      // plantas deitadas pela corrente
      for (let i = 0; i < Math.ceil(W / 60); i++) {
        const wx = hash(i * 5 + 1) * W, hgt = 26 + hash(i * 5 + 2) * 50;
        c.strokeStyle = i % 3 ? 'rgba(52,96,62,0.9)' : 'rgba(92,120,58,0.85)';
        c.lineWidth = 2 + hash(i) * 2;
        c.beginPath();
        c.moveTo(wx, sandY + 10);
        for (let s = 1; s <= 5; s++) c.lineTo(wx - s * s * 2.6 + Math.sin(t * 3 + s * 0.9 + i) * s * 1.2, sandY + 10 - (hgt / 5) * s);
        c.stroke();
      }

      // espuma na superfície
      c.strokeStyle = 'rgba(240,248,240,0.65)';
      c.lineWidth = 1.5;
      c.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const y = waterY + Math.sin(x * 0.07 + t * 4) * 1.6 + Math.sin(x * 0.021 + t * 2.4) * 1.4;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      for (let i = 0; i < Math.round(W / 34); i++) {
        const span = W + 80, x = W + 40 - ((hash(i + 60) * span + t * 120) % span);
        ell(c, 'rgba(245,250,245,0.5)', x, waterY + 3 + hash(i + 61) * 7, 5 + hash(i + 62) * 10, 1.1);
      }
    },
    fog: ['rgba(10,40,36,0)', 'rgba(10,40,36,0.1)', 'rgba(6,26,25,0.42)'],
  };

  // ---------- MAR ----------
  const mar = {
    build(g, W, H, waterY, sandY) {
      fillGrad(g, 0, 0, W, waterY + 2, [[0, '#24344f'], [0.42, '#6a7490'], [0.75, '#d5937a'], [1, '#f4c48c']]);
      const sx = W * 0.62, sy = waterY - 12;
      const glow = g.createRadialGradient(sx, sy, 0, sx, sy, 340);
      glow.addColorStop(0, 'rgba(255,214,150,0.85)');
      glow.addColorStop(0.3, 'rgba(250,170,110,0.3)');
      glow.addColorStop(1, 'rgba(240,150,110,0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, W, waterY);
      ell(g, '#ffe9c2', sx, sy, 34);

      // ilha com farol
      const ix = W * 0.9;
      curve(g, '#3b3f4d', ix - 110, waterY + 2, [[ix - 60, waterY - 16, ix - 20, waterY - 26], [ix + 20, waterY - 44, ix + 60, waterY - 20], [ix + 100, waterY - 8, ix + 130, waterY + 2]]);
      poly(g, '#d8d2c6', [ix + 2, waterY - 30, ix + 5, waterY - 68, ix + 13, waterY - 68, ix + 16, waterY - 30]);
      poly(g, '#8f3a34', [ix + 3, waterY - 44, ix + 4, waterY - 54, ix + 14, waterY - 54, ix + 15, waterY - 44]);
      g.fillStyle = '#2a2d36';
      g.fillRect(ix + 3, waterY - 71, 12, 3);
      g.fillStyle = '#ffe9a8';
      g.fillRect(ix + 6, waterY - 77, 6, 6);
      poly(g, '#8f3a34', [ix + 4, waterY - 77, ix + 9, waterY - 83, ix + 14, waterY - 77]);

      fillGrad(g, 0, waterY, W, H - waterY, [[0, '#5d8fa6'], [0.1, '#2d7093'], [0.45, '#124468'], [1, '#041728']]);
      fillGrad(g, 0, waterY, W, 26, [[0, 'rgba(250,180,120,0.35)'], [1, 'rgba(250,180,120,0)']]);

      ground(g, W, H, sandY, '#6b6a5c', '#2a3036');

      // navio naufragado ao fundo
      const nx = W * 0.6;
      g.save();
      g.translate(nx, sandY + 6);
      g.rotate(-0.12);
      g.globalAlpha = 0.75;
      curve(g, '#16232c', -120, -52, [[-110, -4, -60, 6], [40, 14, 112, 4], [124, -30, 136, -66], [90, -40, 40, -38], [-50, -34, -120, -52]]);
      line(g, '#16232c', 6, [-20, -34, -34, -120]);
      line(g, '#16232c', 4, [-64, -96, -2, -86]);
      line(g, '#16232c', 5, [58, -40, 66, -92]);
      line(g, 'rgba(22,35,44,0.8)', 1, [-34, -118, 60, -40]);
      for (let i = 0; i < 5; i++) ell(g, '#0a141a', -70 + i * 34, -18, 4.5);
      g.restore();

      // corais
      const cores = ['#a8505a', '#c27a4a', '#7a5a94', '#b59a4e', '#4e8a86'];
      for (let i = 0; i < Math.ceil(W / 70); i++) {
        const x = hash(i * 11 + 3) * W, c = cores[i % 5], s = 0.7 + hash(i + 6) * 0.9;
        const kind = i % 3;
        if (kind === 0) {
          for (let k = -2; k <= 2; k++) {
            curve(g, c, x, sandY + 10, [[x + k * 5 * s, sandY - 8 * s, x + k * 9 * s, sandY - (30 - Math.abs(k) * 5) * s]], 4 * s);
            line(g, c, 2.6 * s, [x + k * 6 * s, sandY - 12 * s, x + (k * 6 + 5) * s, sandY - 22 * s]);
          }
        } else if (kind === 1) {
          ell(g, c, x, sandY + 6, 20 * s, 14 * s);
          for (let k = 0; k < 5; k++) curve(g, 'rgba(0,0,0,0.22)', x - 14 * s + k * 6 * s, sandY + 4, [[x - 12 * s + k * 6 * s, sandY - 4 * s, x - 8 * s + k * 5 * s, sandY - 5 * s]], 1.6);
        } else {
          for (let k = 0; k < 4; k++) {
            const hh = (16 + hash(i + k) * 22) * s, tx = x + k * 9 * s;
            g.fillStyle = c;
            Art.roundRect(g, tx, sandY + 10 - hh, 7 * s, hh, 3);
            g.fill();
            ell(g, 'rgba(0,0,0,0.4)', tx + 3.5 * s, sandY + 11 - hh, 2.4 * s, 1.2 * s);
          }
        }
      }
    },

    live(c, W, H, waterY, sandY, t) {
      // gaivotas e veleiro distante
      for (let i = 0; i < 4; i++) {
        const x = ((hash(i + 12) * W + t * (9 + i * 2)) % (W + 100)) - 50, y = waterY * (0.3 + hash(i + 5) * 0.25) + Math.sin(t * 0.7 + i) * 6;
        const f = Math.sin(t * 5 + i * 2) * 3;
        curve(c, 'rgba(235,235,235,0.75)', x - 9, y - f, [[x - 4, y - 5, x, y], [x + 4, y - 5, x + 9, y - f]], 1.5);
      }
      const bx = W * 0.45 + Math.sin(t * 0.05) * 40, by = waterY - 1 + Math.sin(t * 1.1) * 0.8;
      poly(c, '#3a3f4e', [bx - 13, by - 4, bx + 14, by - 4, bx + 9, by + 1, bx - 10, by + 1]);
      poly(c, 'rgba(240,225,205,0.9)', [bx, by - 30, bx, by - 6, bx - 12, by - 6]);
      poly(c, 'rgba(225,200,180,0.9)', [bx + 2, by - 27, bx + 2, by - 6, bx + 11, by - 6]);

      // luz do farol
      const a = Math.max(0, Math.sin(t * 0.9)) * 0.5, ix = W * 0.9 + 9, iy = waterY - 74;
      const lg = c.createRadialGradient(ix, iy, 0, ix, iy, 40);
      lg.addColorStop(0, `rgba(255,240,190,${a})`);
      lg.addColorStop(1, 'rgba(255,240,190,0)');
      c.fillStyle = lg;
      c.fillRect(ix - 40, iy - 40, 80, 80);

      // reflexo do sol
      for (let i = 0; i < 12; i++) {
        const w = (90 - i * 5) * (0.7 + 0.3 * Math.sin(t * 2 + i * 1.3));
        c.fillStyle = `rgba(255,205,140,${0.4 - i * 0.03})`;
        c.fillRect(W * 0.62 - w / 2 + Math.sin(t * 1.5 + i) * 8, waterY + 5 + i * 5, w, 1.8);
      }
      for (let i = 0; !Gfx.simples && i < Math.ceil(W / 170); i++) {
        const x = 150 + i * 170 + Math.sin(t * 0.25 + i) * 40, al = 0.05 + 0.025 * Math.sin(t * 0.6 + i * 1.7);
        const g = c.createLinearGradient(0, waterY, 0, sandY);
        g.addColorStop(0, `rgba(170,220,240,${al})`);
        g.addColorStop(1, 'rgba(170,220,240,0)');
        poly(c, g, [x, waterY, x + 54, waterY, x - 30, sandY, x - 130, sandY]);
      }

      // cardume ao longe
      for (let i = 0; i < 26; i++) {
        const gx = ((t * 22) % (W + 300)) - 150;
        const x = gx + (hash(i) - 0.5) * 130, y = waterY + (sandY - waterY) * 0.42 + (hash(i + 30) - 0.5) * 46 + Math.sin(t * 2 + i) * 2;
        ell(c, 'rgba(150,195,215,0.22)', x, y, 5, 1.7);
      }

      // algas altas
      c.lineCap = 'round';
      for (let i = 0; i < Math.ceil(W / 90); i++) {
        const wx = hash(i * 5 + 4) * W, hgt = 70 + hash(i * 5 + 2) * 130;
        c.strokeStyle = i % 2 ? 'rgba(64,92,52,0.85)' : 'rgba(40,78,66,0.85)';
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(wx, sandY + 8);
        for (let s = 1; s <= 8; s++) c.lineTo(wx + Math.sin(t * 0.9 + s * 0.6 + i) * s * 2.6, sandY + 8 - (hgt / 8) * s);
        c.stroke();
        for (let s = 2; s <= 8; s++) {
          const x = wx + Math.sin(t * 0.9 + s * 0.6 + i) * s * 2.6, y = sandY + 8 - (hgt / 8) * s;
          ell(c, c.strokeStyle, x + (s % 2 ? 6 : -6), y, 7, 2.3, s % 2 ? -0.5 : 0.5);
        }
      }

      // ondas
      for (let k = 0; k < 2; k++) {
        c.beginPath();
        c.moveTo(0, waterY + 12);
        for (let x = 0; x <= W + 8; x += 8) {
          c.lineTo(x, waterY + k * 3 + Math.sin(x * 0.024 + t * (1.5 - k * 0.4) + k * 2) * (3.4 - k) + Math.sin(x * 0.06 + t * 2.2) * 1.2);
        }
        c.lineTo(W, waterY + 12);
        c.closePath();
        c.fillStyle = k ? 'rgba(45,112,147,0.5)' : 'rgba(110,160,178,0.4)';
        c.fill();
        // crista da onda (só o contorno de cima)
        c.strokeStyle = 'rgba(250,232,210,0.55)';
        c.lineWidth = 1.1;
        c.beginPath();
        for (let x = 0; x <= W + 8; x += 8) {
          c.lineTo(x, waterY + k * 3 + Math.sin(x * 0.024 + t * (1.5 - k * 0.4) + k * 2) * (3.4 - k) + Math.sin(x * 0.06 + t * 2.2) * 1.2);
        }
        c.stroke();
      }
    },
    bob: true,
    platform: (...a) => boat(...a),
    fog: ['rgba(4,22,40,0)', 'rgba(4,22,40,0.16)', 'rgba(2,12,24,0.5)'],
  };

  // barco que substitui o píer no mar. A borda fica na mesma altura das tábuas do píer.
  function boat(c, waterY, t, deckY) {
    const hull = c.createLinearGradient(0, deckY - 4, 0, waterY + 26);
    hull.addColorStop(0, '#e6e1d2');
    hull.addColorStop(0.42, '#b9b3a2');
    hull.addColorStop(0.46, '#8f3a34');
    hull.addColorStop(1, '#4a1f1e');
    curve(c, hull, -10, deckY - 4, [[120, deckY + 2, 272, deckY - 8], [252, waterY + 14, 214, waterY + 24], [100, waterY + 28, -10, waterY + 26]]);
    line(c, '#33475a', 3, [-4, deckY + 9, 110, deckY + 12, 252, deckY + 5]);
    for (let i = 0; i < 3; i++) {
      c.fillStyle = '#1c2024';
      c.beginPath();
      c.arc(34 + i * 60, deckY + 22, 11, 0, TAU);
      c.arc(34 + i * 60, deckY + 22, 5, 0, TAU, true);
      c.fill();
      line(c, '#8c7a58', 1.5, [34 + i * 60, deckY + 11, 34 + i * 60, deckY]);
    }
    fillGrad(c, -10, deckY - 5, 276, 9, [[0, '#8a6a48'], [1, '#54402c']]);
    // guarda-corpo na popa
    line(c, '#b9c1c7', 2.4, [8, deckY - 4, 8, deckY - 40, 44, deckY - 40, 44, deckY - 4]);
    line(c, '#b9c1c7', 1.6, [8, deckY - 22, 44, deckY - 22]);
    c.strokeStyle = '#cf5a24';
    c.lineWidth = 6;
    c.beginPath();
    c.arc(26, deckY - 22, 11, 0, TAU);
    c.stroke();
    c.strokeStyle = '#f0ece0';
    c.lineWidth = 6;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.arc(26, deckY - 22, 11, i * Math.PI / 2 + 0.2, i * Math.PI / 2 + 0.62);
      c.stroke();
    }
  }

  // ---------- PEIXES DE OUTRO FORMATO ----------
  function paint(c, sp, L, ry, sil) {
    if (sil) return sil;
    const g = c.createLinearGradient(0, -ry, 0, ry);
    g.addColorStop(0, Art.shade(sp.cores.body, -0.4));
    g.addColorStop(0.4, sp.cores.body);
    g.addColorStop(0.65, sp.cores.body);
    g.addColorStop(1, sp.cores.belly);
    return g;
  }
  function fishEye(c, sp, x, y, r) {
    ell(c, sp.cores.eye || '#c4a248', x, y, r);
    ell(c, '#0d0d0d', x + r * 0.1, y, r * 0.6);
    ell(c, 'rgba(255,255,255,0.85)', x + r * 0.3, y - r * 0.3, r * 0.22);
  }

  const FORMAS = {
    enguia(c, sp, L, ry, t, sil, lw) {
      const N = 22, up = [], down = [], mid = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N, x = (0.46 - u * 0.96) * L;
        const y = Math.sin(u * 8.5 - t * 5) * ry * (0.1 + u * 0.75);
        const w = ry * 0.62 * Math.min(1, 0.62 + u * 3.4) * (1 - Math.pow(u, 2.4) * 0.94);
        up.push([x, y - w]);
        down.push([x, y + w]);
        mid.push([x, y, w]);
      }
      // nadadeira contínua
      c.beginPath();
      up.forEach(([x, y], i) => { const k = i < 5 ? 0 : ry * 0.32; if (i) c.lineTo(x, y - k); else c.moveTo(x, y); });
      [...down].reverse().forEach(([x, y], j) => { const i = N - j; c.lineTo(x, y + (i < 8 ? 0 : ry * 0.28)); });
      c.closePath();
      c.fillStyle = sil || Art.rgba(sp.cores.fin, 0.85);
      c.fill();

      c.beginPath();
      c.moveTo(up[0][0], up[0][1]);
      for (const [x, y] of up) c.lineTo(x, y);
      for (const [x, y] of [...down].reverse()) c.lineTo(x, y);
      c.quadraticCurveTo(0.53 * L, mid[0][1], up[0][0], up[0][1]);
      c.closePath();
      c.fillStyle = paint(c, sp, L, ry, sil);
      c.fill();
      c.shadowBlur = 0;
      if (sil) return;
      c.strokeStyle = Art.shade(sp.cores.body, -0.55);
      c.stroke();
      if (sp.pattern === 'spots') {
        for (let i = 3; i < N - 1; i++) {
          const [x, y, w] = mid[i];
          ell(c, Art.rgba(sp.cores.accent, 0.55), x, y - w * 0.35, w * 0.34, w * 0.26);
          ell(c, Art.rgba(sp.cores.accent, 0.4), x + L * 0.02, y + w * 0.3, w * 0.2);
        }
      }
      if (sp.extras.includes('glow')) {
        c.strokeStyle = `rgba(159,230,255,${0.5 + 0.5 * Math.sin(t * 15)})`;
        c.lineWidth = lw * 1.3;
        c.beginPath();
        for (let i = 4; i < N - 2; i++) {
          const [x, y, w] = mid[i];
          const yy = y + (i % 2 ? -1 : 1) * w * 1.25;
          if (i === 4) c.moveTo(x, yy); else c.lineTo(x, yy);
        }
        c.stroke();
      }
      const [hx, hy, hw] = mid[1];
      fishEye(c, sp, hx - 0.01 * L, hy - hw * 0.35, Math.max(2, ry * 0.2));
      line(c, Art.shade(sp.cores.body, -0.6), lw, [0.49 * L, mid[0][1] + hw * 0.3, 0.41 * L, hy + hw * 0.4]);
    },

    // nada de costas: a ponta do manto vai na frente e os tentáculos atrás
    lula(c, sp, L, ry, t, sil, lw) {
      const cor = sp.cores;
      for (let i = 0; i < 8; i++) {
        const y0 = (i - 3.5) * ry * 0.15, s = Math.sin(t * 4 + i * 0.8) * ry * 0.25;
        const long = i === 2 || i === 5, x1 = (long ? -0.62 : -0.44) * L;
        curve(c, sil || (i % 2 ? cor.body : Art.shade(cor.body, -0.25)), -0.1 * L, y0, [[-0.28 * L, y0 * 2.4 + s, x1, y0 * 2 - s]], ry * (long ? 0.11 : 0.17));
        if (long) ell(c, sil || cor.accent, x1, y0 * 2 - s, ry * 0.2, ry * 0.12);
      }
      // aletas
      const f = Math.sin(t * 4) * ry * 0.12;
      curve(c, sil || cor.fin, 0.5 * L, 0, [[0.36 * L, -ry * 1.15 - f, 0.18 * L, -ry * 0.75], [0.3 * L, 0, 0.18 * L, ry * 0.75], [0.36 * L, ry * 1.15 + f, 0.5 * L, 0]]);
      curve(c, paint(c, sp, L, ry, sil), 0.5 * L, 0, [[0.3 * L, -ry * 0.66, -0.04 * L, -ry * 0.5], [-0.09 * L, 0, -0.04 * L, ry * 0.5], [0.3 * L, ry * 0.66, 0.5 * L, 0]]);
      ell(c, sil || Art.shade(cor.body, -0.12), -0.09 * L, 0, 0.07 * L, ry * 0.42);
      c.shadowBlur = 0;
      if (sil) return;
      for (let i = 0; i < 16; i++) ell(c, Art.rgba(cor.accent, 0.5), (0.02 + hash(i + 3) * 0.34) * L, (hash(i + 20) - 0.5) * ry * 0.75, ry * (0.03 + hash(i) * 0.05));
      curve(c, 'rgba(255,255,255,0.22)', 0.02 * L, -ry * 0.28, [[0.2 * L, -ry * 0.4, 0.38 * L, -ry * 0.14]], ry * 0.1);
      fishEye(c, sp, -0.09 * L, -ry * 0.06, Math.max(2.4, ry * 0.2));
    },

    raia(c, sp, L, ry, t, sil, lw) {
      const f = Math.sin(t * 3.2), wing = ry * (0.82 + f * 0.14);
      curve(c, sil || sp.cores.fin, -0.3 * L, 0, [[-0.6 * L, f * 4, -0.86 * L, -f * 7]], Math.max(1.6, L * 0.022));
      curve(c, paint(c, sp, L, ry, sil), 0.46 * L, 0, [
        [0.28 * L, -ry * 0.25, -0.02 * L, -wing], [-0.1 * L, -ry * 0.4, -0.34 * L, -ry * 0.1],
        [-0.36 * L, 0, -0.34 * L, ry * 0.1], [-0.1 * L, ry * 0.4, -0.02 * L, wing], [0.28 * L, ry * 0.25, 0.46 * L, 0],
      ]);
      c.shadowBlur = 0;
      if (sil) return;
      c.strokeStyle = Art.shade(sp.cores.body, -0.5);
      c.stroke();
      for (let i = 0; i < 22; i++) {
        const x = (hash(i + 4) * 0.5 - 0.24) * L, m = (1 - Math.abs(x / L + 0.02) * 2.2) * wing * 0.62;
        c.strokeStyle = Art.rgba(sp.cores.accent, 0.7);
        c.lineWidth = lw;
        c.beginPath();
        c.arc(x, (hash(i + 44) * 2 - 1) * Math.max(3, m), 1.4 + hash(i) * 1.4, 0, TAU);
        c.stroke();
      }
      curve(c, 'rgba(0,0,0,0.25)', 0.36 * L, 0, [[0, -2, -0.3 * L, 0]], lw * 1.6);
      fishEye(c, sp, 0.27 * L, -ry * 0.16, 2.3);
      fishEye(c, sp, 0.27 * L, ry * 0.16, 2.3);
    },

    tubarao(c, sp, L, ry, t, sil, lw, wig) {
      const cor = sp.cores, fin = sil || cor.fin, w = wig * ry * 0.2;
      curve(c, fin, -0.38 * L, 0, [[-0.45 * L, -ry * 0.6 + w, -0.55 * L, -ry * 1.5 + w], [-0.5 * L, -ry * 0.4 + w, -0.45 * L, w * 0.5], [-0.47 * L, ry * 0.5 + w, -0.51 * L, ry * 0.95 + w], [-0.43 * L, ry * 0.4, -0.38 * L, 0]]);
      curve(c, fin, 0.1 * L, -ry * 0.8, [[0.0, -ry * 1.5, -0.1 * L, -ry * 1.75], [-0.07 * L, -ry * 1.1, -0.08 * L, -ry * 0.72]]);
      poly(c, fin, [-0.26 * L, -ry * 0.4, -0.32 * L, -ry * 0.72, -0.31 * L, -ry * 0.28]);
      poly(c, fin, [-0.2 * L, ry * 0.45, -0.27 * L, ry * 0.85, -0.26 * L, ry * 0.3]);
      const body = sil || (() => {
        const g = c.createLinearGradient(0, -ry, 0, ry);
        g.addColorStop(0, Art.shade(cor.body, -0.35));
        g.addColorStop(0.5, cor.body);
        g.addColorStop(0.64, cor.belly);
        g.addColorStop(1, cor.belly);
        return g;
      })();
      curve(c, body, 0.5 * L, -ry * 0.12, [[0.3 * L, -ry, 0.02 * L, -ry * 0.92], [-0.24 * L, -ry * 0.6, -0.42 * L, -ry * 0.1], [-0.42 * L, 0, -0.42 * L, ry * 0.1], [-0.2 * L, ry * 0.72, 0.1 * L, ry * 0.8], [0.34 * L, ry * 0.75, 0.5 * L, -ry * 0.12]]);
      c.shadowBlur = 0;
      if (!sil) {
        c.strokeStyle = Art.shade(cor.body, -0.5);
        c.lineWidth = lw;
        c.stroke();
        for (let i = 0; i < 5; i++) curve(c, 'rgba(15,25,35,0.5)', (0.23 - i * 0.02) * L, -ry * 0.32, [[(0.215 - i * 0.02) * L, 0, (0.23 - i * 0.02) * L, ry * 0.3]], lw * 1.1);
      }
      curve(c, fin, 0.16 * L, ry * 0.4, [[0.06 * L, ry * 1.1, -0.04 * L, ry * 1.55 + w], [0.02 * L, ry * 0.9, 0.06 * L, ry * 0.5]]);
      if (sil) return;
      curve(c, '#2a1a1c', 0.43 * L, ry * 0.14, [[0.36 * L, ry * 0.2, 0.31 * L, ry * 0.42], [0.38 * L, ry * 0.42, 0.43 * L, ry * 0.14]]);
      c.fillStyle = '#f2efe4';
      c.beginPath();
      for (let i = 0; i < 5; i++) {
        const x = (0.42 - i * 0.02) * L, y = ry * (0.16 + i * 0.04);
        c.moveTo(x, y);
        c.lineTo(x - 0.008 * L, y + ry * 0.14);
        c.lineTo(x - 0.018 * L, y + ry * 0.03);
      }
      c.fill();
      ell(c, '#0b0d10', 0.36 * L, -ry * 0.2, Math.max(2, ry * 0.12));
      ell(c, 'rgba(255,255,255,0.8)', 0.363 * L, -ry * 0.24, ry * 0.03);
    },
  };

  return { rio, mar, boat, FORMAS, util: { hash, noise1, fillGrad, ridge, ground, rock } };
})();
