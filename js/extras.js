// Lagoa Poucas Bolas — desenho das roupas especiais e dos companheiros.
// Mesma origem do pescador: (0,0) = quadril, virado para a direita. Cabeça em (6,-62).

const Extras = (() => {
  const TAU = Math.PI * 2;

  // ---------- atalhos de desenho ----------
  function ell(c, cor, x, y, rx, ry = rx, rot = 0) {
    c.fillStyle = cor;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, TAU);
    c.fill();
  }
  function poly(c, cor, pts) {
    c.fillStyle = cor;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fill();
  }
  // [x,y] inicial e depois curvas quadráticas [cx,cy,x,y]
  function curve(c, cor, x, y, qs, stroke = 0) {
    c.beginPath();
    c.moveTo(x, y);
    for (const q of qs) c.quadraticCurveTo(q[0], q[1], q[2], q[3]);
    if (stroke) {
      c.strokeStyle = cor;
      c.lineWidth = stroke;
      c.lineCap = 'round';
      c.stroke();
    } else {
      c.closePath();
      c.fillStyle = cor;
      c.fill();
    }
  }
  function line(c, cor, w, pts) {
    c.strokeStyle = cor;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
  }

  // ---------- CHAPÉUS ----------
  const HATS = {
    viseira(c, h) {
      c.fillStyle = h.cor;
      Art.roundRect(c, -6, -71, 23, 5, 2);
      c.fill();
      curve(c, h.cor2, 11, -70, [[24, -70, 27, -64], [18, -67, 11, -66]]);
    },
    bandana(c, h, t) {
      const s = Math.sin(t * 2.2) * 1.5;
      curve(c, h.cor2, -5, -68, [[-14, -66 + s, -19, -58 + s], [-12, -61, -5, -64]]);
      curve(c, h.cor2, -5, -67, [[-12, -62, -14, -52 + s], [-8, -58, -4, -64]]);
      curve(c, h.cor, -6, -65, [[-7, -80, 6, -79], [17, -78, 16, -67], [6, -70, -6, -65]]);
      for (const [x, y] of [[-1, -71], [4, -75], [9, -72], [12, -75], [2, -69.5]]) ell(c, 'rgba(255,245,230,0.75)', x, y, 0.9);
      ell(c, h.cor2, -6, -66, 2.4);
    },
    aviador(c, h) {
      curve(c, h.cor, -6, -62, [[-8, -81, 6, -80], [18, -79, 16, -68], [8, -70, 5, -66], [6, -58, 3, -50], [-3, -52, -6, -62]]);
      curve(c, h.cor2, -3, -54, [[0, -50, 3.5, -51], [5, -54, 4, -57], [0, -58, -3, -54]]);
      line(c, h.cor2, 2.4, [-5, -69, 15, -71]);
      ell(c, '#2a2320', 6, -75, 4.4, 3.4);
      ell(c, '#8fb6bd', 6, -75, 3.1, 2.2);
      ell(c, '#2a2320', 13, -74.5, 3.6, 3.2);
      ell(c, '#8fb6bd', 13, -74.5, 2.4, 2.1);
    },
    cowboy(c, h) {
      curve(c, h.cor, -17, -71, [[-10, -64, 5, -66], [20, -65, 28, -72], [20, -62, 5, -62.5], [-12, -61, -17, -71]]);
      curve(c, h.cor, -5, -66, [[-5, -84, 1, -84], [5, -80, 10, -84], [16, -83, 15, -66]]);
      c.fillStyle = h.cor2;
      c.fillRect(-5, -70, 20, 3);
      ell(c, '#d0a94a', 11, -68.5, 1.4);
    },
    fedora(c, h) {
      curve(c, h.cor, -14, -64, [[-4, -68, 5, -67], [20, -67, 24, -62], [10, -64, 5, -64], [-6, -64, -14, -64]]);
      curve(c, h.cor, -5, -66, [[-6, -82, 1, -82], [6, -78, 12, -81], [16, -78, 15, -66]]);
      c.fillStyle = h.cor2;
      c.fillRect(-5, -70.5, 20, 4);
      curve(c, '#b5382e', -3, -70, [[-8, -80, -5, -86], [-1, -79, -1, -70]]);
    },
    mineiro(c, h, t) {
      curve(c, h.cor, -7, -66, [[-7, -82, 5, -82], [18, -82, 17, -66]]);
      c.fillStyle = h.cor2;
      Art.roundRect(c, -9, -68, 30, 3.4, 1.6);
      c.fill();
      line(c, h.cor2, 1.6, [5, -81, 5, -69]);
      ell(c, '#4a4d50', 16, -73, 4, 4.2);
      const g = c.createRadialGradient(19, -73, 0, 19, -73, 26);
      g.addColorStop(0, `rgba(255,242,190,${0.7 + Math.sin(t * 9) * 0.05})`);
      g.addColorStop(1, 'rgba(255,235,170,0)');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(18, -75);
      c.lineTo(46, -86);
      c.lineTo(46, -58);
      c.lineTo(18, -71);
      c.fill();
      ell(c, '#fff6d6', 18.5, -73, 1.8, 3);
    },
    cartola(c, h) {
      ell(c, h.cor, 5, -67, 18, 3.2, 0.03);
      poly(c, h.cor, [-5, -67, -7, -94, 17, -94, 15, -67]);
      ell(c, '#34363c', 5, -94, 12, 2.4);
      poly(c, h.cor2, [-5.2, -70, -5.6, -75, 15.6, -75, 15.2, -70]);
      line(c, 'rgba(255,255,255,0.14)', 2, [11, -90, 10.5, -77]);
    },
    viking(c, h) {
      curve(c, '#e6dcc0', -4, -72, [[-17, -74, -16, -90], [-10, -82, -2, -79]]);
      curve(c, '#e6dcc0', 13, -74, [[26, -75, 25, -91], [19, -82, 10, -80]]);
      curve(c, h.cor, -6, -65, [[-7, -84, 5, -84], [18, -84, 16, -66]]);
      c.fillStyle = h.cor2;
      Art.roundRect(c, -7, -69.5, 24, 4.5, 1.5);
      c.fill();
      line(c, h.cor2, 3, [5, -83, 5, -69]);
      for (const x of [-4, 1, 9, 14]) ell(c, '#e0c98a', x, -67.2, 0.9);
      poly(c, h.cor, [13, -66, 17.5, -66, 17, -58, 15, -58]);
    },
    pirata(c, h) {
      curve(c, h.cor, -16, -70, [[-8, -87, 5, -88], [18, -88, 26, -71], [16, -70, 6, -64], [-6, -70, -16, -70]]);
      curve(c, h.cor2, -16, -70, [[-6, -69, 6, -64], [16, -70, 26, -71]], 1.8);
      ell(c, '#e8e3d4', 6, -78, 3.3, 3);
      ell(c, '#e8e3d4', 6, -75, 2, 1.6);
      ell(c, h.cor, 4.8, -78, 0.9);
      ell(c, h.cor, 7.4, -78, 0.9);
      line(c, '#e8e3d4', 1.1, [1, -74, 11, -70.5]);
      line(c, '#e8e3d4', 1.1, [11, -74, 1, -70.5]);
      curve(c, '#a8283c', -6, -80, [[-18, -92, -26, -82], [-18, -80, -8, -75]]);
    },
    polvo(c, h, t) {
      for (let i = 0; i < 6; i++) {
        const x = -6 + i * 4.6, s = Math.sin(t * 2 + i * 1.1) * 1.8;
        curve(c, i % 2 ? h.cor : Art.shade(h.cor, -0.2), x, -70, [[x - 3 + s, -62, x + (i < 2 ? -5 : 1) + s, i < 3 ? -54 : -64]], 3.6);
      }
      curve(c, h.cor, -8, -68, [[-14, -92, 5, -93], [23, -92, 18, -68], [5, -64, -8, -68]]);
      for (const [x, y, r] of [[-4, -82, 1.8], [1, -88, 1.3], [-5, -75, 1.2], [8, -90, 1]]) ell(c, h.cor2, x, y, r);
      ell(c, '#f0e6c8', 7, -77, 2.9, 2.6);
      ell(c, '#f0e6c8', 14, -77, 2.6, 2.5);
      c.fillStyle = '#15110f';
      c.fillRect(5.2, -77.6, 4, 1.4);
      c.fillRect(12.5, -77.6, 3.2, 1.4);
    },
    tubarao(c, h) {
      curve(c, h.cor, 0, -50, [[-13, -56, -10, -70], [-6, -86, 10, -84], [24, -82, 29, -74], [20, -71, 14, -70], [4, -70, 3, -62], [2, -54, 0, -50]]);
      curve(c, h.cor2, -5, -80, [[-10, -92, -17, -95], [-13, -84, -11, -74]]);
      curve(c, '#dfe3e0', 28, -74, [[18, -70, 12, -70], [20, -73, 28, -74]]);
      c.fillStyle = '#f2efe4';
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        c.moveTo(8 + i * 2.8, -70.5 - i * 0.5);
        c.lineTo(9.4 + i * 2.8, -66.5 - i * 0.5);
        c.lineTo(10.8 + i * 2.8, -71 - i * 0.5);
      }
      c.fill();
      ell(c, '#101315', 15, -77, 1.7);
      ell(c, '#fff', 15.5, -77.6, 0.5);
      for (let i = 0; i < 3; i++) line(c, h.cor2, 1.1, [-5 + i * 2.6, -72, -6 + i * 2.6, -65]);
    },
    samurai(c, h) {
      curve(c, h.cor2, -6, -69, [[-18, -62, -17, -51], [-9, -52, -3, -56]]);
      for (let i = 0; i < 3; i++) curve(c, 'rgba(0,0,0,0.4)', -8 - i * 2.6, -65 + i * 4, [[-5, -62 + i * 4, -3, -61 + i * 3]], 1);
      curve(c, h.cor, -7, -66, [[-8, -84, 5, -85], [18, -84, 17, -67]]);
      for (let i = 0; i < 4; i++) curve(c, 'rgba(255,255,255,0.14)', 5, -84, [[-3 + i * 6, -80, -4 + i * 6, -68]], 0.9);
      poly(c, h.cor2, [-7, -69, 17, -70, 24, -64, -7, -65]);
      curve(c, '#d9ac3e', 12, -71, [[2, -80, 2, -97], [8, -86, 14, -77]]);
      curve(c, '#d9ac3e', 14, -71, [[26, -79, 28, -95], [20, -86, 12, -77]]);
      ell(c, '#d9ac3e', 13.5, -73, 3);
      ell(c, h.cor2, 13.5, -73, 1.4);
    },
    escafandro(c, h) {
      const g = c.createLinearGradient(-12, -80, 22, -48);
      g.addColorStop(0, Art.shade(h.cor, 0.25));
      g.addColorStop(0.5, h.cor);
      g.addColorStop(1, h.cor2);
      ell(c, g, 5, -64, 17, 18);
      c.fillStyle = h.cor2;
      Art.roundRect(c, -12, -50, 32, 6, 3);
      c.fill();
      for (let i = 0; i < 5; i++) ell(c, '#e0b870', -8 + i * 6, -47, 1.1);
      ell(c, h.cor2, 14, -64, 8, 9);
      ell(c, '#1b333c', 15, -64, 6, 7);
      curve(c, 'rgba(190,230,235,0.6)', 12, -68, [[14, -70, 17, -69]], 1.5);
      line(c, h.cor2, 1.3, [15, -71, 15, -57]);
      line(c, h.cor2, 1.3, [9, -64, 21, -64]);
      ell(c, h.cor2, 0, -64, 4.6);
      ell(c, '#1b333c', 0, -64, 3);
      c.fillStyle = h.cor2;
      c.fillRect(2, -85, 6, 5);
      curve(c, '#3a3f42', 2, -83, [[-16, -86, -18, -60], [-18, -48, -12, -42]], 2.4);
    },
    aureola(c, h, t) {
      c.save();
      c.shadowColor = h.cor;
      c.shadowBlur = 12;
      c.strokeStyle = h.cor;
      c.lineWidth = 2.6;
      c.beginPath();
      c.ellipse(5, -86 + Math.sin(t * 1.8) * 1.4, 13, 3.8, -0.05, 0, TAU);
      c.stroke();
      c.restore();
    },
    fogo(c, h, t) {
      c.save();
      c.shadowColor = 'rgba(255,130,30,0.9)';
      c.shadowBlur = 14;
      for (let k = 0; k < 2; k++) {
        c.fillStyle = k ? '#ffd86b' : h.cor;
        for (let i = 0; i < 5; i++) {
          const x = -4 + i * 4.6, top = (k ? 8 : 16) * (0.8 + 0.3 * Math.sin(t * 9 + i * 2.1)) * (i === 2 ? 1.35 : 1);
          const sway = Math.sin(t * 6 + i) * 2;
          c.beginPath();
          c.moveTo(x - (k ? 1.8 : 3.2), -71);
          c.quadraticCurveTo(x - 3, -74 - top * 0.5, x + sway, -72 - top);
          c.quadraticCurveTo(x + 3.4, -74 - top * 0.4, x + (k ? 1.8 : 3.2), -71);
          c.fill();
        }
      }
      c.restore();
      c.fillStyle = h.cor2;
      Art.roundRect(c, -7, -73, 24, 5, 2);
      c.fill();
      for (const x of [-3, 5, 13]) ell(c, '#ff9a3c', x, -70.5, 1.3);
    },
    // peixe betta de nadadeiras longas pousado em um boné: lembrança da fase beta
    betta(c, h, t) {
      const s = Math.sin(t * 2.1), s2 = Math.sin(t * 2.1 + 1);
      const fin = c.createLinearGradient(-4, -84, -34, -70);
      fin.addColorStop(0, h.cor);
      fin.addColorStop(0.45, '#7a3fa0');
      fin.addColorStop(1, '#e04a50');
      // cauda em véu, caindo atrás da cabeça
      curve(c, fin, -3, -86, [[-18, -104 + s * 2, -35, -97 + s * 3], [-28, -90, -38, -82 + s2 * 3], [-29, -78, -35, -64 + s * 3], [-24, -68, -25, -55 + s2 * 3], [-10, -62, -3, -80]]);
      for (let i = 0; i < 6; i++) {
        const a = i / 5;
        curve(c, 'rgba(255,220,225,0.28)', -4, -83, [[-16, -92 + a * 22, -30 + a * 7, -94 + a * 34 + s * 2]], 0.8);
      }
      // dorsal
      curve(c, fin, 12, -90, [[6, -104 + s, -10, -108 + s2 * 2], [-6, -98, -7, -88]]);
      curve(c, 'rgba(255,220,225,0.28)', 5, -91, [[0, -98, -6, -104 + s2 * 2]], 0.8);
      // boné
      curve(c, '#1d2533', -6, -66, [[-7, -80, 5, -80], [17, -80, 16, -67]]);
      curve(c, '#141a25', 11, -69, [[24, -70, 28, -64], [18, -66, 11, -66]]);
      c.fillStyle = h.cor2;
      Art.roundRect(c, -6.5, -71.5, 23, 6.2, 1.5);
      c.fill();
      c.fillStyle = '#fff3d8';
      c.font = '700 5.6px "Barlow Condensed", sans-serif';
      c.textAlign = 'center';
      c.fillText('BETA', 6, -66.6);
      // corpo do peixe
      const body = c.createLinearGradient(0, -93, 0, -77);
      body.addColorStop(0, '#16325f');
      body.addColorStop(0.5, '#3f86dd');
      body.addColorStop(1, '#23498f');
      curve(c, body, -7, -84, [[4, -96, 19, -88], [25, -85, 23, -83], [8, -74, -7, -82]]);
      c.strokeStyle = 'rgba(170,225,255,0.5)';
      c.lineWidth = 0.7;
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.arc(-2 + i * 3.4, -84.5, 3, -1, 1);
        c.stroke();
      }
      // nadadeira de baixo e brânquia
      curve(c, '#e04a50', 8, -79, [[4, -72 + s, -6, -70 + s2], [-2, -76, -2, -80]]);
      curve(c, '#c23a52', 13, -88, [[10, -84, 13, -80]], 1.4);
      ell(c, '#ffd66b', 18.5, -86, 1.9);
      ell(c, '#0d0d0d', 18.9, -86, 1.1);
      line(c, '#132a52', 0.9, [23, -83.6, 20.5, -82.8]);
    },
  };

  // ---------- BARBAS ----------
  const BEARDS = {
    cavanhaque(c, f) {
      curve(c, f.cor, 9, -53, [[9, -45, 14, -44], [18, -48, 16, -54]]);
      curve(c, f.cor, 17, -57, [[12, -58, 9, -54], [13, -55, 17, -55.5]]);
    },
    tranca(c, f) {
      curve(c, f.cor, -2, -60, [[0, -48, 9, -46], [16, -48, 16, -56], [8, -55, 4, -60]]);
      for (let i = 0; i < 4; i++) {
        ell(c, i % 2 ? Art.shade(f.cor, -0.2) : f.cor, 13 + i * 0.8, -44 + i * 5, 4.2 - i * 0.6, 3.4);
      }
      c.fillStyle = '#c9ced1';
      c.fillRect(13, -27.5, 5, 2.4);
      poly(c, f.cor, [13.5, -25, 17.5, -25, 16, -19]);
    },
    tentaculos(c, f, t) {
      for (let i = 0; i < 6; i++) {
        const x = 1 + i * 2.9, s = Math.sin(t * 1.9 + i * 0.9) * 2.4, len = 15 + (i % 3) * 4;
        curve(c, i % 2 ? f.cor : Art.shade(f.cor, -0.22), x, -54, [[x - 2 + s, -54 + len * 0.6, x + 1.5 + s, -54 + len]], 3.2);
        ell(c, Art.shade(f.cor, 0.35), x + s * 0.5, -54 + len * 0.6, 0.7);
      }
      curve(c, f.cor, -2, -60, [[0, -50, 9, -50], [16, -50, 16, -56], [8, -56, 4, -60]]);
    },
    brasa(c, f, t) {
      c.save();
      c.shadowColor = 'rgba(255,120,30,0.9)';
      c.shadowBlur = 10;
      curve(c, '#3a1a10', -2, -60, [[0, -46, 9, -42], [17, -46, 16, -56], [8, -55, 4, -60]]);
      for (let i = 0; i < 5; i++) {
        const x = 2 + i * 3, d = 7 + 4 * Math.sin(t * 7 + i * 1.9);
        curve(c, i % 2 ? '#ffc04d' : f.cor, x - 1.6, -54, [[x - 2, -50, x + Math.sin(t * 5 + i), -47 + d * 0.6], [x + 2, -50, x + 1.6, -54]]);
      }
      c.restore();
    },
  };

  // ---------- ROSTO ----------
  const FACES = {
    redondo(c, f) {
      line(c, f.cor, 1.1, [1, -65, 9, -65]);
      ell(c, 'rgba(210,230,235,0.35)', 12.5, -64, 3.6);
      c.strokeStyle = f.cor;
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(12.5, -64, 3.7, 0, TAU);
      c.stroke();
    },
    escuro(c, f) {
      line(c, f.cor, 1.5, [0, -65.5, 9, -65.5]);
      poly(c, f.cor, [7.5, -67, 17.5, -66.5, 17, -62, 13.5, -60.8, 9, -61.8]);
      line(c, 'rgba(255,255,255,0.35)', 0.9, [10, -65.5, 12, -62.8]);
    },
    aviador(c, f) {
      line(c, f.cor, 1.1, [0, -66, 17, -66.3]);
      curve(c, '#3d4a3c', 8, -66, [[8, -59, 12.5, -59], [17, -60, 17, -66]]);
      curve(c, f.cor, 8, -66, [[8, -59, 12.5, -59], [17, -60, 17, -66]], 0.9);
      line(c, 'rgba(255,255,255,0.4)', 0.9, [10, -64.5, 11.5, -61.5]);
    },
    tapaolho(c, f) {
      line(c, f.cor, 1.4, [-4, -62, 16, -69]);
      ell(c, f.cor, 12.6, -64, 3.6, 3.9);
    },
    cachimbo(c, f, t) {
      curve(c, f.cor, 14, -54, [[22, -53, 24, -50]], 1.8);
      curve(c, f.cor, 21.5, -55, [[22, -47, 25.5, -47], [29, -48, 29, -55]]);
      ell(c, '#d9642a', 25.2, -55, 3.2, 1);
      for (let i = 0; i < 3; i++) {
        const k = (t * 0.35 + i / 3) % 1;
        ell(c, `rgba(225,225,220,${0.35 * (1 - k)})`, 25 + Math.sin(t + i * 2) * 3 * k + k * 4, -58 - k * 24, 1.5 + k * 4);
      }
    },
    mergulho(c, f) {
      line(c, '#1d2226', 2.4, [-5, -65, 9, -66]);
      c.fillStyle = f.cor;
      Art.roundRect(c, 6.5, -70, 12, 11, 3.5);
      c.fill();
      c.fillStyle = 'rgba(140,205,220,0.9)';
      Art.roundRect(c, 8.5, -68, 8.6, 7, 2.4);
      c.fill();
      ell(c, '#1d1712', 12.8, -64, 1.2);
      curve(c, f.cor, -3, -56, [[-6, -70, -4, -86]], 3);
      line(c, '#1d2226', 3, [-4, -86, -4, -83]);
      curve(c, '#1d2226', -3, -55, [[4, -50, 15, -54]], 2);
    },
    monoculo(c, f) {
      c.strokeStyle = f.cor;
      c.lineWidth = 1.3;
      c.beginPath();
      c.arc(12.7, -64, 3.6, 0, TAU);
      c.stroke();
      ell(c, 'rgba(220,240,245,0.3)', 12.7, -64, 3.2);
      curve(c, f.cor, 10, -61, [[4, -50, 8, -40]], 0.7);
    },
    oni(c, f) {
      curve(c, '#e8e0cc', 10, -71, [[10, -80, 15, -84], [15, -77, 14, -71]]);
      curve(c, f.cor, 4, -72, [[16, -75, 18, -66], [23, -60, 18, -56], [17, -48, 8, -50], [3, -58, 4, -72]]);
      line(c, '#1a0f0f', 2, [8.5, -68, 15, -65.5]);
      ell(c, '#ffd75a', 12.5, -63.5, 2, 1.5);
      ell(c, '#120a0a', 13, -63.5, 0.9);
      curve(c, '#1a0f0f', 8, -56, [[13, -59, 18, -57], [15, -51, 8, -56]]);
      poly(c, '#f0e8d4', [10, -56, 11.4, -61, 12.8, -56.5]);
      poly(c, '#f0e8d4', [15, -56.6, 16.4, -61, 17.6, -56.6]);
    },
    laser(c, f, t) {
      c.save();
      c.shadowColor = f.cor;
      c.shadowBlur = 12;
      const g = c.createLinearGradient(13, 0, 74, 0);
      g.addColorStop(0, f.cor);
      g.addColorStop(1, 'rgba(255,60,50,0)');
      c.strokeStyle = g;
      c.lineWidth = 1.8 + Math.sin(t * 14) * 0.5;
      c.beginPath();
      c.moveTo(13, -64);
      c.lineTo(74, -57);
      c.stroke();
      ell(c, '#ffe6e0', 12.8, -64, 1.9);
      c.restore();
    },
  };

  // ---------- CASACOS (desenhados já recortados no formato do tronco) ----------
  const COATS = {
    listras(c, k) {
      c.fillStyle = k.cor3;
      for (let y = -46; y < 2; y += 7) c.fillRect(-22, y, 46, 3);
    },
    flores(c, k) {
      const pts = [[-10, -36], [4, -40], [9, -26], [-4, -24], [-13, -14], [5, -10], [-5, -3], [12, -5], [0, -33]];
      pts.forEach(([x, y], i) => {
        const cor = i % 2 ? k.cor3 : '#e8735a';
        for (let p = 0; p < 5; p++) ell(c, cor, x + Math.cos(p * 1.257 + i) * 2.2, y + Math.sin(p * 1.257 + i) * 2.2, 1.6);
        ell(c, '#fff0c8', x, y, 1.1);
      });
    },
    salva(c, k) {
      c.fillStyle = k.cor2;
      c.fillRect(-22, -30, 46, 3.4);
      c.fillRect(-22, -14, 46, 3.4);
      line(c, 'rgba(0,0,0,0.35)', 1.2, [4, -50, 5, 2]);
      c.fillStyle = '#1d2226';
      c.fillRect(1, -31, 7, 5);
      c.fillRect(1, -15, 7, 5);
    },
    puffer(c) {
      for (let y = -40; y < 2; y += 9) {
        curve(c, 'rgba(0,0,0,0.35)', -20, y, [[0, y + 5, 18, y]], 1.4);
        curve(c, 'rgba(255,255,255,0.14)', -18, y + 4, [[0, y + 9, 16, y + 4]], 2.2);
      }
    },
    terno(c, k) {
      poly(c, '#e8e6de', [2, -50, 14, -46, 11, -18]);
      poly(c, k.cor3, [8, -46, 12, -45, 12.5, -24, 10, -20, 8, -26]);
      poly(c, k.cor2, [-1, -51, 4, -49, 11, -18, 5, -26]);
      ell(c, '#c9ced1', 8, -12, 1.1);
      ell(c, '#c9ced1', 7, -5, 1.1);
      poly(c, '#e8e6de', [-8, -33, -2, -34, -3, -30, -8, -30]);
    },
    capitao(c, k) {
      for (let i = 0; i < 4; i++) {
        ell(c, k.cor3, 3, -38 + i * 10, 1.5);
        ell(c, k.cor3, 10, -38 + i * 10, 1.5);
      }
      line(c, k.cor3, 1.2, [6.5, -50, 7, 2]);
      c.fillStyle = '#e8e6de';
      c.fillRect(0, -52, 12, 5);
      c.fillStyle = k.cor3;
      c.fillRect(-22, -6, 46, 2.6);
    },
    quimono(c, k) {
      c.strokeStyle = k.cor3;
      c.lineWidth = 0.9;
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < 5; i++) {
          for (const rad of [5, 3]) {
            c.beginPath();
            c.arc(-18 + i * 9 + (r % 2) * 4.5, 2 - r * 6, rad, Math.PI, 0);
            c.stroke();
          }
        }
      }
      line(c, k.cor3, 3, [0, -51, 10, -18]);
      c.fillStyle = '#8f2c34';
      c.fillRect(-22, -16, 46, 8);
    },
    armadura(c, k) {
      const g = c.createLinearGradient(-18, 0, 16, 0);
      g.addColorStop(0, k.cor2);
      g.addColorStop(0.6, Art.shade(k.cor, 0.35));
      g.addColorStop(1, k.cor2);
      c.fillStyle = g;
      c.fillRect(-24, -56, 50, 62);
      curve(c, 'rgba(0,0,0,0.45)', -20, -20, [[2, -14, 18, -22]], 1.4);
      curve(c, 'rgba(0,0,0,0.35)', -20, -13, [[2, -7, 18, -14]], 1.2);
      curve(c, 'rgba(0,0,0,0.35)', -20, -6, [[2, 0, 18, -7]], 1.2);
      line(c, 'rgba(255,255,255,0.4)', 1.2, [8, -46, 10, -24]);
      for (const [x, y] of [[-12, -23], [0, -21], [11, -24]]) ell(c, '#d8dde0', x, y, 1);
    },
    neon(c, k, t) {
      c.save();
      c.shadowColor = k.cor3;
      c.shadowBlur = 8;
      c.globalAlpha = 0.85 + Math.sin(t * 3) * 0.15;
      line(c, k.cor3, 1.5, [8, -50, 11, -24, 8, 2]);
      line(c, k.cor3, 1.5, [-18, -26, -4, -26, 2, -18, 12, -18]);
      line(c, '#e648b4', 1.5, [-18, -14, -8, -14, -3, -7, 12, -7]);
      c.restore();
    },
    manto(c, k) {
      line(c, '#d9ac3e', 2, [6, -50, 9, 2]);
      curve(c, k.cor3, -14, -46, [[0, -56, 15, -46], [14, -38, 4, -40], [-8, -38, -14, -46]]);
      for (const [x, y] of [[-8, -45], [-1, -47], [6, -45], [1, -42.5], [11, -44]]) ell(c, '#1d1712', x, y, 0.9, 1.3);
      ell(c, '#d9ac3e', 8, -38, 2.6);
      ell(c, '#3f9a78', 8, -38, 1.4);
    },
  };

  // o que aparece atrás do pescador
  function back(c, k, b, t) {
    if (k.tipo !== 'manto') return;
    const s = Math.sin(t * 1.3) * 2;
    c.save();
    c.translate(0, b);
    curve(c, k.cor2, -6, -48, [[-24, -34, -32 + s, 2], [-18, 6, 4, 2], [0, -20, -6, -48]]);
    curve(c, k.cor3, -32 + s, 2, [[-18, 6, 4, 2]], 5);
    for (let i = 0; i < 5; i++) ell(c, '#1d1712', -28 + s * 0.8 + i * 7, 3 + (i % 2), 0.9, 1.3);
    c.restore();
  }

  // recorte do tronco já aplicado por angler.js
  function coat(c, k, b, t) {
    if (!COATS[k.tipo]) return;
    c.save();
    c.clip();
    c.translate(0, b * 0.6);
    COATS[k.tipo](c, k, t);
    c.restore();
  }

  // ---------- CALÇAS ----------
  // front = perna da frente
  function pants(c, k, pele, front, t, w = front ? 11 : 10) {
    const [hx, hy, kx, ky, fx, fy] = front ? [0, -4, 30, -5, 35, 26] : [-2, -6, 24, -7, 26, 26];
    if (k.tipo === 'bermuda') {
      const mx = kx + (fx - kx) * 0.25, my = ky + (fy - ky) * 0.25;
      line(c, front ? pele.cor : pele.cor2, w - 3, [mx, my, fx, fy]);
    } else if (k.tipo === 'tracos') {
      for (let i = 0; i < 9; i++) {
        const onShin = i >= 5, u = onShin ? (i - 4.6) / 5 : i / 5;
        const x = onShin ? kx + (fx - kx) * u : hx + (kx - hx) * u;
        const y = onShin ? ky + (fy - ky) * u : hy + (ky - hy) * u;
        if (onShin) line(c, k.cor3, 1.6, [x - w / 2 + 1, y, x + w / 2 - 1, y]);
        else line(c, k.cor3, 1.6, [x, y - w / 2 + 1, x, y + w / 2 - 1]);
      }
    } else if (k.tipo === 'armadura') {
      ell(c, front ? Art.shade(k.cor, 0.25) : k.cor, kx + 1, ky, 7, 6.5);
      ell(c, k.cor2, kx + 1, ky, 2);
      for (let i = 1; i < 4; i++) line(c, 'rgba(0,0,0,0.4)', 1.1, [kx - 4 + i, ky + 5 + i * 5, kx + 7 + i, ky + 5 + i * 5]);
      line(c, 'rgba(255,255,255,0.35)', 1.3, [hx + 6, hy - 3, kx - 7, ky - 3]);
    } else if (k.tipo === 'neon') {
      c.save();
      c.shadowColor = k.cor3;
      c.shadowBlur = 8;
      c.globalAlpha = 0.85 + Math.sin(t * 3 + 1) * 0.15;
      line(c, k.cor3, 1.6, [hx + 4, hy, kx, ky, fx, fy - 5]);
      c.restore();
    }
  }
  // alças do macacão, por cima do casaco
  function straps(c, k, b) {
    if (k.tipo !== 'macacao') return;
    poly(c, k.cor, [-15, 2, -16, -20, 14, -22 + b, 13, 2]);
    line(c, k.cor, 3.6, [-12, -20, -7, -46 + b]);
    line(c, k.cor, 3.6, [11, -21, 8, -47 + b]);
    ell(c, '#c9ced1', 10.6, -20, 1.4);
    c.fillStyle = k.cor2;
    c.fillRect(-4, -16, 11, 8);
  }

  // ---------- COMPANHEIROS ----------
  // origem = chão entre as patas, virados para a direita
  const blink = (t, k) => (t + k) % 4.3 < 0.13;
  function eye(c, t, k, x, y, r = 1.3, cor = '#0f0d0c') {
    if (blink(t, k)) line(c, cor, 0.9, [x - r, y, x + r, y]);
    else {
      ell(c, cor, x, y, r);
      ell(c, 'rgba(255,255,255,0.85)', x + r * 0.35, y - r * 0.35, r * 0.3);
    }
  }
  const PETS = {
    caranguejo(c, t) {
      const s = Math.sin(t * 2.4);
      for (let i = 0; i < 3; i++) {
        line(c, '#8c3626', 1.8, [-7, -6, -13 - i * 1.5, -7 + i * 2.5, -14 - i, 0]);
        line(c, '#8c3626', 1.8, [7, -6, 13 + i * 1.5, -7 + i * 2.5, 14 + i, 0]);
      }
      line(c, '#a8442f', 2.6, [-8, -9, -15, -14]);
      line(c, '#a8442f', 2.6, [8, -9, 15, -15 - s]);
      for (const [x, y] of [[-16, -17], [16, -19 - s]]) {
        curve(c, '#c2553a', x - 4.5, y + 2, [[x - 5, y - 6, x - 1, y - 6], [x - 1, y - 2, x + 2, y - 6], [x + 6, y - 2, x + 3, y + 3]]);
      }
      curve(c, '#b54a33', -11, -7, [[-10, -15, 0, -15], [10, -15, 11, -7], [6, -1, 0, -1], [-6, -1, -11, -7]]);
      line(c, '#a8442f', 1.4, [-3, -13, -3.5, -18]);
      line(c, '#a8442f', 1.4, [4, -13, 4.5, -18]);
      eye(c, t, 0, -3.5, -18.5, 1.6);
      eye(c, t, 0, 4.5, -18.5, 1.6);
    },
    pato(c, t) {
      const b = Math.sin(t * 2) * 0.6;
      line(c, '#cf7f2a', 1.8, [-2, -5, -2, 0, 2, 0]);
      line(c, '#cf7f2a', 1.8, [4, -5, 4, 0, 8, 0]);
      curve(c, '#8d7a63', -17, -17, [[-14, -4, 2, -3], [15, -4, 12, -15], [4, -19, -6, -15], [-12, -14, -17, -17]]);
      curve(c, '#6b5b49', -10, -14, [[-2, -4, 8, -10], [4, -17, -10, -14]]);
      curve(c, '#e8e4d6', 5, -15, [[10, -20, 12, -16], [9, -13, 5, -13]]);
      ell(c, '#2c5c45', 10, -24 + b, 5.6, 6);
      c.fillStyle = '#2c5c45';
      c.fillRect(6, -22 + b, 7, 6);
      curve(c, '#d9a13a', 14.5, -26 + b, [[22, -25 + b, 22, -22.5 + b], [18, -21 + b, 14, -22 + b]]);
      eye(c, t, 1, 11.6, -25.5 + b, 1.1);
    },
    gato(c, t) {
      const s = Math.sin(t * 1.4) * 4;
      curve(c, '#1c1b1f', -9, -3, [[-22, -2, -19, -16 + s], [-18, -22 + s, -22, -24 + s]], 3.4);
      curve(c, '#1c1b1f', -11, 0, [[-13, -22, 2, -26], [11, -22, 10, 0]]);
      line(c, '#26252a', 3.4, [6, -14, 7.5, -1.5]);
      ell(c, '#1c1b1f', 6, -29, 8, 7);
      poly(c, '#1c1b1f', [-1, -32, 0, -41, 5, -35]);
      poly(c, '#1c1b1f', [7, -35, 12, -41, 13, -31]);
      poly(c, '#6b4650', [0.8, -34, 1.2, -38, 3.4, -35]);
      for (const x of [5, 11]) {
        if (blink(t, 2)) line(c, '#8fb04a', 1, [x - 1.6, -29, x + 1.6, -29]);
        else { ell(c, '#b9d45a', x, -29.5, 1.9, 1.7); ell(c, '#0c0c0c', x, -29.5, 0.6, 1.5); }
      }
      ell(c, '#a0626a', 9, -26, 0.9, 0.7);
      line(c, 'rgba(230,230,230,0.4)', 0.5, [10, -25.5, 18, -27]);
      line(c, 'rgba(230,230,230,0.4)', 0.5, [10, -25, 18, -23.5]);
    },
    caramelo(c, t) {
      const s = Math.sin(t * 9) * 3.5;
      curve(c, '#c08540', -11, -5, [[-20, -8, -22, -18 + s]], 3.4);
      curve(c, '#c08540', -13, 0, [[-15, -20, 0, -28], [12, -26, 11, 0]]);
      curve(c, '#dcb27a', 4, -20, [[12, -18, 10, -5], [5, -8, 4, -20]]);
      line(c, '#c08540', 4.4, [7, -16, 8, -2]);
      ell(c, '#dcb27a', 9.5, -1.8, 3.6, 2);
      ell(c, '#c98f48', 5, -32, 8.4, 7.6);
      curve(c, '#c98f48', 9, -34, [[20, -33, 20, -29], [17, -25, 8, -26]]);
      ell(c, '#1b1613', 19.4, -31, 1.9, 1.6);
      curve(c, '#7d5222', -2, -37, [[-9, -34, -6, -24], [0, -27, 2, -36]]);
      eye(c, t, 3, 9, -33.5, 1.4);
      curve(c, '#c4606a', 13.5, -27, [[14, -20 + s * 0.3, 16.6, -22], [17.5, -25, 16.5, -27.5]]);
      line(c, '#8f2c34', 2.4, [-1, -25, 10, -24]);
      ell(c, '#d9ac3e', 7, -22, 1.8);
    },
    garca(c, t) {
      const b = Math.sin(t * 1.1) * 1;
      line(c, '#4a4136', 1.6, [0, -18, 1, 0, 5, 0]);
      line(c, '#4a4136', 1.6, [-3, -18, -5, -11, 1, -12]);
      curve(c, '#e9ebe8', -19, -16, [[-8, -36, 6, -30], [10, -22, 0, -16], [-8, -14, -19, -16]]);
      curve(c, '#c3cacb', -19, -16, [[-8, -27, 3, -24], [-4, -16, -19, -16]]);
      curve(c, '#e9ebe8', 4, -27, [[16, -36, 7, -44 + b], [3, -50 + b, 8, -55 + b]], 3.4);
      ell(c, '#e9ebe8', 10, -56 + b, 4, 3.2);
      poly(c, '#d9a13a', [13, -57.6 + b, 28, -54 + b, 13, -54.4 + b]);
      curve(c, '#2b3238', 9, -58 + b, [[0, -60 + b, -5, -54 + b]], 1.4);
      eye(c, t, 0.5, 11.5, -57 + b, 0.9);
    },
    pinguim(c, t) {
      const s = Math.sin(t * 2) * 1.2;
      ell(c, '#d98a2e', -3, -1, 4.4, 1.8);
      ell(c, '#d98a2e', 6, -1, 4.4, 1.8);
      ell(c, '#1d242c', 0, -16, 11, 15.5);
      ell(c, '#eef0ec', 3.4, -14, 8, 12.5);
      ell(c, '#1d242c', 2 + s * 0.3, -33, 8, 7.6);
      ell(c, '#eef0ec', 6 + s * 0.3, -31.5, 4.4, 4.6);
      ell(c, '#e0b03a', 1, -27, 3.4, 2.2);
      curve(c, '#161b21', -6, -24, [[-16, -14 + s, -14, -6 + s], [-8, -10, -5, -14]]);
      curve(c, '#161b21', 7, -22, [[13, -14, 11, -8 - s], [6, -12, 6, -18]]);
      poly(c, '#d98a2e', [9.5, -33, 16, -30.5, 9.5, -29.5]);
      eye(c, t, 1.5, 6.6, -34, 1.2);
    },
    capivara(c, t) {
      const b = Math.sin(t * 1.2) * 0.5;
      for (const x of [-14, -7, 7, 12]) line(c, '#5f4028', 4.2, [x, -8, x, -1.6]);
      curve(c, '#8a5f3c', -21, -8, [[-24, -27, -4, -27 + b], [14, -28, 15, -12], [6, -4, -8, -4], [-18, -4, -21, -8]]);
      curve(c, '#936842', 4, -26, [[6, -38 + b, 16, -37 + b], [28, -36 + b, 27, -26 + b], [26, -20 + b, 16, -20], [8, -18, 4, -26]]);
      ell(c, '#6b4527', 9, -37 + b, 2.6, 2.9);
      ell(c, '#4a3120', 26, -30 + b, 2, 3);
      line(c, '#4a3120', 1, [26, -24 + b, 20, -23 + b]);
      line(c, '#33200f', 1.4, [14.5, -32 + b, 18, -31.6 + b]);
      for (let i = 0; i < 7; i++) line(c, 'rgba(60,38,20,0.35)', 0.9, [-17 + i * 4, -20 + (i % 3) * 3, -19 + i * 4, -16 + (i % 3) * 3]);
      // laranja equilibrada na cabeça
      ell(c, '#df8428', 15, -41 + b, 4.2);
      curve(c, '#4f7a3a', 15, -45 + b, [[18, -49 + b, 21, -46 + b], [18, -44 + b, 15, -45 + b]]);
    },
    lontra(c, t) {
      const s = Math.sin(t * 1.8);
      curve(c, '#4d3627', -8, -3, [[-20, -1, -25, -7 + s * 2]], 5);
      curve(c, '#5d4230', -10, 0, [[-13, -22, -2, -31], [10, -30, 10, 0]]);
      curve(c, '#b99b78', 2, -26, [[10, -24, 8, -2], [1, -4, 2, -26]]);
      ell(c, '#5d4230', 3, -34, 7.6, 6.8);
      ell(c, '#b99b78', 8, -31.5, 4.6, 3.6);
      ell(c, '#4d3627', -2, -39, 2);
      ell(c, '#1b1613', 11.5, -33, 1.6, 1.3);
      eye(c, t, 2.4, 6, -35.5, 1.3);
      line(c, 'rgba(235,225,210,0.6)', 0.5, [9, -31, 17, -32]);
      line(c, 'rgba(235,225,210,0.6)', 0.5, [9, -30, 17, -29]);
      // segurando uma pedra
      line(c, '#4d3627', 3.2, [0, -20, 8, -17 + s]);
      ell(c, '#8b949a', 11, -18 + s, 4, 3);
      line(c, '#5d4230', 3.2, [4, -22, 11, -20.5 + s]);
    },
    dragao(c, t) {
      const f = Math.sin(t * 3) * 5, b = Math.sin(t * 1.5) * 0.7;
      curve(c, '#7a2530', -8, -4, [[-22, -2, -25, -14], [-25, -20, -21, -22]], 4);
      poly(c, '#e0a23a', [-24, -20, -21, -29, -17, -21]);
      curve(c, '#a03a3a', -3, -22, [[-14, -42 - f, -28, -42 - f], [-22, -34 - f * 0.5, -24, -27], [-16, -28, -14, -20], [-8, -22, -3, -18]]);
      line(c, '#5c1a24', 1, [-4, -21, -26, -41 - f]);
      line(c, '#5c1a24', 1, [-4, -21, -23, -28]);
      curve(c, '#8f2c34', -11, 0, [[-13, -20, 0, -27], [12, -24, 11, 0]]);
      curve(c, '#e0b468', 3, -22, [[11, -18, 9, -1], [2, -3, 3, -22]]);
      for (let i = 0; i < 4; i++) line(c, 'rgba(120,60,20,0.5)', 0.8, [4, -17 + i * 4.4, 9, -16.6 + i * 4.4]);
      ell(c, '#8f2c34', 6, -32 + b, 8, 7);
      curve(c, '#8f2c34', 9, -36 + b, [[20, -35 + b, 20, -30 + b], [18, -26 + b, 8, -27 + b]]);
      curve(c, '#e0b468', 2, -37 + b, [[-3, -43 + b, -7, -44 + b], [-3, -38 + b, -1, -34 + b]]);
      ell(c, '#ffd04a', 9.5, -33.5 + b, 2);
      ell(c, '#120a0a', 10, -33.5 + b, 0.7, 1.7);
      ell(c, '#4a1219', 18, -32.5 + b, 0.8);
      // uma baforada de vez em quando
      const k = (t % 5) / 0.9;
      if (k < 1) {
        c.save();
        c.shadowColor = '#ff8a2a';
        c.shadowBlur = 10;
        curve(c, `rgba(255,150,50,${1 - k})`, 20, -30 + b, [[28 + k * 10, -38 + b, 34 + k * 14, -30 + b], [28 + k * 8, -24 + b, 20, -29 + b]]);
        c.restore();
      }
    },
  };

  const at = (map) => (c, item, b, t) => {
    const fn = map[item.tipo];
    if (!fn) return false;
    c.save();
    c.translate(0, b);
    fn(c, item, t);
    c.restore();
    return true;
  };

  return {
    hat: at(HATS), beard: at(BEARDS), face: at(FACES),
    coat, back, pants, straps,
    hop: -9, // instante do último pulo
    pet(c, item, t) {
      if (!item || !PETS[item.tipo]) return;
      const k = (t - this.hop) / 0.5;
      c.save();
      if (k > 0 && k < 1) c.translate(0, -Math.sin(k * Math.PI) * 18);
      PETS[item.tipo](c, t);
      c.restore();
    },
    ell, poly, curve, line,
    mapas: { HATS, COATS, FACES }, // feminino.js acrescenta os desenhos dele aqui
  };
})();
