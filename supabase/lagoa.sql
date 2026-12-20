-- =====================================================================
--  LAGOA POUCAS BOLAS · contas, moedas, loja e rankings
--  Rode no projeto Supabase da Lagoa (não no do site Pepino).
--  Como usar: Supabase > SQL Editor > New query > cole TUDO > Run.
--  Pode rodar de novo sem problema: não apaga o progresso de ninguém.
--  No fim aparece uma linha dizendo quem tem o painel de manutenção.
--
--  O navegador nunca grava direto nas tabelas. Ele só chama as funções
--  daqui, e o banco recalcula pontos, moedas e preços por conta própria.
--  Mudou peixe, raridade ou preço no jogo? Mude aqui também e rode de novo.
-- =====================================================================

-- ---------- regras do jogo (iguais às de js/data.js e js/items.js) ----------
create table if not exists public.lagoa_cenarios (
  id     text primary key,
  ordem  int not null,
  nivel  int not null,            -- nível pedido (além de pescar tudo do cenário anterior)
  pontos numeric not null,        -- multiplicadores sobre os valores da raridade
  moedas numeric not null,
  xp     numeric not null
);
insert into public.lagoa_cenarios (id, ordem, nivel, pontos, moedas, xp) values
  ('lagoa', 1, 1, 1, 1, 1), ('rio', 2, 8, 1.2, 1.5, 1.5), ('mar', 3, 16, 1.4, 2, 2),
  ('termas', 4, 22, 1.6, 2.5, 2.5), ('gelo', 5, 28, 1.8, 3, 3), ('abismo', 6, 34, 2, 3.5, 3.5)
on conflict (id) do update set ordem = excluded.ordem, nivel = excluded.nivel, pontos = excluded.pontos,
  moedas = excluded.moedas, xp = excluded.xp;

create table if not exists public.lagoa_especies (
  id       text primary key,
  raridade text not null,
  pontos   int not null,
  moedas   int not null,
  puxada   double precision not null,
  tempo    int not null,
  min_cm   double precision not null,
  max_cm   double precision not null
);
alter table public.lagoa_especies add column if not exists cenario text not null default 'lagoa';
alter table public.lagoa_especies add column if not exists xp int not null default 0;
insert into public.lagoa_especies (id, cenario, raridade, pontos, moedas, xp, puxada, tempo, min_cm, max_cm)
select e.id, e.cenario, e.raridade, round(r.pontos * c.pontos)::int, round(r.moedas * c.moedas)::int, round(r.xp * c.xp)::int,
  r.puxada, r.tempo, e.min_cm, e.max_cm
from (values
  ('lambari', 'lagoa', 'comum', 6, 14), ('tilapia', 'lagoa', 'comum', 15, 35), ('cara', 'lagoa', 'comum', 8, 18),
  ('mandi', 'lagoa', 'comum', 10, 25), ('baiacu', 'lagoa', 'incomum', 8, 20), ('traira', 'lagoa', 'incomum', 25, 50),
  ('piranha', 'lagoa', 'incomum', 15, 30), ('pacu', 'lagoa', 'incomum', 30, 60), ('carpa', 'lagoa', 'raro', 35, 70),
  ('tucunare', 'lagoa', 'raro', 30, 65), ('pintado', 'lagoa', 'raro', 50, 100), ('pirarucu', 'lagoa', 'epico', 120, 250),
  ('peixelua', 'lagoa', 'epico', 40, 90), ('reibolota', 'lagoa', 'lendario', 60, 120), ('piau', 'rio', 'comum', 15, 35),
  ('curimbata', 'rio', 'comum', 25, 50), ('matrinxa', 'rio', 'comum', 25, 55), ('cascudo', 'rio', 'comum', 15, 40),
  ('piraputanga', 'rio', 'incomum', 25, 50), ('barbado', 'rio', 'incomum', 40, 90), ('truta', 'rio', 'incomum', 25, 60),
  ('dourado', 'rio', 'raro', 50, 100), ('cachara', 'rio', 'raro', 60, 120), ('aruana', 'rio', 'raro', 50, 100),
  ('jau', 'rio', 'raro', 70, 150), ('piraiba', 'rio', 'epico', 130, 280), ('poraque', 'rio', 'epico', 100, 220),
  ('boiuna', 'rio', 'lendario', 300, 900), ('sardinha', 'mar', 'comum', 10, 25), ('tainha', 'mar', 'comum', 30, 60),
  ('pargo', 'mar', 'comum', 25, 60), ('palhaco', 'mar', 'comum', 6, 14), ('robalo', 'mar', 'incomum', 40, 100),
  ('garoupa', 'mar', 'incomum', 40, 110), ('lula', 'mar', 'incomum', 20, 60), ('douradomar', 'mar', 'raro', 60, 150),
  ('barracuda', 'mar', 'raro', 60, 160), ('moreia', 'mar', 'raro', 60, 150), ('raia', 'mar', 'raro', 60, 180),
  ('marlim', 'mar', 'epico', 180, 400), ('tubarao', 'mar', 'epico', 180, 380), ('kraken', 'mar', 'lendario', 400, 1200),
  ('guaru', 'termas', 'comum', 3, 8), ('acarabrasa', 'termas', 'comum', 10, 24), ('mucum', 'termas', 'comum', 30, 80),
  ('cascudocinza', 'termas', 'comum', 15, 45), ('peixedoutor', 'termas', 'incomum', 6, 14), ('baiacupimenta', 'termas', 'incomum', 12, 30),
  ('bagrefumaca', 'termas', 'incomum', 40, 100), ('carpamagma', 'termas', 'raro', 40, 90), ('peixeopala', 'termas', 'raro', 20, 45),
  ('raiabrasa', 'termas', 'raro', 50, 130), ('lucioenxofre', 'termas', 'raro', 50, 120), ('salamandra', 'termas', 'epico', 80, 180),
  ('obsidiana', 'termas', 'epico', 150, 320), ('fenix', 'termas', 'lendario', 90, 200), ('percagelo', 'gelo', 'comum', 12, 35),
  ('capelim', 'gelo', 'comum', 10, 22), ('coregono', 'gelo', 'comum', 25, 55), ('lota', 'gelo', 'comum', 30, 80),
  ('trutaartica', 'gelo', 'incomum', 30, 75), ('peixegelo', 'gelo', 'incomum', 25, 60), ('linguado', 'gelo', 'incomum', 30, 90),
  ('salmaorei', 'gelo', 'raro', 60, 140), ('lucionorte', 'gelo', 'raro', 60, 140), ('esturjao', 'gelo', 'raro', 100, 250),
  ('lulageada', 'gelo', 'raro', 40, 110), ('narval', 'gelo', 'epico', 250, 480), ('tubaraogroenlandia', 'gelo', 'epico', 250, 600),
  ('fenrir', 'gelo', 'lendario', 500, 1500), ('peixelanterna', 'abismo', 'comum', 5, 15), ('peixemachado', 'abismo', 'comum', 4, 12),
  ('granadeiro', 'abismo', 'comum', 40, 100), ('camaleaoabissal', 'abismo', 'comum', 15, 35), ('peixevibora', 'abismo', 'incomum', 15, 35),
  ('enguiapelicano', 'abismo', 'incomum', 40, 80), ('polvodumbo', 'abismo', 'incomum', 20, 60), ('tamboril', 'abismo', 'raro', 40, 100),
  ('dragaonegro', 'abismo', 'raro', 20, 50), ('quimera', 'abismo', 'raro', 60, 150), ('lulavampira', 'abismo', 'raro', 15, 40),
  ('tubaraoduende', 'abismo', 'epico', 250, 400), ('lulacolossal', 'abismo', 'epico', 600, 1300), ('guardiao', 'abismo', 'lendario', 800, 2000)
) as e (id, cenario, raridade, min_cm, max_cm)
join (values
  ('comum', 10, 3, 5, 0.50, 0), ('incomum', 25, 8, 10, 0.40, 0), ('raro', 60, 20, 25, 0.32, 3),
  ('epico', 150, 50, 60, 0.27, 5), ('lendario', 500, 200, 200, 0.24, 8)
) as r (raridade, pontos, moedas, xp, puxada, tempo) on r.raridade = e.raridade
join public.lagoa_cenarios c on c.id = e.cenario
on conflict (id) do update set cenario = excluded.cenario, raridade = excluded.raridade, pontos = excluded.pontos,
  moedas = excluded.moedas, xp = excluded.xp, puxada = excluded.puxada, tempo = excluded.tempo,
  min_cm = excluded.min_cm, max_cm = excluded.max_cm;

create table if not exists public.lagoa_itens (
  id     text primary key,
  slot   text not null,
  preco  int not null check (preco >= 0),
  puxada double precision not null default 1
);
alter table public.lagoa_itens add column if not exists exclusivo boolean not null default false; -- só sai com código
insert into public.lagoa_itens (id, slot, preco, puxada, exclusivo) values
  ('vara_bambu', 'vara', 0, 1, false), ('vara_fibra', 'vara', 800, 1, false), ('vara_carbono', 'vara', 2500, 1.12, false),
  ('vara_rio', 'vara', 7000, 1.2, false), ('vara_rei', 'vara', 18000, 1.28, false), ('chapeu_bone', 'chapeu', 0, 1, false),
  ('chapeu_nenhum', 'chapeu', 0, 1, false), ('chapeu_boneaz', 'chapeu', 80, 1, false), ('chapeu_gorro', 'chapeu', 150, 1, false),
  ('chapeu_balde', 'chapeu', 260, 1, false), ('chapeu_palha', 'chapeu', 420, 1, false), ('chapeu_capitao', 'chapeu', 1200, 1, false),
  ('chapeu_coroa', 'chapeu', 5000, 1, false), ('chapeu_bonepreto', 'chapeu', 100, 1, false), ('chapeu_viseira', 'chapeu', 120, 1, false),
  ('chapeu_bandana', 'chapeu', 180, 1, false), ('chapeu_aviador', 'chapeu', 650, 1, false), ('chapeu_cowboy', 'chapeu', 850, 1, false),
  ('chapeu_fedora', 'chapeu', 950, 1, false), ('chapeu_mineiro', 'chapeu', 1400, 1, false), ('chapeu_cartola', 'chapeu', 1800, 1, false),
  ('chapeu_viking', 'chapeu', 2800, 1, false), ('chapeu_pirata', 'chapeu', 3500, 1, false), ('chapeu_polvo', 'chapeu', 4200, 1, false),
  ('chapeu_tubarao', 'chapeu', 6500, 1, false), ('chapeu_samurai', 'chapeu', 7500, 1, false), ('chapeu_escafandro', 'chapeu', 9000, 1, false),
  ('chapeu_aureola', 'chapeu', 12000, 1, false), ('chapeu_fogo', 'chapeu', 20000, 1, false), ('chapeu_betta', 'chapeu', 0, 1, true),
  ('casaco_oliva', 'casaco', 0, 1, false), ('casaco_marinho', 'casaco', 120, 1, false), ('casaco_xadrez', 'casaco', 300, 1, false),
  ('casaco_colete', 'casaco', 450, 1, false), ('casaco_chuva', 'casaco', 700, 1, false), ('casaco_couro', 'casaco', 1500, 1, false),
  ('casaco_moletom', 'casaco', 160, 1, false), ('casaco_listras', 'casaco', 200, 1, false), ('casaco_florida', 'casaco', 380, 1, false),
  ('casaco_salva', 'casaco', 600, 1, false), ('casaco_puffer', 'casaco', 900, 1, false), ('casaco_terno', 'casaco', 2200, 1, false),
  ('casaco_capitao', 'casaco', 3200, 1, false), ('casaco_quimono', 'casaco', 4000, 1, false), ('casaco_armadura', 'casaco', 8500, 1, false),
  ('casaco_neon', 'casaco', 11000, 1, false), ('casaco_manto', 'casaco', 22000, 1, false), ('calca_jeans', 'calca', 0, 1, false),
  ('calca_caqui', 'calca', 100, 1, false), ('calca_camufla', 'calca', 220, 1, false), ('calca_galocha', 'calca', 480, 1, false),
  ('calca_moletom', 'calca', 120, 1, false), ('calca_bermuda', 'calca', 140, 1, false), ('calca_couro', 'calca', 320, 1, false),
  ('calca_xadrez', 'calca', 360, 1, false), ('calca_social', 'calca', 800, 1, false), ('calca_macacao', 'calca', 1300, 1, false),
  ('calca_pirata', 'calca', 1600, 1, false), ('calca_armadura', 'calca', 6500, 1, false), ('calca_neon', 'calca', 9000, 1, false),
  ('barba_curta', 'barba', 0, 1, false), ('barba_nenhuma', 'barba', 0, 1, false), ('barba_bigode', 'barba', 90, 1, false),
  ('barba_ruiva', 'barba', 140, 1, false), ('barba_grisalha', 'barba', 200, 1, false), ('barba_velho', 'barba', 650, 1, false),
  ('barba_preta', 'barba', 120, 1, false), ('barba_loira', 'barba', 140, 1, false), ('barba_cavanhaque', 'barba', 160, 1, false),
  ('barba_rosa', 'barba', 900, 1, false), ('barba_tranca', 'barba', 1800, 1, false), ('barba_azul', 'barba', 2600, 1, false),
  ('barba_polvo', 'barba', 8000, 1, false), ('barba_brasa', 'barba', 14000, 1, false), ('rosto_nenhum', 'rosto', 0, 1, false),
  ('rosto_redondo', 'rosto', 150, 1, false), ('rosto_escuro', 'rosto', 350, 1, false), ('rosto_aviador', 'rosto', 700, 1, false),
  ('rosto_tapaolho', 'rosto', 900, 1, false), ('rosto_cachimbo', 'rosto', 1100, 1, false), ('rosto_mergulho', 'rosto', 1500, 1, false),
  ('rosto_monoculo', 'rosto', 2400, 1, false), ('rosto_oni', 'rosto', 7000, 1, false), ('rosto_laser', 'rosto', 16000, 1, false),
  ('pet_nenhum', 'pet', 0, 1, false), ('pet_caranguejo', 'pet', 600, 1, false), ('pet_pato', 'pet', 800, 1, false),
  ('pet_gato', 'pet', 1200, 1, false), ('pet_caramelo', 'pet', 1500, 1, false), ('pet_garca', 'pet', 2600, 1, false),
  ('pet_pinguim', 'pet', 4000, 1, false), ('pet_capivara', 'pet', 5000, 1, false), ('pet_lontra', 'pet', 7500, 1, false),
  ('pet_dragao', 'pet', 30000, 1, false), ('pele_1', 'pele', 0, 1, false), ('pele_2', 'pele', 0, 1, false),
  ('pele_3', 'pele', 0, 1, false), ('pele_4', 'pele', 0, 1, false), ('pele_5', 'pele', 0, 1, false),
  ('pele_zumbi', 'pele', 3000, 1, false), ('pele_alien', 'pele', 6000, 1, false), ('pele_ouro', 'pele', 25000, 1, false),
  ('corpo_m', 'corpo', 0, 1, false), ('corpo_f', 'corpo', 0, 1, false)
on conflict (id) do update set slot = excluded.slot, preco = excluded.preco, puxada = excluded.puxada, exclusivo = excluded.exclusivo;

-- Códigos de resgate. Aqui fica só a impressão digital (sha256) de cada um, para ninguém
-- descobrir o código lendo este arquivo. Para criar outro, rode só esta linha no SQL Editor,
-- trocando o código (em minúsculas e sem espaços) e o item:
--   insert into public.lagoa_codigos (hash, item) values (encode(sha256(convert_to('meucodigo', 'UTF8')), 'hex'), 'chapeu_cartola');
-- Para encerrar um código:  update public.lagoa_codigos set ativo = false where item = 'chapeu_betta';
create table if not exists public.lagoa_codigos (
  hash  text primary key,
  item  text not null references public.lagoa_itens (id),
  ativo boolean not null default true
);
insert into public.lagoa_codigos (hash, item) values
  ('f49cb6887fba99d03a06475a4afbc0386437eb0eedf512ac2168d7273784f2de', 'chapeu_betta')
on conflict (hash) do nothing;

-- ---------- jogadores e partidas ----------
create table if not exists public.lagoa_jogadores (
  user_id   uuid primary key references auth.users (id) on delete cascade,
  nome      text not null default 'Pescador',
  foto      text,
  moedas    int not null default 0 check (moedas >= 0),
  album     jsonb not null default '{}'::jsonb,   -- { "carpa": { "count": 2, "best": 51.3 } }
  itens     text[] not null default '{}',         -- itens comprados
  visual    jsonb not null default '{}'::jsonb,   -- { "vara": "vara_fibra", ... }
  recorde   int not null default 0,
  partidas  int not null default 0,
  peixes    int not null default 0,
  criado_em timestamptz not null default now()
);
create table if not exists public.lagoa_partidas (
  id      uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.lagoa_jogadores (user_id) on delete cascade,
  vara    text not null,
  inicio  timestamptz not null default clock_timestamp(),
  fim     timestamptz,            -- vazio enquanto a partida está aberta
  pontos  int not null default 0,
  moedas  int not null default 0,
  peixes  int not null default 0
);
alter table public.lagoa_partidas add column if not exists cenario text not null default 'lagoa';
create index if not exists lagoa_partidas_jogador on public.lagoa_partidas (user_id, pontos desc);
create index if not exists lagoa_partidas_fim on public.lagoa_partidas (fim);

-- ---------- manutenção ----------
create table if not exists public.lagoa_config (
  id         boolean primary key default true check (id), -- uma linha só
  manutencao boolean not null default false,
  aviso      text not null default ''
);
insert into public.lagoa_config default values on conflict (id) do nothing;

-- Quem tem o painel. Vale a conta (user_id), não o nome: ninguém vira dono trocando de nome.
-- Na primeira vez procura o usuário do Discord "fekkho", que já precisa ter entrado no jogo.
create table if not exists public.lagoa_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
insert into public.lagoa_admins (user_id)
select i.user_id from auth.identities i
where i.provider = 'discord' and lower(i.identity_data ->> 'name') in ('fekkho', 'fekkho#0')
  and not exists (select 1 from public.lagoa_admins)
on conflict do nothing;

-- ninguém lê nem escreve direto: só pelas funções abaixo
alter table public.lagoa_especies  enable row level security;
alter table public.lagoa_itens     enable row level security;
alter table public.lagoa_jogadores enable row level security;
alter table public.lagoa_partidas  enable row level security;
alter table public.lagoa_cenarios  enable row level security;
alter table public.lagoa_codigos   enable row level security;
alter table public.lagoa_config    enable row level security;
alter table public.lagoa_admins    enable row level security;
revoke all on public.lagoa_especies, public.lagoa_itens, public.lagoa_jogadores, public.lagoa_partidas,
  public.lagoa_cenarios, public.lagoa_codigos, public.lagoa_config, public.lagoa_admins from anon, authenticated;

-- ---------- funções internas ----------
create or replace function public.lagoa_estado(p_user uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('nome', nome, 'foto', foto, 'moedas', moedas, 'album', album, 'itens', to_jsonb(itens),
    'visual', visual, 'recorde', recorde, 'partidas', partidas, 'peixes', peixes,
    'admin', exists (select 1 from public.lagoa_admins a where a.user_id = p_user))
  from public.lagoa_jogadores where user_id = p_user;
$$;

-- XP = soma dos peixes do álbum. Mesma conta de js/data.js: o nível n pede 50 * n * (n - 1) de XP.
create or replace function public.lagoa_nivel(p_album jsonb)
returns int language sql stable security definer set search_path = '' as $$
  select least(50, floor((1 + sqrt(1 + coalesce(sum(coalesce((p_album #>> array[e.id, 'count'])::int, 0)::bigint * e.xp), 0)::double precision * 2 / 25)) / 2))::int
  from public.lagoa_especies e;
$$;

-- pode pescar no cenário? Pede nível e todas as espécies do cenário anterior, em cada etapa até ele
create or replace function public.lagoa_liberado(p_album jsonb, p_cenario text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.lagoa_cenarios where id = p_cenario) and not exists (
    select 1 from public.lagoa_cenarios c
    where c.ordem <= (select ordem from public.lagoa_cenarios where id = p_cenario)
      and (c.nivel > public.lagoa_nivel(p_album) or exists (
        select 1 from public.lagoa_especies e join public.lagoa_cenarios ant on ant.id = e.cenario
        where ant.ordem = c.ordem - 1 and coalesce((p_album #>> array[e.id, 'count'])::int, 0) < 1)));
$$;

-- com o jogo em manutenção só os administradores passam
create or replace function public.lagoa_aberta()
returns void language plpgsql stable security definer set search_path = '' as $$
begin
  if (select manutencao from public.lagoa_config) and not exists (select 1 from public.lagoa_admins where user_id = auth.uid()) then
    raise exception 'manutencao';
  end if;
end $$;

-- a semana vira na segunda-feira, meia-noite, horário de Brasília
create or replace function public.lagoa_semana()
returns timestamptz language sql stable set search_path = '' as $$
  select date_trunc('week', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
$$;

-- ---------- ENTRAR: cria ou atualiza o jogador a cada login ----------
--  p_local = progresso de quem já jogava sem conta. Só vale na criação e tem teto,
--  porque vem do navegador. O recorde antigo não entra: o banco não viu a partida.
create or replace function public.lagoa_entrar(p_local jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  eu uuid := auth.uid();
  d jsonb; v_nome text; v_foto text;
  esp record; n int; v_album jsonb := '{}'; v_peixes int := 0;
  v_itens text[]; v_moedas int; v_gasto int; v_visual jsonb;
  teto constant int := 5000;
begin
  if eu is null then raise exception 'sem_login'; end if;
  -- identities vem do Discord e o usuário não consegue editar (raw_user_meta_data ele consegue)
  select identity_data into d from auth.identities
    where user_id = eu and provider = 'discord' order by last_sign_in_at desc nulls last limit 1;
  if d is null then raise exception 'sem_discord'; end if;
  v_nome := left(coalesce(nullif(trim(d #>> '{custom_claims,global_name}'), ''), nullif(trim(d ->> 'full_name'), ''),
    nullif(split_part(d ->> 'name', '#', 1), ''), 'Pescador'), 40);
  v_foto := case when d ->> 'avatar_url' like 'https://cdn.discordapp.com/%' then left(d ->> 'avatar_url', 300) end;

  insert into public.lagoa_jogadores (user_id, nome, foto) values (eu, v_nome, v_foto) on conflict (user_id) do nothing;
  if found and jsonb_typeof(p_local) = 'object' then
    begin
      for esp in select * from public.lagoa_especies where cenario = 'lagoa' loop
        n := least(greatest(coalesce((p_local #>> array['album', esp.id, 'count'])::int, 0), 0), 100);
        if n > 0 then
          v_album := v_album || jsonb_build_object(esp.id, jsonb_build_object('count', n, 'best',
            least(greatest(coalesce((p_local #>> array['album', esp.id, 'best'])::double precision, esp.min_cm), esp.min_cm), esp.max_cm)));
          v_peixes := v_peixes + n;
        end if;
      end loop;
      select coalesce(array_agg(i.id), '{}'), coalesce(sum(i.preco), 0) into v_itens, v_gasto
        from public.lagoa_itens i where i.preco > 0 and p_local -> 'itens' ? i.id;
      v_moedas := least(greatest(coalesce((p_local ->> 'moedas')::int, 0), 0), teto);
      if v_moedas + v_gasto > teto then v_moedas := teto; v_itens := '{}'; end if;
      select coalesce(jsonb_object_agg(i.slot, i.id), '{}') into v_visual
        from public.lagoa_itens i where p_local #>> array['visual', i.slot] = i.id and ((i.preco = 0 and not i.exclusivo) or i.id = any (v_itens));
      update public.lagoa_jogadores set album = v_album, peixes = v_peixes, itens = v_itens, moedas = v_moedas, visual = v_visual
        where user_id = eu;
    exception when data_exception then null; -- progresso local estragado: começa do zero
    end;
  end if;
  update public.lagoa_jogadores set nome = v_nome, foto = v_foto where user_id = eu;
  return public.lagoa_estado(eu);
end $$;

-- ---------- PARTIDA ----------
drop function if exists public.lagoa_iniciar(); -- versão antiga, sem cenário
create or replace function public.lagoa_iniciar(p_cenario text default 'lagoa')
returns uuid language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); v_vara text; v_album jsonb; v_id uuid;
begin
  perform public.lagoa_aberta();
  select coalesce(visual ->> 'vara', 'vara_bambu'), album into v_vara, v_album from public.lagoa_jogadores where user_id = eu for update;
  if not found then raise exception 'sem_jogador'; end if;
  if not public.lagoa_liberado(v_album, p_cenario) then raise exception 'cenario_bloqueado'; end if;
  -- guarda no máximo 2 partidas abertas (a atual e uma que ainda esteja sendo salva)
  delete from public.lagoa_partidas where user_id = eu and fim is null and id not in (
    select id from public.lagoa_partidas where user_id = eu and fim is null order by inicio desc limit 1);
  insert into public.lagoa_partidas (user_id, vara, cenario) values (eu, v_vara, p_cenario) returning id into v_id;
  return v_id;
end $$;

--  p_peixes = [{ "id": "carpa", "cm": 51.3, "combo": 4, "perfeito": true }, ...] na ordem da pesca
create or replace function public.lagoa_terminar(p_partida uuid, p_peixes jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  eu uuid := auth.uid();
  pa public.lagoa_partidas; esp public.lagoa_especies; peixe jsonb;
  v_album jsonb; v_puxada double precision; v_nivel int; v_premio int;
  cm double precision; tam double precision; combo int; antes int := 0;
  v_pontos int := 0; v_moedas int := 0; v_n int := 0; epicos int := 0; lendarios int := 0;
  minimo double precision := 0; bonus int := 0; passou double precision;
begin
  select album into v_album from public.lagoa_jogadores where user_id = eu for update;
  if not found then raise exception 'sem_jogador'; end if;
  select * into pa from public.lagoa_partidas where id = p_partida and user_id = eu for update;
  if not found then raise exception 'partida_invalida'; end if;
  if pa.fim is not null then return public.lagoa_estado(eu); end if; -- já salva (nova tentativa)
  if jsonb_typeof(p_peixes) is distinct from 'array' or jsonb_array_length(p_peixes) > 200 then raise exception 'partida_invalida'; end if;
  v_nivel := public.lagoa_nivel(v_album);
  select puxada into v_puxada from public.lagoa_itens where id = pa.vara;

  for peixe in select value from jsonb_array_elements(p_peixes) with ordinality order by ordinality loop
    select * into esp from public.lagoa_especies where id = peixe ->> 'id' and cenario = pa.cenario;
    if not found then raise exception 'partida_invalida'; end if;
    cm := (peixe ->> 'cm')::double precision;
    combo := (peixe ->> 'combo')::int;
    tam := (cm - esp.min_cm) / (esp.max_cm - esp.min_cm);
    if cm is null or combo is null or not (tam between -0.0001 and 1.0001) or combo not in (1, antes + 1) then
      raise exception 'partida_invalida';
    end if;
    antes := combo;
    v_pontos := v_pontos + round((esp.pontos * (1 + tam * 0.5) * (1 + least(combo, 8) * 0.25)
      * case when (peixe ->> 'perfeito')::boolean then 1.5 else 1 end)::numeric)::int;
    v_moedas := v_moedas + round((esp.moedas * (1 + tam * 0.5))::numeric)::int;
    v_n := v_n + 1;
    bonus := bonus + esp.tempo;
    minimo := minimo + 0.35 + 0.7 / (esp.puxada * v_puxada); -- tempo mínimo para encher a barra
    epicos := epicos + (esp.raridade = 'epico')::int;
    lendarios := lendarios + (esp.raridade = 'lendario')::int;
    v_album := v_album || jsonb_build_object(esp.id, jsonb_build_object(
      'count', coalesce((v_album #>> array[esp.id, 'count'])::int, 0) + 1,
      'best', greatest(coalesce((v_album #>> array[esp.id, 'best'])::double precision, 0), cm)));
  end loop;

  -- a pescaria precisa caber no tempo real que passou e no relógio da partida
  passou := extract(epoch from clock_timestamp() - pa.inicio);
  if passou > 3600 or minimo > passou + 10 or minimo > 135 + bonus or epicos > 20 or lendarios > 6 then
    raise exception 'partida_invalida';
  end if;

  -- prêmio por nível alcançado nesta partida: 25 x nível
  select coalesce(sum(25 * n), 0)::int into v_premio from generate_series(v_nivel + 1, public.lagoa_nivel(v_album)) n;

  update public.lagoa_partidas set fim = now(), pontos = v_pontos, moedas = v_moedas, peixes = v_n where id = pa.id;
  update public.lagoa_jogadores set moedas = moedas + v_moedas + v_premio, album = v_album, peixes = peixes + v_n,
    partidas = partidas + 1, recorde = greatest(recorde, v_pontos) where user_id = eu;
  return public.lagoa_estado(eu);
exception when data_exception then raise exception 'partida_invalida';
end $$;

-- ---------- LOJA ----------
create or replace function public.lagoa_equipar(p_item text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); i public.lagoa_itens;
begin
  select * into i from public.lagoa_itens where id = p_item;
  if not found then raise exception 'item_invalido'; end if;
  update public.lagoa_jogadores set visual = visual || jsonb_build_object(i.slot, i.id)
    where user_id = eu and ((i.preco = 0 and not i.exclusivo) or i.id = any (itens));
  if not found then raise exception 'item_invalido'; end if;
  return public.lagoa_estado(eu);
end $$;

create or replace function public.lagoa_comprar(p_item text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); i public.lagoa_itens;
begin
  perform public.lagoa_aberta();
  select * into i from public.lagoa_itens where id = p_item;
  if not found then raise exception 'item_invalido'; end if;
  update public.lagoa_jogadores set moedas = moedas - i.preco, itens = itens || i.id
    where user_id = eu and i.preco > 0 and not i.exclusivo and not (i.id = any (itens)) and moedas >= i.preco;
  if not found then raise exception 'compra_recusada'; end if;
  return public.lagoa_equipar(p_item);
end $$;

-- resgata um código: entrega o item e já veste. Cada código vale uma vez por conta.
create or replace function public.lagoa_resgatar(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); v_item text;
begin
  perform public.lagoa_aberta();
  select item into v_item from public.lagoa_codigos
    where ativo and hash = encode(sha256(convert_to(lower(regexp_replace(coalesce(p_codigo, ''), '\s', '', 'g')), 'UTF8')), 'hex');
  if not found then raise exception 'codigo_invalido'; end if;
  update public.lagoa_jogadores set itens = itens || v_item where user_id = eu and not (v_item = any (itens));
  if not found then raise exception 'codigo_usado'; end if;
  return jsonb_build_object('item', v_item, 'estado', public.lagoa_equipar(v_item));
end $$;

-- ---------- MANUTENÇÃO ----------
--  qualquer um pode saber se o jogo está pausado
create or replace function public.lagoa_status()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('manutencao', manutencao, 'aviso', aviso) from public.lagoa_config;
$$;

--  daqui para baixo, só administradores
create or replace function public.lagoa_painel()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.lagoa_admins where user_id = auth.uid()) then raise exception 'sem_permissao'; end if;
  return public.lagoa_status() || jsonb_build_object('abertas', (
    select count(distinct user_id) from public.lagoa_partidas where fim is null and inicio > now() - interval '6 minutes'));
end $$;

create or replace function public.lagoa_manutencao(p_ligar boolean, p_aviso text default '')
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.lagoa_admins where user_id = auth.uid()) then raise exception 'sem_permissao'; end if;
  update public.lagoa_config set manutencao = coalesce(p_ligar, false), aviso = left(coalesce(p_aviso, ''), 160) where id;
  return public.lagoa_painel();
end $$;

-- ---------- RANKINGS: a melhor partida de cada um ----------
--  p_tipo: 'semana' ou 'geral'
create or replace function public.lagoa_ranking(p_tipo text)
returns jsonb language sql stable security definer set search_path = '' as $$
  with melhores as (
    select distinct on (user_id) user_id, pontos, vara, cenario from public.lagoa_partidas
    where fim is not null and pontos > 0 and (p_tipo = 'geral' or fim >= public.lagoa_semana())
    order by user_id, pontos desc, fim
  ), lista as (
    select rank() over (order by m.pontos desc) as pos, j.nome, j.foto, m.pontos, m.vara, m.cenario, j.album, coalesce(m.user_id = auth.uid(), false) as eu
    from melhores m join public.lagoa_jogadores j using (user_id)
  )
  select jsonb_build_object(
    'total', (select count(*) from lista),
    'top', coalesce((select jsonb_agg(to_jsonb(x) - 'album' || jsonb_build_object('nivel', public.lagoa_nivel(x.album)) order by x.pos, x.nome) from (select * from lista order by pos, nome limit 50) x), '[]'),
    'eu', (select to_jsonb(l) - 'album' || jsonb_build_object('nivel', public.lagoa_nivel(l.album)) from lista l where l.eu));
$$;

-- ranking pessoal: suas 20 melhores partidas
create or replace function public.lagoa_minhas()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x) order by x.pos), '[]') from (
    select row_number() over (order by pontos desc, fim) as pos, pontos, peixes, vara, cenario, fim
    from public.lagoa_partidas where user_id = auth.uid() and fim is not null and pontos > 0
    order by pontos desc, fim limit 20) x;
$$;

-- ---------- quem pode chamar o quê ----------
revoke execute on function public.lagoa_estado(uuid), public.lagoa_nivel(jsonb), public.lagoa_liberado(jsonb, text), public.lagoa_aberta(),
  public.lagoa_semana(), public.lagoa_entrar(jsonb), public.lagoa_iniciar(text), public.lagoa_terminar(uuid, jsonb),
  public.lagoa_equipar(text), public.lagoa_comprar(text), public.lagoa_resgatar(text), public.lagoa_status(), public.lagoa_painel(),
  public.lagoa_manutencao(boolean, text), public.lagoa_ranking(text), public.lagoa_minhas()
  from public, anon, authenticated;
grant execute on function public.lagoa_entrar(jsonb), public.lagoa_iniciar(text), public.lagoa_terminar(uuid, jsonb),
  public.lagoa_equipar(text), public.lagoa_comprar(text), public.lagoa_resgatar(text), public.lagoa_painel(),
  public.lagoa_manutencao(boolean, text), public.lagoa_minhas() to authenticated;
grant execute on function public.lagoa_ranking(text), public.lagoa_status() to anon, authenticated; -- dá para ver sem conta

notify pgrst, 'reload schema'; -- o site passa a enxergar as funções novas na hora

-- pronto! o resultado deve mostrar o nome de quem tem o painel de manutenção
select coalesce((select 'Tudo certo. Painel liberado para: ' || string_agg(coalesce(j.nome, 'conta sem nome'), ', ')
    from public.lagoa_admins a left join public.lagoa_jogadores j using (user_id) having count(*) > 0),
  'Banco atualizado, mas ninguém tem o painel: não achei o usuário fekkho do Discord entre os jogadores.') as resultado;