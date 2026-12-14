-- =====================================================================
-- ORGANIZA AÍ: banco de dados (Supabase / PostgreSQL)
--
-- COMO USAR: no painel do Supabase abra "SQL Editor" > "New query",
-- cole este arquivo inteiro e clique em "Run". Rode uma vez só.
--
-- 4 tabelas: usuario, grupo, participa e tarefa.
-- A senha NÃO fica na tabela usuario: quem guarda (com criptografia) é o
-- login do Supabase (auth.users). A tabela usuario guarda o perfil.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1) TABELAS
-- ---------------------------------------------------------------------

create table public.usuario (
  id_usuario uuid primary key references auth.users (id) on delete cascade,
  nome       varchar(80)  not null,
  email      varchar(100) not null unique
);

create table public.grupo (
  id_grupo       bigint generated always as identity primary key,
  id_criador     uuid        not null references public.usuario (id_usuario),
  nome_grupo     varchar(30) not null,
  categoria      varchar(20) not null default 'Estudos'
                 check (categoria in ('Estudos', 'Amigos', 'Família', 'Equipe')),
  descricao      varchar(40),
  codigo_convite varchar(8)  not null unique,
  data_criacao   date        not null default current_date
);

-- Relação N:N entre usuario e grupo. A chave primária composta impede
-- que a mesma pessoa entre duas vezes no mesmo grupo.
create table public.participa (
  id_usuario   uuid        not null references public.usuario (id_usuario) on delete cascade,
  id_grupo     bigint      not null references public.grupo (id_grupo) on delete cascade,
  data_entrada date        not null default current_date,
  papel        varchar(20) not null default 'membro'
               check (papel in ('administrador', 'membro')),
  primary key (id_usuario, id_grupo)
);

create table public.tarefa (
  id_tarefa       bigint generated always as identity primary key,
  titulo          varchar(30) not null,
  descricao       varchar(40),
  data_criacao    date        not null default current_date,
  data_vencimento date,
  status          varchar(20) not null default 'pendente'
                  check (status in ('pendente', 'concluida')),
  id_grupo        bigint      not null references public.grupo (id_grupo) on delete cascade,
  id_usuario      uuid        references public.usuario (id_usuario) on delete set null,
  -- O responsável precisa participar do grupo. Se ele sair do grupo,
  -- a tarefa continua e fica sem responsável.
  foreign key (id_usuario, id_grupo)
    references public.participa (id_usuario, id_grupo)
    on delete set null (id_usuario)
);

create index on public.participa (id_grupo);
create index on public.tarefa (id_grupo);
create index on public.tarefa (id_usuario);


-- ---------------------------------------------------------------------
-- 2) PERFIL AUTOMÁTICO: ao criar a conta, cria a linha em usuario
--    (o nome vem do cadastro, enviado em options.data.nome)
-- ---------------------------------------------------------------------

create or replace function public.criar_perfil_do_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.usuario (id_usuario, nome, email)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'nome'), ''), split_part(new.email, '@', 1)), 80),
    new.email
  );
  return new;
end;
$$;

create trigger ao_criar_conta
  after insert on auth.users
  for each row execute function public.criar_perfil_do_usuario();


-- ---------------------------------------------------------------------
-- 3) FUNÇÕES AUXILIARES DAS REGRAS DE ACESSO
--    ("security definer" evita que a regra de uma tabela dependa da
--     regra de outra e entre em loop)
-- ---------------------------------------------------------------------

create or replace function public.e_membro(p_id_grupo bigint)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.participa
    where id_grupo = p_id_grupo and id_usuario = auth.uid()
  );
$$;

create or replace function public.e_administrador(p_id_grupo bigint)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.participa
    where id_grupo = p_id_grupo and id_usuario = auth.uid() and papel = 'administrador'
  );
$$;

-- Verdadeiro se eu e a outra pessoa participamos de algum grupo em comum.
create or replace function public.compartilha_grupo_com(p_outro uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1
    from public.participa a
    join public.participa b on b.id_grupo = a.id_grupo
    where a.id_usuario = auth.uid() and b.id_usuario = p_outro
  );
$$;


-- ---------------------------------------------------------------------
-- 4) REGRAS DE ACESSO (RLS): cada pessoa só enxerga o que é do seu grupo
-- ---------------------------------------------------------------------

alter table public.usuario  enable row level security;
alter table public.grupo    enable row level security;
alter table public.participa enable row level security;
alter table public.tarefa   enable row level security;

-- usuario: vejo meu perfil e o de quem divide grupo comigo; só edito o meu.
create policy usuario_ver on public.usuario for select to authenticated
  using (id_usuario = auth.uid() or public.compartilha_grupo_com(id_usuario));
create policy usuario_editar_proprio on public.usuario for update to authenticated
  using (id_usuario = auth.uid()) with check (id_usuario = auth.uid());

-- grupo: vejo os meus grupos; só administrador edita.
-- (criar, entrar e sair são feitos pelas funções da seção 5)
create policy grupo_ver on public.grupo for select to authenticated
  using (public.e_membro(id_grupo) or id_criador = auth.uid());
create policy grupo_editar on public.grupo for update to authenticated
  using (public.e_administrador(id_grupo)) with check (public.e_administrador(id_grupo));

-- participa: vejo quem está nos meus grupos.
create policy participa_ver on public.participa for select to authenticated
  using (public.e_membro(id_grupo));

-- tarefa: membros veem e criam; administrador edita e exclui qualquer uma;
-- o responsável pode editar a própria (por exemplo, concluir).
create policy tarefa_ver on public.tarefa for select to authenticated
  using (public.e_membro(id_grupo));
create policy tarefa_criar on public.tarefa for insert to authenticated
  with check (public.e_membro(id_grupo));
create policy tarefa_editar on public.tarefa for update to authenticated
  using (public.e_administrador(id_grupo) or id_usuario = auth.uid())
  with check (public.e_administrador(id_grupo) or id_usuario = auth.uid());
create policy tarefa_excluir on public.tarefa for delete to authenticated
  using (public.e_administrador(id_grupo));

-- Permissões de tabela (quem não está logado não acessa nada).
grant usage on schema public to anon, authenticated;
grant select, update on public.usuario to authenticated;
grant select, update on public.grupo to authenticated;
grant select on public.participa to authenticated;
grant select, insert, update, delete on public.tarefa to authenticated;


-- ---------------------------------------------------------------------
-- 5) FUNÇÕES CHAMADAS PELO APP (criar grupo, entrar por código, sair)
-- ---------------------------------------------------------------------

create or replace function public.gerar_codigo_convite()
returns text
language plpgsql
as $$
declare
  letras text := 'ABCDEFGHJKLMNPQRSTUVWXYZ'; -- sem I e O, para não confundir com 1 e 0
  codigo text := '';
begin
  for i in 1..3 loop
    codigo := codigo || substr(letras, 1 + floor(random() * length(letras))::int, 1);
  end loop;
  return codigo || '-' || lpad(floor(random() * 1000)::int::text, 3, '0');
end;
$$;

-- Cria o grupo e já coloca o criador como administrador (tudo ou nada).
create or replace function public.criar_grupo(
  p_nome_grupo text, p_categoria text, p_descricao text, p_codigo text
)
returns public.grupo
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid        uuid := auth.uid();
  v_codigo     text := upper(trim(coalesce(p_codigo, '')));
  v_grupo      public.grupo;
  v_tentativas int := 0;
begin
  if v_uid is null then raise exception 'NAO_AUTENTICADO'; end if;
  if trim(coalesce(p_nome_grupo, '')) = '' then raise exception 'NOME_OBRIGATORIO'; end if;
  if v_codigo !~ '^[A-Z]{3}-[0-9]{3}$' then v_codigo := public.gerar_codigo_convite(); end if;

  loop
    begin
      insert into public.grupo (id_criador, nome_grupo, categoria, descricao, codigo_convite)
      values (
        v_uid, trim(p_nome_grupo), p_categoria,
        nullif(trim(coalesce(p_descricao, '')), ''), v_codigo
      )
      returning * into v_grupo;
      exit;
    exception when unique_violation then
      -- o código já existia: sorteia outro
      v_tentativas := v_tentativas + 1;
      if v_tentativas >= 10 then raise exception 'CODIGO_INDISPONIVEL'; end if;
      v_codigo := public.gerar_codigo_convite();
    end;
  end loop;

  insert into public.participa (id_usuario, id_grupo, papel)
  values (v_uid, v_grupo.id_grupo, 'administrador');

  return v_grupo;
end;
$$;

-- Tela "Entrar com código": mostra o nome do grupo antes de entrar.
create or replace function public.buscar_grupo_por_codigo(p_codigo text)
returns table (nome_grupo varchar, total_participantes bigint, ja_participa boolean)
language sql stable security definer set search_path = public
as $$
  select
    g.nome_grupo,
    (select count(*) from public.participa p where p.id_grupo = g.id_grupo),
    exists (select 1 from public.participa p where p.id_grupo = g.id_grupo and p.id_usuario = auth.uid())
  from public.grupo g
  where g.codigo_convite = upper(trim(p_codigo));
$$;

-- Entra no grupo pelo código (recusa código inválido e participação repetida).
create or replace function public.entrar_no_grupo(p_codigo text)
returns public.grupo
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_grupo public.grupo;
begin
  if v_uid is null then raise exception 'NAO_AUTENTICADO'; end if;

  select * into v_grupo from public.grupo where codigo_convite = upper(trim(p_codigo));
  if not found then raise exception 'CODIGO_INVALIDO'; end if;

  if exists (select 1 from public.participa where id_usuario = v_uid and id_grupo = v_grupo.id_grupo) then
    raise exception 'JA_PARTICIPA';
  end if;

  insert into public.participa (id_usuario, id_grupo, papel)
  values (v_uid, v_grupo.id_grupo, 'membro');

  return v_grupo;
end;
$$;

-- Sai do grupo. Se era o último administrador, o membro mais antigo assume.
-- Se era a última pessoa, o grupo é apagado. As tarefas dele ficam sem responsável.
create or replace function public.sair_do_grupo(p_id_grupo bigint)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid         uuid := auth.uid();
  v_papel       text;
  v_total       int;
  v_outro_admin int;
  v_proximo     uuid;
begin
  select papel into v_papel from public.participa
  where id_usuario = v_uid and id_grupo = p_id_grupo;
  if not found then raise exception 'NAO_PARTICIPA'; end if;

  select count(*) into v_total from public.participa where id_grupo = p_id_grupo;
  if v_total = 1 then
    delete from public.grupo where id_grupo = p_id_grupo;
    return;
  end if;

  if v_papel = 'administrador' then
    select count(*) into v_outro_admin from public.participa
    where id_grupo = p_id_grupo and papel = 'administrador' and id_usuario <> v_uid;

    if v_outro_admin = 0 then
      select id_usuario into v_proximo from public.participa
      where id_grupo = p_id_grupo and id_usuario <> v_uid
      order by data_entrada, id_usuario
      limit 1;
      update public.participa set papel = 'administrador'
      where id_grupo = p_id_grupo and id_usuario = v_proximo;
    end if;
  end if;

  delete from public.participa where id_usuario = v_uid and id_grupo = p_id_grupo;
end;
$$;

-- Só quem está logado pode chamar as funções.
revoke all on function public.criar_grupo(text, text, text, text) from public, anon;
revoke all on function public.buscar_grupo_por_codigo(text) from public, anon;
revoke all on function public.entrar_no_grupo(text) from public, anon;
revoke all on function public.sair_do_grupo(bigint) from public, anon;
revoke all on function public.e_membro(bigint) from public, anon;
revoke all on function public.e_administrador(bigint) from public, anon;
revoke all on function public.compartilha_grupo_com(uuid) from public, anon;
revoke all on function public.gerar_codigo_convite() from public, anon, authenticated;

grant execute on function public.criar_grupo(text, text, text, text) to authenticated;
grant execute on function public.buscar_grupo_por_codigo(text) to authenticated;
grant execute on function public.entrar_no_grupo(text) to authenticated;
grant execute on function public.sair_do_grupo(bigint) to authenticated;
grant execute on function public.e_membro(bigint) to authenticated;
grant execute on function public.e_administrador(bigint) to authenticated;
grant execute on function public.compartilha_grupo_com(uuid) to authenticated;
