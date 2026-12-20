// Lagoa Poucas Bolas — itens da loja.
// Para adicionar um item basta incluir um objeto em ITEMS. preco 0 = já vem com o jogador.
// exclusivo = não está à venda: só sai com código de resgate (os códigos ficam no banco).
// cabelo = o cabelo aparece junto com o chapéu. Os desenhos de cada tipo estão em angler.js e extras.js.
// Varas:  zona   = multiplica a zona verde        puxada = multiplica a velocidade do progresso
//         fuga   = multiplica a perda de progresso (menor = melhor)
//         sorte  = multiplica a chance de raros, épicos e lendários

const SLOTS = [
  { id: 'vara',   nome: 'Varas' },
  { id: 'chapeu', nome: 'Chapéus' },
  { id: 'casaco', nome: 'Casacos' },
  { id: 'calca',  nome: 'Calças' },
  { id: 'barba',  nome: 'Barba' },
  { id: 'rosto',  nome: 'Rosto' },
  { id: 'pet',    nome: 'Companheiro' },
  { id: 'pele',   nome: 'Pele' },
];

const ITEMS = [
  // personagem (grátis, trocado pelos botões da loja; os desenhos da pescadora estão em feminino.js)
  { id: 'corpo_m', slot: 'corpo', nome: 'Pescador',  preco: 0 },
  { id: 'corpo_f', slot: 'corpo', nome: 'Pescadora', preco: 0 },

  // varas
  { id: 'vara_bambu', slot: 'vara', nome: 'Vara de bambu', preco: 0, desc: 'Simples e honesta. Foi do seu avô.',
    zona: 1, puxada: 1, fuga: 1, sorte: 1, cor: '#8a6f42', cabo: '#4a3826' },
  { id: 'vara_fibra', slot: 'vara', nome: 'Vara de fibra', preco: 800, desc: 'Leve e flexível. Perdoa pequenos erros.',
    zona: 1.1, puxada: 1, fuga: 1, sorte: 1, cor: '#5f7f8c', cabo: '#2a2420' },
  { id: 'vara_carbono', slot: 'vara', nome: 'Vara de carbono', preco: 2500, desc: 'Responde rápido e cansa o peixe antes.',
    zona: 1.15, puxada: 1.12, fuga: 1, sorte: 1, cor: '#2c3034', cabo: '#8f3a2c' },
  { id: 'vara_rio', slot: 'vara', nome: 'Vara de rio bravo', preco: 7000, desc: 'Feita para peixe grande em água funda.',
    zona: 1.2, puxada: 1.2, fuga: 0.85, sorte: 1.1, cor: '#8f3a2c', cabo: '#1f2a33' },
  { id: 'vara_rei', slot: 'vara', nome: 'Vara do Rei', preco: 18000, desc: 'Dizem que o Rei Bolota a reconhece de longe.',
    zona: 1.28, puxada: 1.28, fuga: 0.75, sorte: 1.3, cor: '#d9ac3e', cabo: '#5a3d1a', brilho: true },

  // chapéus
  { id: 'chapeu_bone',    slot: 'chapeu', nome: 'Boné verde',         preco: 0,    tipo: 'bone',    cor: '#3a3f33', cor2: '#2d3128' },
  { id: 'chapeu_nenhum',  slot: 'chapeu', nome: 'Sem chapéu',         preco: 0,    tipo: 'nenhum' },
  { id: 'chapeu_boneaz',  slot: 'chapeu', nome: 'Boné azul',          preco: 80,   tipo: 'bone',    cor: '#2f4d6b', cor2: '#233a52' },
  { id: 'chapeu_gorro',   slot: 'chapeu', nome: 'Gorro de lã',        preco: 150,  tipo: 'gorro',   cor: '#8a3b32', cor2: '#6b2c26' },
  { id: 'chapeu_balde',   slot: 'chapeu', nome: 'Chapéu de pescador', preco: 260,  tipo: 'balde',   cor: '#8c8160', cor2: '#6d6448' },
  { id: 'chapeu_palha',   slot: 'chapeu', nome: 'Chapéu de palha',    preco: 420,  tipo: 'palha',   cor: '#c9a862', cor2: '#7a3328' },
  { id: 'chapeu_capitao', slot: 'chapeu', nome: 'Quepe de capitão',   preco: 1200, tipo: 'capitao', cor: '#e3e1d8', cor2: '#1e2b3d' },
  { id: 'chapeu_coroa',   slot: 'chapeu', nome: 'Coroa do Bolota',    preco: 5000, tipo: 'coroa',   cor: '#d9ac3e', cor2: '#9c7414' },
  { id: 'chapeu_bonepreto', slot: 'chapeu', nome: 'Boné preto',       preco: 100,  tipo: 'bone',    cor: '#25272a', cor2: '#8f2c34' },
  { id: 'chapeu_viseira', slot: 'chapeu', nome: 'Viseira',            preco: 120,  tipo: 'viseira', cor: '#e8e4d8', cor2: '#3f7f8c', cabelo: true },
  { id: 'chapeu_bandana', slot: 'chapeu', nome: 'Bandana vermelha',   preco: 180,  tipo: 'bandana', cor: '#9c2f2c', cor2: '#7a2220' },
  { id: 'chapeu_aviador', slot: 'chapeu', nome: 'Gorro de aviador',   preco: 650,  tipo: 'aviador', cor: '#5a3b26', cor2: '#c9a862' },
  { id: 'chapeu_cowboy',  slot: 'chapeu', nome: 'Chapéu de vaqueiro', preco: 850,  tipo: 'cowboy',  cor: '#7a5232', cor2: '#2e1d12' },
  { id: 'chapeu_fedora',  slot: 'chapeu', nome: 'Fedora',             preco: 950,  tipo: 'fedora',  cor: '#3a3d44', cor2: '#15161a' },
  { id: 'chapeu_mineiro', slot: 'chapeu', nome: 'Capacete com lanterna', preco: 1400, tipo: 'mineiro', cor: '#d6a52c', cor2: '#a87c1c' },
  { id: 'chapeu_cartola', slot: 'chapeu', nome: 'Cartola',            preco: 1800, tipo: 'cartola', cor: '#1d1e22', cor2: '#7d2430' },
  { id: 'chapeu_viking',  slot: 'chapeu', nome: 'Elmo viking',        preco: 2800, tipo: 'viking',  cor: '#8b949a', cor2: '#8a6a34' },
  { id: 'chapeu_pirata',  slot: 'chapeu', nome: 'Tricórnio pirata',   preco: 3500, tipo: 'pirata',  cor: '#221f22', cor2: '#d0a22f' },
  { id: 'chapeu_polvo',   slot: 'chapeu', nome: 'Polvo na cabeça',    preco: 4200, tipo: 'polvo',   cor: '#9a4658', cor2: '#c9788a' },
  { id: 'chapeu_tubarao', slot: 'chapeu', nome: 'Capuz de tubarão',   preco: 6500, tipo: 'tubarao', cor: '#56707f', cor2: '#3c525f' },
  { id: 'chapeu_samurai', slot: 'chapeu', nome: 'Kabuto samurai',     preco: 7500, tipo: 'samurai', cor: '#2b2f38', cor2: '#9c2f2c' },
  { id: 'chapeu_escafandro', slot: 'chapeu', nome: 'Escafandro',      preco: 9000, tipo: 'escafandro', cor: '#b07d3a', cor2: '#7a5222' },
  { id: 'chapeu_aureola', slot: 'chapeu', nome: 'Auréola',            preco: 12000, tipo: 'aureola', cor: '#ffe08a', cabelo: true },
  { id: 'chapeu_fogo',    slot: 'chapeu', nome: 'Coroa de fogo',      preco: 20000, tipo: 'fogo',   cor: '#f08a24', cor2: '#3a1d12', cabelo: true },
  { id: 'chapeu_betta',   slot: 'chapeu', nome: 'Chapéu Betta',       preco: 0, exclusivo: true, tipo: 'betta', cor: '#2a5cb0', cor2: '#a8283c',
    desc: 'Um peixe betta para quem pescou na fase beta. Edição exclusiva.' },

  // casacos
  { id: 'casaco_oliva',   slot: 'casaco', nome: 'Jaqueta oliva',      preco: 0,    tipo: 'liso',   cor: '#5a6446', cor2: '#434b35' },
  { id: 'casaco_marinho', slot: 'casaco', nome: 'Jaqueta marinho',    preco: 120,  tipo: 'liso',   cor: '#34495e', cor2: '#263646' },
  { id: 'casaco_xadrez',  slot: 'casaco', nome: 'Camisa xadrez',      preco: 300,  tipo: 'xadrez', cor: '#8c3a32', cor2: '#662822' },
  { id: 'casaco_colete',  slot: 'casaco', nome: 'Colete de pesca',    preco: 450,  tipo: 'colete', cor: '#a08d62', cor2: '#7b6c4a', manga: '#d2cdbf', manga2: '#aba697' },
  { id: 'casaco_chuva',   slot: 'casaco', nome: 'Capa de chuva',      preco: 700,  tipo: 'capa',   cor: '#d0a22f', cor2: '#a37d20' },
  { id: 'casaco_couro',   slot: 'casaco', nome: 'Jaqueta de couro',   preco: 1500, tipo: 'liso',   cor: '#4a3024', cor2: '#33211a' },
  { id: 'casaco_moletom', slot: 'casaco', nome: 'Moletom com capuz',  preco: 160,  tipo: 'capa',   cor: '#6a6e73', cor2: '#505459' },
  { id: 'casaco_listras', slot: 'casaco', nome: 'Camisa de marinheiro', preco: 200, tipo: 'listras', cor: '#e6e3d8', cor2: '#bdb9ac', cor3: '#2a3f5c' },
  { id: 'casaco_florida', slot: 'casaco', nome: 'Camisa florida',     preco: 380,  tipo: 'flores', cor: '#2b6f73', cor2: '#1f5357', cor3: '#f0b45a' },
  { id: 'casaco_salva',   slot: 'casaco', nome: 'Colete salva-vidas', preco: 600,  tipo: 'salva',  cor: '#cf5a24', cor2: '#e8e4d4', manga: '#34495e', manga2: '#263646' },
  { id: 'casaco_puffer',  slot: 'casaco', nome: 'Jaqueta acolchoada', preco: 900,  tipo: 'puffer', cor: '#7a2f3c', cor2: '#5a222c' },
  { id: 'casaco_terno',   slot: 'casaco', nome: 'Terno alinhado',     preco: 2200, tipo: 'terno',  cor: '#2a2d36', cor2: '#1d1f26', cor3: '#8f2c34' },
  { id: 'casaco_capitao', slot: 'casaco', nome: 'Casaco de capitão',  preco: 3200, tipo: 'capitao', cor: '#1f2f4a', cor2: '#152136', cor3: '#d9ac3e' },
  { id: 'casaco_quimono', slot: 'casaco', nome: 'Quimono das ondas',  preco: 4000, tipo: 'quimono', cor: '#2c4c74', cor2: '#1d3452', cor3: '#e8e4d8' },
  { id: 'casaco_armadura', slot: 'casaco', nome: 'Armadura de aço',   preco: 8500, tipo: 'armadura', cor: '#8b949a', cor2: '#5c656b' },
  { id: 'casaco_neon',    slot: 'casaco', nome: 'Jaqueta neon',       preco: 11000, tipo: 'neon',  cor: '#17191f', cor2: '#101217', cor3: '#48e0e6' },
  { id: 'casaco_manto',   slot: 'casaco', nome: 'Manto real',         preco: 22000, tipo: 'manto', cor: '#7d1f2c', cor2: '#5a1520', cor3: '#f0ece0' },

  // calças
  { id: 'calca_jeans',    slot: 'calca', nome: 'Jeans escuro',        preco: 0,   cor: '#2f3a48', cor2: '#252e39', bota: '#33251a' },
  { id: 'calca_caqui',    slot: 'calca', nome: 'Calça cáqui',         preco: 100, cor: '#8a7a58', cor2: '#6c5f44', bota: '#33251a' },
  { id: 'calca_camufla',  slot: 'calca', nome: 'Calça verde-mata',    preco: 220, cor: '#47563a', cor2: '#36422c', bota: '#26221c' },
  { id: 'calca_galocha',  slot: 'calca', nome: 'Preta com galochas',  preco: 480, cor: '#26282b', cor2: '#1c1e20', bota: '#b8862a' },
  { id: 'calca_moletom',  slot: 'calca', nome: 'Moletom preto',       preco: 120, cor: '#2b2c30', cor2: '#1f2023', bota: '#d8d5cb' },
  { id: 'calca_bermuda',  slot: 'calca', nome: 'Bermuda',             preco: 140, tipo: 'bermuda', cor: '#b7a67c', cor2: '#94865f', bota: '#5a4330' },
  { id: 'calca_couro',    slot: 'calca', nome: 'Calça de couro',      preco: 320, cor: '#4a2f20', cor2: '#352116', bota: '#1d1a18' },
  { id: 'calca_xadrez',   slot: 'calca', nome: 'Calça xadrez',        preco: 360, tipo: 'tracos', cor: '#6b3a34', cor2: '#4c2824', cor3: '#c9a862', bota: '#2a211a' },
  { id: 'calca_social',   slot: 'calca', nome: 'Calça social',        preco: 800, cor: '#2a2d36', cor2: '#1d1f26', bota: '#120f0e' },
  { id: 'calca_macacao',  slot: 'calca', nome: 'Macacão impermeável', preco: 1300, tipo: 'macacao', cor: '#4c6040', cor2: '#384830', bota: '#2a3524' },
  { id: 'calca_pirata',   slot: 'calca', nome: 'Calça listrada pirata', preco: 1600, tipo: 'tracos', cor: '#d8d2c2', cor2: '#a9a494', cor3: '#8f2c34', bota: '#1f1813' },
  { id: 'calca_armadura', slot: 'calca', nome: 'Grevas de aço',       preco: 6500, tipo: 'armadura', cor: '#7f888e', cor2: '#565f65', bota: '#4a5257' },
  { id: 'calca_neon',     slot: 'calca', nome: 'Calça neon',          preco: 9000, tipo: 'neon', cor: '#17191f', cor2: '#101217', cor3: '#e648b4', bota: '#23262e' },

  // barba (também define a cor do cabelo)
  { id: 'barba_curta',    slot: 'barba', nome: 'Barba castanha',      preco: 0,   tipo: 'curta',   cor: '#3b2a20' },
  { id: 'barba_nenhuma',  slot: 'barba', nome: 'Sem barba',           preco: 0,   tipo: 'nenhuma', cor: '#3b2a20' },
  { id: 'barba_bigode',   slot: 'barba', nome: 'Bigode',              preco: 90,  tipo: 'bigode',  cor: '#2a1e17' },
  { id: 'barba_ruiva',    slot: 'barba', nome: 'Barba ruiva',         preco: 140, tipo: 'curta',   cor: '#8f4a22' },
  { id: 'barba_grisalha', slot: 'barba', nome: 'Barba grisalha',      preco: 200, tipo: 'curta',   cor: '#8d8f8e' },
  { id: 'barba_velho',    slot: 'barba', nome: 'Barba de velho do rio', preco: 650, tipo: 'longa', cor: '#d8d6cd' },
  { id: 'barba_preta',    slot: 'barba', nome: 'Barba preta',         preco: 120, tipo: 'curta',   cor: '#17130f' },
  { id: 'barba_loira',    slot: 'barba', nome: 'Barba loira',         preco: 140, tipo: 'curta',   cor: '#c59a52' },
  { id: 'barba_cavanhaque', slot: 'barba', nome: 'Cavanhaque',        preco: 160, tipo: 'cavanhaque', cor: '#2a1e17' },
  { id: 'barba_rosa',     slot: 'barba', nome: 'Barba rosa',          preco: 900, tipo: 'curta',   cor: '#c2607e' },
  { id: 'barba_tranca',   slot: 'barba', nome: 'Trança viking',       preco: 1800, tipo: 'tranca', cor: '#a8642c' },
  { id: 'barba_azul',     slot: 'barba', nome: 'Barba Azul',          preco: 2600, tipo: 'longa',  cor: '#35598c' },
  { id: 'barba_polvo',    slot: 'barba', nome: 'Barba de tentáculos', preco: 8000, tipo: 'tentaculos', cor: '#4f7a68' },
  { id: 'barba_brasa',    slot: 'barba', nome: 'Barba em brasa',      preco: 14000, tipo: 'brasa', cor: '#e0641c' },

  // rosto
  { id: 'rosto_nenhum',   slot: 'rosto', nome: 'Rosto livre',         preco: 0,    tipo: 'nenhum' },
  { id: 'rosto_redondo',  slot: 'rosto', nome: 'Óculos redondos',     preco: 150,  tipo: 'redondo', cor: '#2a2420' },
  { id: 'rosto_escuro',   slot: 'rosto', nome: 'Óculos escuros',      preco: 350,  tipo: 'escuro',  cor: '#121316' },
  { id: 'rosto_aviador',  slot: 'rosto', nome: 'Óculos aviador',      preco: 700,  tipo: 'aviador', cor: '#d0a94a' },
  { id: 'rosto_tapaolho', slot: 'rosto', nome: 'Tapa-olho',           preco: 900,  tipo: 'tapaolho', cor: '#141214' },
  { id: 'rosto_cachimbo', slot: 'rosto', nome: 'Cachimbo',            preco: 1100, tipo: 'cachimbo', cor: '#4a2a1a' },
  { id: 'rosto_mergulho', slot: 'rosto', nome: 'Máscara de mergulho', preco: 1500, tipo: 'mergulho', cor: '#d0622a' },
  { id: 'rosto_monoculo', slot: 'rosto', nome: 'Monóculo',            preco: 2400, tipo: 'monoculo', cor: '#e0b84e' },
  { id: 'rosto_oni',      slot: 'rosto', nome: 'Máscara oni',         preco: 7000, tipo: 'oni',     cor: '#a02a2a' },
  { id: 'rosto_laser',    slot: 'rosto', nome: 'Olhar laser',         preco: 16000, tipo: 'laser',  cor: '#ff3b30' },

  // companheiros (ficam sentados ao lado do pescador)
  { id: 'pet_nenhum',     slot: 'pet', nome: 'Pescar sozinho',        preco: 0,    tipo: 'nenhum' },
  { id: 'pet_caranguejo', slot: 'pet', nome: 'Caranguejo',            preco: 600,  tipo: 'caranguejo' },
  { id: 'pet_pato',       slot: 'pet', nome: 'Pato',                  preco: 800,  tipo: 'pato' },
  { id: 'pet_gato',       slot: 'pet', nome: 'Gato preto',            preco: 1200, tipo: 'gato' },
  { id: 'pet_caramelo',   slot: 'pet', nome: 'Vira-lata caramelo',    preco: 1500, tipo: 'caramelo' },
  { id: 'pet_garca',      slot: 'pet', nome: 'Garça',                 preco: 2600, tipo: 'garca' },
  { id: 'pet_pinguim',    slot: 'pet', nome: 'Pinguim',               preco: 4000, tipo: 'pinguim' },
  { id: 'pet_capivara',   slot: 'pet', nome: 'Capivara',              preco: 5000, tipo: 'capivara' },
  { id: 'pet_lontra',     slot: 'pet', nome: 'Lontra',                preco: 7500, tipo: 'lontra' },
  { id: 'pet_dragao',     slot: 'pet', nome: 'Dragãozinho',           preco: 30000, tipo: 'dragao' },

  // pele (tons naturais sempre grátis)
  { id: 'pele_1', slot: 'pele', nome: 'Tom 1', preco: 0, cor: '#e6bd9c', cor2: '#cf9f7c' },
  { id: 'pele_2', slot: 'pele', nome: 'Tom 2', preco: 0, cor: '#c28b66', cor2: '#ad7656' },
  { id: 'pele_3', slot: 'pele', nome: 'Tom 3', preco: 0, cor: '#a06c48', cor2: '#875939' },
  { id: 'pele_4', slot: 'pele', nome: 'Tom 4', preco: 0, cor: '#7a4e33', cor2: '#643e28' },
  { id: 'pele_5', slot: 'pele', nome: 'Tom 5', preco: 0, cor: '#553424', cor2: '#43281b' },
  { id: 'pele_zumbi', slot: 'pele', nome: 'Zumbi',  preco: 3000,  cor: '#8a9c72', cor2: '#6d7d58' },
  { id: 'pele_alien', slot: 'pele', nome: 'Alienígena', preco: 6000, cor: '#6fb08a', cor2: '#4f8c6b' },
  { id: 'pele_ouro',  slot: 'pele', nome: 'Estátua de ouro', preco: 25000, cor: '#e0b347', cor2: '#b0822a' },
];

const ITEM_BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));

const DEFAULT_LOOK = {
  corpo: 'corpo_m',
  vara: 'vara_bambu', chapeu: 'chapeu_bone', casaco: 'casaco_oliva',
  calca: 'calca_jeans', barba: 'barba_curta', pele: 'pele_2', rosto: 'rosto_nenhum', pet: 'pet_nenhum',
};
