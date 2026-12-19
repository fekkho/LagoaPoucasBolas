// Lagoa Poucas Bolas — dados de peixes, raridades e lixos.
// Para adicionar um peixe novo basta incluir um objeto em FISH.
// pesca.zona  = tamanho da barra verde (fração da barra, maior = mais fácil)
// pesca.vel   = rapidez do peixe na barra
// pesca.errat = quão imprevisível ele é (0 a 1)
// puxada = quanto a barra enche por segundo; tempo = segundos ganhos na captura; moedas = valor base na loja

const RARITIES = {
  comum:    { id: 'comum',    nome: 'Comum',    cor: '#8fa3b5', pontos: 10,  peso: 58,  puxada: 0.50, tempo: 0, moedas: 3 },
  incomum:  { id: 'incomum',  nome: 'Incomum',  cor: '#3fbf5f', pontos: 25,  peso: 26,  puxada: 0.40, tempo: 0, moedas: 8 },
  raro:     { id: 'raro',     nome: 'Raro',     cor: '#2f8fff', pontos: 60,  peso: 11,  puxada: 0.32, tempo: 3, moedas: 20 },
  epico:    { id: 'epico',    nome: 'Épico',    cor: '#b04cff', pontos: 150, peso: 4,   puxada: 0.27, tempo: 5, moedas: 50 },
  lendario: { id: 'lendario', nome: 'Lendário', cor: '#ffb300', pontos: 500, peso: 0.6, puxada: 0.24, tempo: 8, moedas: 200 },
};
const XP_RARIDADE = { comum: 5, incomum: 10, raro: 25, epico: 60, lendario: 200 };

// Cenários, na ordem em que são liberados. Para abrir um cenário é preciso chegar ao nível
// e ter pescado todas as espécies do anterior. Os peixes mais distantes valem mais (mult).
const CENARIOS = [
  { id: 'lagoa', nome: 'Lagoa', nivel: 1, desc: 'Água parada, fim de tarde e muito lixo. Onde tudo começa.',
    mult: { pontos: 1, moedas: 1, xp: 1 } },
  { id: 'rio', nome: 'Rio de corredeira', nivel: 8, desc: 'A correnteza leva os peixes depressa. Cachoeira ao fundo.',
    mult: { pontos: 1.2, moedas: 1.5, xp: 1.5 } },
  { id: 'mar', nome: 'Mar aberto', nivel: 16, desc: 'De barco, longe da costa. Aqui moram os gigantes.',
    mult: { pontos: 1.4, moedas: 2, xp: 2 } },
];
const CENARIO_BY_ID = Object.fromEntries(CENARIOS.map(c => [c.id, c]));

// Níveis: o XP vem dos peixes do álbum. Chegar ao nível n pede 50 * n * (n - 1) de XP no total.
const NIVEL_MAX = 50;
const xpDoNivel = n => 50 * n * (n - 1);
const nivelDe = xp => Math.min(NIVEL_MAX, Math.floor((1 + Math.sqrt(1 + (xp * 2) / 25)) / 2));
const premioDoNivel = n => 25 * n; // moedas ao alcançar o nível n

const RARITY_ORDER = ['comum', 'incomum', 'raro', 'epico', 'lendario'];

const FISH = [
  {
    id: 'lambari', nome: 'Lambari', raridade: 'comum',
    desc: 'Pequeno, rápido e sempre com fome. O clássico da lagoa.',
    depth: [0.0, 0.4], speed: [110, 160], size: [6, 14], len: 40, h: 0.38,
    cores: { body: '#aeb9be', belly: '#eceeea', fin: '#c99a45', accent: '#66757c' },
    pattern: 'none', extras: [],
    pesca: { zona: 0.28, vel: 1.1, errat: 0.4 },
  },
  {
    id: 'tilapia', nome: 'Tilápia', raridade: 'comum',
    desc: 'Se adapta a tudo. Até às suas iscas ruins.',
    depth: [0.2, 0.6], speed: [70, 110], size: [15, 35], len: 62, h: 0.5,
    cores: { body: '#6c8173', belly: '#d2d6c2', fin: '#8a5a52', accent: '#3d5044' },
    pattern: 'stripes', extras: [],
    pesca: { zona: 0.26, vel: 1.2, errat: 0.4 },
  },
  {
    id: 'cara', nome: 'Cará', raridade: 'comum',
    desc: 'Redondinho e curioso. Adora encostar no anzol.',
    depth: [0.3, 0.7], speed: [60, 90], size: [8, 18], len: 44, h: 0.62,
    cores: { body: '#a99047', belly: '#e6dcb3', fin: '#9c5839', accent: '#5e4a1e' },
    pattern: 'spots', extras: [],
    pesca: { zona: 0.28, vel: 1.0, errat: 0.35 },
  },
  {
    id: 'mandi', nome: 'Mandi', raridade: 'comum',
    desc: 'Mora no fundo, de bigode e tudo. Cuidado com o ferrão.',
    depth: [0.6, 1.0], speed: [60, 95], size: [10, 25], len: 54, h: 0.32,
    cores: { body: '#a89566', belly: '#e4dbc0', fin: '#776641', accent: '#463b25' },
    pattern: 'stripes', extras: ['whiskers'],
    pesca: { zona: 0.27, vel: 1.1, errat: 0.35 },
  },
  {
    id: 'baiacu', nome: 'Baiacu Bolinha', raridade: 'incomum',
    desc: 'Quando se assusta vira uma bola. O mascote não oficial da lagoa.',
    depth: [0.15, 0.6], speed: [40, 70], size: [8, 20], len: 44, h: 0.85,
    cores: { body: '#b8ad72', belly: '#eeead2', fin: '#86a38c', accent: '#5c5628' },
    pattern: 'spots', extras: ['puffer'],
    pesca: { zona: 0.24, vel: 1.4, errat: 0.55 },
  },
  {
    id: 'traira', nome: 'Traíra', raridade: 'incomum',
    desc: 'Emboscadora paciente. Morde primeiro, pensa depois.',
    depth: [0.4, 0.85], speed: [80, 120], size: [25, 50], len: 78, h: 0.3,
    cores: { body: '#5a593b', belly: '#b9b28a', fin: '#4a3f2a', accent: '#26251a' },
    pattern: 'spots', extras: ['teeth'],
    pesca: { zona: 0.23, vel: 1.5, errat: 0.5 },
  },
  {
    id: 'piranha', nome: 'Piranha', raridade: 'incomum',
    desc: 'Pequena, nervosa e com dentes demais.',
    depth: [0.25, 0.7], speed: [130, 180], size: [15, 30], len: 50, h: 0.62,
    cores: { body: '#7a8691', belly: '#bf5640', fin: '#9e4430', accent: '#4f5b65' },
    pattern: 'none', extras: ['teeth'],
    pesca: { zona: 0.25, vel: 1.5, errat: 0.62 },
  },
  {
    id: 'pacu', nome: 'Pacu', raridade: 'incomum',
    desc: 'Primo vegetariano da piranha. Puxa com força.',
    depth: [0.3, 0.75], speed: [60, 90], size: [30, 60], len: 72, h: 0.7,
    cores: { body: '#5c666a', belly: '#c98c55', fin: '#394043', accent: '#40484c' },
    pattern: 'none', extras: [],
    pesca: { zona: 0.24, vel: 1.4, errat: 0.45 },
  },
  {
    id: 'carpa', nome: 'Carpa Laranja', raridade: 'raro',
    desc: 'Escamas laranja que brilham no sol. Dizem que dá sorte.',
    depth: [0.2, 0.7], speed: [55, 85], size: [35, 70], len: 80, h: 0.45,
    cores: { body: '#d8873a', belly: '#efcf9f', fin: '#c4652c', accent: '#8f4a14' },
    pattern: 'scales', extras: ['whiskers'],
    pesca: { zona: 0.21, vel: 1.7, errat: 0.58 },
  },
  {
    id: 'tucunare', nome: 'Tucunaré', raridade: 'raro',
    desc: 'Briguento e veloz. Tem um olho falso na cauda para te enganar.',
    depth: [0.05, 0.55], speed: [110, 150], size: [30, 65], len: 82, h: 0.42,
    cores: { body: '#9da23f', belly: '#e9dda3', fin: '#c25a2e', accent: '#27321a' },
    pattern: 'stripes', extras: ['eyespot'],
    pesca: { zona: 0.21, vel: 1.9, errat: 0.6 },
  },
  {
    id: 'pintado', nome: 'Pintado', raridade: 'raro',
    desc: 'Gigante pintado das águas fundas. Paciência é tudo.',
    depth: [0.65, 1.0], speed: [60, 90], size: [50, 100], len: 110, h: 0.26,
    cores: { body: '#878f94', belly: '#e6e8e8', fin: '#5d656a', accent: '#22272b' },
    pattern: 'spots', extras: ['whiskers'],
    pesca: { zona: 0.22, vel: 1.7, errat: 0.55 },
  },
  {
    id: 'pirarucu', nome: 'Pirarucu', raridade: 'epico',
    desc: 'Um dos maiores peixes de água doce do mundo. Respira ar, acredite.',
    depth: [0.5, 0.95], speed: [45, 70], size: [120, 250], len: 150, h: 0.25,
    cores: { body: '#3d4a3f', belly: '#c6bf9f', fin: '#953427', accent: '#a83e2b' },
    pattern: 'scalesRed', extras: [],
    pesca: { zona: 0.19, vel: 2.0, errat: 0.65 },
  },
  {
    id: 'peixelua', nome: 'Peixe-Lua da Lagoa', raridade: 'epico',
    desc: 'Brilha fraquinho no escuro. Ninguém sabe de onde veio.',
    depth: [0.3, 0.8], speed: [35, 55], size: [40, 90], len: 70, h: 0.9,
    cores: { body: '#8aa0c8', belly: '#dfe6f4', fin: '#6b7fb8', accent: '#c4d2f0' },
    pattern: 'none', extras: ['glow'],
    pesca: { zona: 0.2, vel: 1.9, errat: 0.68 },
  },
  {
    id: 'reibolota', nome: 'Rei Bolota', raridade: 'lendario',
    desc: 'O lendário soberano da Lagoa Poucas Bolas. Poucos viram. Menos ainda pescaram.',
    depth: [0.2, 0.9], speed: [90, 130], size: [60, 120], len: 80, h: 0.85,
    cores: { body: '#d9ac3e', belly: '#f3e4b2', fin: '#c98a26', accent: '#9c7414' },
    pattern: 'none', extras: ['puffer', 'aura', 'shine'],
    pesca: { zona: 0.18, vel: 2.1, errat: 0.75 },
  },
  // ---------- RIO ----------
  { id: 'piau', cenario: 'rio', nome: 'Piau', raridade: 'comum', desc: 'Três pintas no corpo e nenhuma paciência.',
    depth: [0.1, 0.5], speed: [110, 150], size: [15, 35], len: 56, h: 0.36,
    cores: { body: '#a3a58c', belly: '#ece6cf', fin: '#b98a3e', accent: '#2f3026' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.27, vel: 1.2, errat: 0.42 } },
  { id: 'curimbata', cenario: 'rio', nome: 'Curimbatá', raridade: 'comum', desc: 'Sobe o rio todo ano só para provar que consegue.',
    depth: [0.5, 1.0], speed: [90, 130], size: [25, 50], len: 66, h: 0.42,
    cores: { body: '#8d9698', belly: '#dfe0d6', fin: '#6f6a58', accent: '#4a5254' }, pattern: 'scales', extras: [],
    pesca: { zona: 0.26, vel: 1.2, errat: 0.4 } },
  { id: 'matrinxa', cenario: 'rio', nome: 'Matrinxã', raridade: 'comum', desc: 'Prateada e ligeira. Fruta caiu na água, ela já comeu.',
    depth: [0.0, 0.45], speed: [130, 175], size: [25, 55], len: 62, h: 0.4,
    cores: { body: '#b4b3a0', belly: '#f1ecda', fin: '#b5552f', accent: '#5d5a48' }, pattern: 'none', extras: [],
    pesca: { zona: 0.26, vel: 1.35, errat: 0.46 } },
  { id: 'cascudo', cenario: 'rio', nome: 'Cascudo', raridade: 'comum', desc: 'Um tanque de guerra que vive lambendo pedra.',
    depth: [0.8, 1.0], speed: [45, 75], size: [15, 40], len: 58, h: 0.34,
    cores: { body: '#544a3a', belly: '#8f8263', fin: '#413828', accent: '#1f1a12' }, pattern: 'spots', extras: ['whiskers'],
    pesca: { zona: 0.28, vel: 1.0, errat: 0.36 } },
  { id: 'piraputanga', cenario: 'rio', nome: 'Piraputanga', raridade: 'incomum', desc: 'Cauda vermelha que aparece antes do peixe.',
    depth: [0.05, 0.5], speed: [130, 180], size: [25, 50], len: 64, h: 0.42,
    cores: { body: '#a79a72', belly: '#f0e3bd', fin: '#c8432b', accent: '#5b4a2a' }, pattern: 'scales', extras: [],
    pesca: { zona: 0.24, vel: 1.55, errat: 0.52 } },
  { id: 'barbado', cenario: 'rio', nome: 'Barbado', raridade: 'incomum', desc: 'O bigode é maior que a sua barba. Sem ofensa.',
    depth: [0.6, 1.0], speed: [85, 125], size: [40, 90], len: 92, h: 0.27,
    cores: { body: '#7f8a90', belly: '#e2e3df', fin: '#5c666c', accent: '#363d42' }, pattern: 'none', extras: ['whiskers'],
    pesca: { zona: 0.24, vel: 1.45, errat: 0.5 } },
  { id: 'truta', cenario: 'rio', nome: 'Truta-arco-íris', raridade: 'incomum', desc: 'Gosta de água gelada e de escapar no último segundo.',
    depth: [0.1, 0.6], speed: [140, 185], size: [25, 60], len: 68, h: 0.32,
    cores: { body: '#7d9078', belly: '#eadfd3', fin: '#b56a5c', accent: '#2b332b' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.23, vel: 1.6, errat: 0.56 } },
  { id: 'dourado', cenario: 'rio', nome: 'Dourado', raridade: 'raro', desc: 'O rei do rio. Fisgou, ele pula, e o coração também.',
    depth: [0.05, 0.6], speed: [140, 190], size: [50, 100], len: 96, h: 0.36,
    cores: { body: '#d29a2c', belly: '#f3dc96', fin: '#c25a22', accent: '#7a4e12' }, pattern: 'scales', extras: ['teeth'],
    pesca: { zona: 0.2, vel: 1.95, errat: 0.62 } },
  { id: 'cachara', cenario: 'rio', nome: 'Cachara', raridade: 'raro', desc: 'Listras de tigre e hábitos de coruja.',
    depth: [0.6, 1.0], speed: [75, 110], size: [60, 120], len: 112, h: 0.25,
    cores: { body: '#8b8f86', belly: '#ecebe2', fin: '#5f625b', accent: '#15181a' }, pattern: 'stripes', extras: ['whiskers'],
    pesca: { zona: 0.21, vel: 1.8, errat: 0.58 } },
  { id: 'aruana', cenario: 'rio', nome: 'Aruanã', raridade: 'raro', desc: 'Salta mais de um metro para pegar o almoço no galho.',
    depth: [0.0, 0.3], speed: [100, 140], size: [50, 100], len: 104, h: 0.24,
    cores: { body: '#a9b0ac', belly: '#efe9d4', fin: '#5f7f7a', accent: '#6c7a77' }, pattern: 'scales', extras: ['whiskers'],
    pesca: { zona: 0.2, vel: 1.9, errat: 0.64 } },
  { id: 'jau', cenario: 'rio', nome: 'Jaú', raridade: 'raro', desc: 'Mora no poço mais fundo e cobra aluguel.',
    depth: [0.8, 1.0], speed: [55, 85], size: [70, 150], len: 122, h: 0.36,
    cores: { body: '#5a5238', belly: '#b6a776', fin: '#40391f', accent: '#231f10' }, pattern: 'spots', extras: ['whiskers'],
    pesca: { zona: 0.21, vel: 1.75, errat: 0.55 } },
  { id: 'piraiba', cenario: 'rio', nome: 'Piraíba', raridade: 'epico', desc: 'O maior bagre do rio. A linha reclama antes de você.',
    depth: [0.6, 1.0], speed: [60, 90], size: [130, 280], len: 168, h: 0.26,
    cores: { body: '#59666e', belly: '#dcdfdc', fin: '#3f4a51', accent: '#2a3238' }, pattern: 'none', extras: ['whiskers'],
    pesca: { zona: 0.185, vel: 2.05, errat: 0.67 } },
  { id: 'poraque', cenario: 'rio', nome: 'Poraquê', raridade: 'epico', desc: 'Peixe-elétrico. Segure firme, mas talvez nem tanto.',
    depth: [0.4, 0.95], speed: [60, 95], size: [100, 220], len: 150, h: 0.2, forma: 'enguia',
    cores: { body: '#4a4c3a', belly: '#c9803a', fin: '#33352a', accent: '#9fe6ff' }, pattern: 'none', extras: ['glow'],
    pesca: { zona: 0.19, vel: 2.05, errat: 0.72 } },
  { id: 'boiuna', cenario: 'rio', nome: 'Boiúna', raridade: 'lendario', desc: 'A cobra-grande das lendas. Os olhos brilham antes de a água se mexer.',
    depth: [0.3, 0.95], speed: [90, 130], size: [300, 900], len: 190, h: 0.2, forma: 'enguia',
    cores: { body: '#2f4a3a', belly: '#c9b25a', fin: '#1d3026', accent: '#f0c24a', eye: '#ffcf4a' }, pattern: 'spots', extras: ['aura', 'shine'],
    pesca: { zona: 0.175, vel: 2.15, errat: 0.77 } },

  // ---------- MAR ----------
  { id: 'sardinha', cenario: 'mar', nome: 'Sardinha', raridade: 'comum', desc: 'Nunca está sozinha. Hoje, está.',
    depth: [0.0, 0.45], speed: [140, 190], size: [10, 25], len: 42, h: 0.28,
    cores: { body: '#6f8ea3', belly: '#eef1f0', fin: '#7c8c96', accent: '#27415a' }, pattern: 'none', extras: [],
    pesca: { zona: 0.27, vel: 1.3, errat: 0.46 } },
  { id: 'tainha', cenario: 'mar', nome: 'Tainha', raridade: 'comum', desc: 'Boa na brasa. Ela sabe disso e corre.',
    depth: [0.0, 0.5], speed: [110, 150], size: [30, 60], len: 64, h: 0.32,
    cores: { body: '#7e8f98', belly: '#e9ebe6', fin: '#66757d', accent: '#46555e' }, pattern: 'scales', extras: [],
    pesca: { zona: 0.26, vel: 1.3, errat: 0.43 } },
  { id: 'pargo', cenario: 'mar', nome: 'Pargo', raridade: 'comum', desc: 'Vermelho de vergonha por cair na sua isca.',
    depth: [0.5, 0.95], speed: [75, 110], size: [25, 60], len: 62, h: 0.48,
    cores: { body: '#c4564a', belly: '#f1cfc0', fin: '#a83a34', accent: '#7d2823' }, pattern: 'scales', extras: [],
    pesca: { zona: 0.26, vel: 1.25, errat: 0.42 } },
  { id: 'palhaco', cenario: 'mar', nome: 'Peixe-palhaço', raridade: 'comum', desc: 'Mora de graça na anêmona e ainda reclama do barulho.',
    depth: [0.6, 1.0], speed: [70, 100], size: [6, 14], len: 40, h: 0.52,
    cores: { body: '#dd7326', belly: '#f2a35a', fin: '#c25a18', accent: '#f5f1e8' }, pattern: 'bands', extras: [],
    pesca: { zona: 0.27, vel: 1.25, errat: 0.45 } },
  { id: 'robalo', cenario: 'mar', nome: 'Robalo', raridade: 'incomum', desc: 'Uma linha preta de ponta a ponta e muita malandragem.',
    depth: [0.2, 0.7], speed: [110, 155], size: [40, 100], len: 86, h: 0.32,
    cores: { body: '#93a09a', belly: '#f0eee2', fin: '#b59a4a', accent: '#2c3432' }, pattern: 'none', extras: [],
    pesca: { zona: 0.23, vel: 1.6, errat: 0.53 } },
  { id: 'garoupa', cenario: 'mar', nome: 'Garoupa', raridade: 'incomum', desc: 'Está na nota de cem, então exija respeito.',
    depth: [0.7, 1.0], speed: [50, 80], size: [40, 110], len: 88, h: 0.48,
    cores: { body: '#6b4a38', belly: '#b98d62', fin: '#503426', accent: '#2e1c14' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.235, vel: 1.45, errat: 0.48 } },
  { id: 'lula', cenario: 'mar', nome: 'Lula', raridade: 'incomum', desc: 'Nada de costas, solta tinta e some da conversa.',
    depth: [0.2, 0.8], speed: [100, 150], size: [20, 60], len: 72, h: 0.34, forma: 'lula',
    cores: { body: '#b98a86', belly: '#ecd8cf', fin: '#a06c6e', accent: '#7a3c44' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.235, vel: 1.55, errat: 0.6 } },
  { id: 'douradomar', cenario: 'mar', nome: 'Dourado-do-mar', raridade: 'raro', desc: 'Muda de cor quando está bravo. Vai mudar.',
    depth: [0.0, 0.45], speed: [150, 200], size: [60, 150], len: 112, h: 0.32,
    cores: { body: '#3f9a78', belly: '#e8cf52', fin: '#2d6f9c', accent: '#1f5a78' }, pattern: 'spots', extras: ['vela'], caixa: [1.1, 2.2],
    pesca: { zona: 0.2, vel: 2.0, errat: 0.63 } },
  { id: 'barracuda', cenario: 'mar', nome: 'Barracuda', raridade: 'raro', desc: 'Um torpedo com dentes. Não coloque a mão.',
    depth: [0.1, 0.6], speed: [160, 215], size: [60, 160], len: 124, h: 0.18,
    cores: { body: '#7d8f98', belly: '#eef0ec', fin: '#4f5f68', accent: '#2d3b44' }, pattern: 'stripes', extras: ['teeth'],
    pesca: { zona: 0.2, vel: 2.05, errat: 0.62 } },
  { id: 'moreia', cenario: 'mar', nome: 'Moreia', raridade: 'raro', desc: 'Sai da toca com cara de quem não foi convidada.',
    depth: [0.75, 1.0], speed: [60, 95], size: [60, 150], len: 126, h: 0.22, forma: 'enguia',
    cores: { body: '#8a7a35', belly: '#c9b565', fin: '#6a5c24', accent: '#3a3112' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.205, vel: 1.85, errat: 0.66 } },
  { id: 'raia', cenario: 'mar', nome: 'Raia-pintada', raridade: 'raro', desc: 'Voa embaixo d\'água e finge que é normal.',
    depth: [0.5, 1.0], speed: [70, 105], size: [60, 180], len: 92, h: 0.8, forma: 'raia', caixa: [1.6, 1.2],
    cores: { body: '#3f5468', belly: '#dfe5e6', fin: '#2f4152', accent: '#e6edf0' }, pattern: 'spots', extras: [],
    pesca: { zona: 0.21, vel: 1.75, errat: 0.56 } },
  { id: 'marlim', cenario: 'mar', nome: 'Marlim-azul', raridade: 'epico', desc: 'Tem uma espada na cara e sabe usar.',
    depth: [0.05, 0.55], speed: [130, 180], size: [180, 400], len: 160, h: 0.26, caixa: [1.5, 2.6],
    cores: { body: '#2a5690', belly: '#dfe6ea', fin: '#1d3c68', accent: '#7fb0dc' }, pattern: 'stripes', extras: ['bico', 'vela'],
    pesca: { zona: 0.18, vel: 2.15, errat: 0.68 } },
  { id: 'tubarao', cenario: 'mar', nome: 'Tubarão-azul', raridade: 'epico', desc: 'A isca era para outro peixe, mas ele não perguntou.',
    depth: [0.2, 0.8], speed: [90, 130], size: [180, 380], len: 176, h: 0.26, forma: 'tubarao', caixa: [1.2, 2.3],
    cores: { body: '#456a8c', belly: '#e4e9ea', fin: '#365672', accent: '#22394e' }, pattern: 'none', extras: ['teeth'],
    pesca: { zona: 0.18, vel: 2.1, errat: 0.7 } },
  { id: 'kraken', cenario: 'mar', nome: 'Filhote de Kraken', raridade: 'lendario', desc: 'É só um filhote. A mãe deve estar por perto.',
    depth: [0.3, 1.0], speed: [80, 120], size: [400, 1200], len: 170, h: 0.4, forma: 'lula', caixa: [1.2, 1.5],
    cores: { body: '#7a2f3c', belly: '#d08a72', fin: '#571f2c', accent: '#f0b25a', eye: '#ffd04a' }, pattern: 'spots', extras: ['aura', 'shine'],
    pesca: { zona: 0.17, vel: 2.2, errat: 0.79 } },
];

// valor de cada espécie = raridade x cenário
for (const f of FISH) {
  f.cenario = f.cenario || 'lagoa';
  const r = RARITIES[f.raridade], m = CENARIO_BY_ID[f.cenario].mult;
  f.pontos = Math.round(r.pontos * m.pontos);
  f.moedas = Math.round(r.moedas * m.moedas);
  f.xp = Math.round(XP_RARIDADE[f.raridade] * m.xp);
}
const fishOf = cenario => FISH.filter(f => f.cenario === cenario);

const TRASH = [  { id: 'bota',    nome: 'Bota velha',     depth: [0.3, 1.0], speed: [40, 70] },
  { id: 'lata',    nome: 'Lata amassada',  depth: [0.0, 0.8], speed: [50, 90] },
  { id: 'pneu',    nome: 'Pneu',           depth: [0.6, 1.0], speed: [35, 55] },
  { id: 'garrafa', nome: 'Garrafa',        depth: [0.0, 0.5], speed: [55, 95] },
  { id: 'sacola',  nome: 'Sacola plástica', depth: [0.1, 0.9], speed: [30, 60] },
];

const FISH_BY_ID = Object.fromEntries(FISH.map(f => [f.id, f]));
