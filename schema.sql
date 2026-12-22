-- Central Vivs: rode este arquivo inteiro no SQL Editor do Supabase.
create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  bank text not null, name text not null,
  currency text not null default 'EUR',
  balance numeric(12,2) not null default 0,
  target numeric(12,2),
  unique (user_id, bank, name)
);
create table if not exists income_apps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, active boolean not null default true,
  unique (user_id, name)
);
create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  account_id uuid references accounts on delete set null,
  income_app_id uuid references income_apps on delete set null,
  amount numeric(12,2) not null, description text,
  happened_on date not null default current_date
);
create table if not exists goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, target numeric(12,2), current numeric(12,2) not null default 0,
  due_on date, done boolean not null default false
);
create table if not exists contents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, platform text, status text not null default 'ideia',
  publish_on date, notes text
);
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, starts_at timestamptz not null, ends_at timestamptz,
  done boolean not null default false, notes text
);
create table if not exists health_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null, value numeric, notes text,
  logged_on date not null default current_date
);
create table if not exists shopping_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, category text not null default 'mercado',
  quantity text, done boolean not null default false
);

-- Segurança: cada usuária só acessa as próprias linhas
do $$
declare t text;
begin
  foreach t in array array['accounts','income_apps','transactions','goals','contents','events','health_logs','shopping_items'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists own_rows on %I', t);
    execute format('create policy own_rows on %I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    execute format('grant select, insert, update, delete on %I to authenticated', t);
  end loop;
end $$;

-- Seed com os dados reais
create or replace function seed_vivs(uid uuid) returns void
language sql security definer set search_path = public as $$
  insert into accounts (user_id, bank, name) values
    (uid,'Revolut','Conta Principal'),
    (uid,'Revolut','Pocket Compras Gadgets'),
    (uid,'Revolut','Pocket Travel Savings'),
    (uid,'Revolut','Pocket House Savings'),
    (uid,'Revolut','Pocket Compras Pessoais'),
    (uid,'Wise','Reserva Investimentos Brasil')
  on conflict do nothing;
  insert into income_apps (user_id, name) values (uid,'AstraAI'),(uid,'JobStep'),(uid,'Pazi')
  on conflict do nothing;
$$;
revoke execute on function seed_vivs(uuid) from public, anon, authenticated;

create or replace function on_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin perform seed_vivs(new.id); return new; end $$;
drop trigger if exists seed_new_user on auth.users;
create trigger seed_new_user after insert on auth.users for each row execute function on_new_user();

-- Caso o seu usuário já exista
select seed_vivs(id) from auth.users;
