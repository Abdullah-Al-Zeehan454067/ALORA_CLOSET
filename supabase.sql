create extension if not exists pgcrypto;
create table if not exists public.products (id uuid primary key default gen_random_uuid(),name text not null,category text not null,price numeric(12,2) not null check(price>=0),description text not null default '',image text not null,stock integer not null default 0 check(stock>=0),featured boolean not null default false,published boolean not null default true,created_at timestamptz not null default now());
create table if not exists public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.products enable row level security;
alter table public.admin_users enable row level security;
create policy "Public can read published products" on public.products for select using (published=true or exists(select 1 from public.admin_users where user_id=(select auth.uid())));
create policy "Admins can insert products" on public.products for insert to authenticated with check (exists(select 1 from public.admin_users where user_id=(select auth.uid())));
create policy "Admins can update products" on public.products for update to authenticated using (exists(select 1 from public.admin_users where user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users where user_id=(select auth.uid())));
create policy "Admins can delete products" on public.products for delete to authenticated using (exists(select 1 from public.admin_users where user_id=(select auth.uid())));
-- After creating a user in Supabase Authentication, grant admin via SQL editor:
-- insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');
