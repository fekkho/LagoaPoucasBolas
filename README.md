<div align="center">

<img src="imagens/arte-retangular.png" width="800" alt="Lagoa Poucas Bolas: um peixe predador no anzol de um pescador ao pôr do sol">

# Lagoa Poucas Bolas

**Pesque, colecione e monte seu personagem.**

Um jogo de pesca para o navegador, no computador e no celular.

### [▶ Jogar agora](https://fekkho.github.io/LagoaPoucasBolas/)

<img src="imagens/print-partida.png" width="800" alt="Uma carpa rara fisgada, com a barra de pesca na tela">

</div>

## O jogo

Você tem **2 minutos** e **3 iscas**. Leve o anzol até os peixes, desvie do lixo e vença a briga na barra. Peixes seguidos aumentam o combo, peixes raros dão segundos extras, e tudo o que você pesca vira moeda.

- **6 cenários:** lagoa, rio, mar aberto, fontes termais, lago congelado e fossa abissal
- **84 espécies** em 5 raridades, cada uma com seu jeito de brigar
- **Níveis:** todo peixe dá XP, e cada nível novo paga um prêmio em moedas
- **Álbum** com a quantidade e o maior exemplar de cada peixe
- **Pescador ou pescadora:** troque quando quiser, e tudo o que você comprou vale para os dois
- **Loja** com 5 varas e 97 opções de visual: chapéus, roupas, barbas, cabelos, acessórios e companheiros de pesca
- **Códigos de resgate** que liberam itens exclusivos
- **Rankings** da semana, geral e pessoal, com pódio e o top da semana no menu
- **Opções gráficas:** automático, leve (esquenta menos e poupa bateria) ou máximo
- **Login com Discord**, com o progresso salvo na conta

## Como jogar

| Ação | Computador | Celular |
|---|---|---|
| Mover o anzol | Mova o mouse | Arraste o dedo em qualquer lugar |
| Subir a zona verde | Segure o clique ou o espaço | Toque e segure |
| Pausar | Esc, P ou botão de pausa | Botão de pausa |

1. Encoste o anzol em um peixe para fisgar.
2. Mantenha o peixe **dentro da zona verde** até encher a barra.
3. **Fuja do lixo:** cada encostada custa uma isca. Sem iscas, a partida acaba.
4. A cada 5 peixes seguidos, você recupera uma isca.
5. Quase não deixou o peixe sair da zona? É **perfeito**, e os pontos valem x1,5.

## Cenários

<img src="imagens/print-cenarios.png" width="800" alt="Os seis cenários do jogo">

| Cenário | Para liberar | Pontos | Moedas | XP |
|---|---|---:|---:|---:|
| Lagoa | – | x1 | x1 | x1 |
| Rio de corredeira | Nível 8 e todas as espécies da lagoa | x1,2 | x1,5 | x1,5 |
| Mar aberto | Nível 16 e todas as espécies do rio | x1,4 | x2 | x2 |
| Fontes termais | Nível 22 e todas as espécies do mar | x1,6 | x2,5 | x2,5 |
| Lago congelado | Nível 28 e todas as espécies das termas | x1,8 | x3 | x3 |
| Fossa abissal | Nível 34 e todas as espécies do gelo | x2 | x3,5 | x3,5 |

## Raridades

| Raridade | Pontos | Moedas | XP | Tempo extra |
|---|---:|---:|---:|---:|
| Comum | 10 | 3 | 5 | – |
| Incomum | 25 | 8 | 10 | – |
| Raro | 60 | 20 | 25 | +3 s |
| Épico | 150 | 50 | 60 | +5 s |
| Lendário | 500 | 200 | 200 | +8 s |

Valores base, na lagoa. Peixes maiores rendem até 50% a mais em pontos e moedas.

## Varas

| Vara | Preço | Zona verde | Puxada | Extra |
|---|---:|---:|---:|---|
| Bambu | grátis | – | – | – |
| Fibra | 800 | +10% | – | – |
| Carbono | 2.500 | +15% | +12% | – |
| Rio bravo | 7.000 | +20% | +20% | Segura melhor o peixe e atrai mais raros |
| Vara do Rei | 18.000 | +28% | +28% | O melhor dos dois |

## Telas

<div align="center">

<img src="imagens/print-menu.png" width="49%" alt="Menu inicial"> <img src="imagens/print-loja.png" width="49%" alt="Loja de varas e roupas">

<img src="imagens/print-ranking.png" width="98%" alt="Ranking da semana com pódio">

<img src="imagens/print-album.png" width="66%" alt="Álbum de peixes"> <img src="imagens/print-celular.png" width="18.5%" alt="Partida no celular em pé">

</div>

<details>
<summary><b>Para desenvolvedores</b></summary>

### Tecnologia

HTML, CSS e JavaScript puros, com os peixes e o cenário desenhados por código em canvas. Não tem instalação nem etapa de build. Contas, loja e rankings usam o [Supabase](https://supabase.com).

### Rodar no computador (Windows)

```powershell
powershell -ExecutionPolicy Bypass -File servidor.ps1
```

Depois abra <http://localhost:5510>. O login só funciona se esse endereço estiver liberado no Supabase, em **Authentication > URL Configuration**.

### Usar seu próprio Supabase

1. Rode o [`supabase/lagoa.sql`](supabase/lagoa.sql) no SQL Editor.
2. Ative o Discord em **Authentication > Providers**.
3. Coloque a URL e a chave **pública** do projeto em [`js/config.js`](js/config.js). A chave secreta nunca deve ir para o site.

### Arquivos

| Arquivo | O que tem |
|---|---|
| `js/data.js` | Cenários, níveis, peixes, raridades e lixos |
| `js/items.js` | Varas e roupas da loja |
| `js/game.js` | Partida, pontuação e controles |
| `js/catch.js` | Barra de pesca |
| `js/graficos.js` | Opções gráficas |
| `js/art.js`, `js/mundos.js`, `js/mundos-novos.js` | Desenho dos cenários e dos peixes |
| `js/angler.js`, `js/extras.js`, `js/feminino.js` | Desenho do pescador e da pescadora, das roupas e dos companheiros |
| `js/ui.js` | Menu, cenários, loja, álbum, ranking, resultado e painel |
| `js/save.js`, `js/cloud.js` | Progresso, login e comunicação com o banco |
| `supabase/lagoa.sql` | Tabelas e regras do banco |

Pontos, moedas e preços são conferidos no banco. Se mudar esses valores no jogo, mude também no `lagoa.sql` e rode de novo.

</details>

<div align="center">
<br>
Feito por <a href="https://github.com/fekkho">fekkho</a>
</div>
