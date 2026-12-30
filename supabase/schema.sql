-- Posts table
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image text,
  published boolean not null default false,
  published_at timestamptz,
  meta_title text,
  meta_description text,
  meta_keywords text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- CTA config table
create table public.cta_config (
  id uuid default gen_random_uuid() primary key,
  primary_text text not null default 'Liên hệ mua hàng',
  primary_url text not null default '/#lien-he',
  secondary_text text,
  secondary_url text,
  updated_at timestamptz default now()
);

-- Site config table
create table public.site_config (
  id uuid default gen_random_uuid() primary key,
  phone text not null default '0987654321',
  zalo_url text not null default 'https://zalo.me/0987654321',
  facebook_url text not null default 'https://facebook.com/phuctriutea',
  google_analytics_id text,
  updated_at timestamptz default now()
);

-- RLS: Posts readable by everyone when published
alter table public.posts enable row level security;
create policy "Public posts are viewable by everyone"
  on public.posts for select
  using (published = true);

-- RLS: Config readable by everyone
alter table public.cta_config enable row level security;
create policy "CTA config is viewable by everyone"
  on public.cta_config for select using (true);

alter table public.site_config enable row level security;
create policy "Site config is viewable by everyone"
  on public.site_config for select using (true);

-- Insert default CTA config
insert into public.cta_config (primary_text, primary_url)
values ('Liên hệ mua hàng', '/#lien-he');

-- Insert default site config
insert into public.site_config (phone, zalo_url, facebook_url)
values ('0987654321', 'https://zalo.me/0987654321', 'https://facebook.com/phuctriutea');
