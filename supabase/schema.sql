-- ComputerX — propuesta de esquema Supabase (fase 2)
-- Ejecutar en el SQL editor del proyecto cuando existan credenciales.

create extension if not exists "pgcrypto";

-- Productos del catálogo
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null,
  name text not null,
  slug text unique not null,
  category text not null,
  description text,
  price_cop integer not null check (price_cop >= 0),
  cost numeric,
  markup numeric,
  image_path text,
  source_cod integer,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_active_idx on public.products (active);

-- Pedidos (checkout WhatsApp)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_name text not null,
  phone text not null,
  payment_method text not null,
  notes text,
  status text not null default 'pending_whatsapp'
    check (status in ('pending_whatsapp', 'confirmed', 'paid', 'cancelled', 'fulfilled')),
  total_cop integer not null check (total_cop >= 0),
  whatsapp_payload text,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  sku text,
  product_name text not null,
  qty integer not null check (qty > 0),
  unit_price_cop integer not null check (unit_price_cop >= 0)
);

create index if not exists order_items_order_idx on public.order_items (order_id);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Lectura pública de productos activos
create policy "Public read active products"
  on public.products for select
  using (active = true);

-- Inserción de pedidos: preferible vía service role / Edge Function.
-- Política abierta de insert solo si se acepta el riesgo en MVP:
-- create policy "Anyone can create orders"
--   on public.orders for insert with check (true);
