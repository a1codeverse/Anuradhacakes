-- Anuradha's Cakes: secure content management schema for Supabase
-- Run this entire file in Supabase Dashboard -> SQL Editor -> New query.
-- IMPORTANT: Add the real owner account to public.site_admins manually after creating the user in Auth.

create extension if not exists pgcrypto;

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.site_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Celebration',
  detail text not null default '',
  tag text not null default '',
  image_url text not null default '',
  sort_order integer not null default 10,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  eyebrow text not null default '',
  title text not null,
  description text not null default '',
  button_text text not null default 'Explore our cakes',
  button_link text not null default '#cakes',
  theme text not null default 'signature',
  background text not null default '',
  image_url text not null default '',
  banner_group text not null default 'special',
  slot_key text not null default 'legacy',
  starts_on date,
  ends_on date,
  sort_order integer not null default 10,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Banner placement: five permanent evergreen slots plus one scheduled special-event slot.
alter table public.banners add column if not exists banner_group text not null default 'special';
alter table public.banners add column if not exists slot_key text not null default 'legacy';
alter table public.banners add column if not exists starts_on date;
alter table public.banners add column if not exists ends_on date;

-- One-time migration of rows created by earlier versions of the banner studio.
update public.banners
set banner_group = case when theme in ('birthday','anniversary','customcake','cakes','signature') then 'evergreen' else 'special' end,
    slot_key = case when theme in ('birthday','anniversary','customcake','cakes','signature') then theme else 'special' end,
    is_active = case when theme in ('birthday','anniversary','customcake','cakes','signature') then true else false end
where slot_key = 'legacy';

create unique index if not exists banners_evergreen_slot_key_uidx
on public.banners (slot_key)
where banner_group = 'evergreen';

-- Use the bakery's existing uploaded photos for the five year-round slots.
-- Preserve owner-uploaded remote artwork; replace only empty or legacy local defaults.
update public.banners
set image_url = case slot_key
  when 'birthday' then 'assets/boss-baby-cake.webp'
  when 'anniversary' then 'assets/floral-name-cake.webp'
  when 'customcake' then 'assets/heart-message-cake.webp'
  when 'cakes' then 'assets/chocolate-drip-tall.webp'
  when 'signature' then 'assets/pink-floral-cake.webp'
  else image_url end
where banner_group='evergreen'
  and (coalesce(image_url,'')='' or image_url like 'assets/%');

create table if not exists public.seasonal_collections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_url text not null default '',
  theme text not null default 'seasonal',
  background text not null default '',
  sort_order integer not null default 10,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.seasonal_collections add column if not exists image_url text not null default '';
alter table public.seasonal_collections add column if not exists theme text not null default 'seasonal';
alter table public.seasonal_collections add column if not exists background text not null default '';

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'FROM OUR KITCHEN',
  excerpt text not null default '',
  body text not null default '',
  image_url text not null default '',
  date_label text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id text primary key default 'main',
  tagline text not null default 'A celebration of flavours',
  jabalpur_address text not null default '1880, Prem Nagar, Near Madan Mahal, Shakti Nagar, Jabalpur, Madhya Pradesh',
  indore_address text not null default '',
  whatsapp_number text not null default '',
  contact_email text not null default '',
  offer_text text not null default '',
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 'main')
);

-- RLS on every application table.
alter table public.site_admins enable row level security;
alter table public.products enable row level security;
alter table public.banners enable row level security;
alter table public.seasonal_collections enable row level security;
alter table public.blog_posts enable row level security;
alter table public.site_settings enable row level security;

-- Owner identity is private: each signed-in user can only see their own allow-list row.
drop policy if exists "Owner can read own admin row" on public.site_admins;
create policy "Owner can read own admin row" on public.site_admins
for select to authenticated using (user_id = auth.uid());

-- Public read for published/active website content; owner can also read all records.
drop policy if exists "Public reads active products" on public.products;
create policy "Public reads active products" on public.products
for select to anon, authenticated using (is_active = true or public.is_site_admin());
drop policy if exists "Owner manages products" on public.products;
create policy "Owner manages products" on public.products
for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Public reads active banners" on public.banners;
create policy "Public reads active banners" on public.banners
for select to anon, authenticated using (is_active = true or public.is_site_admin());
drop policy if exists "Owner manages banners" on public.banners;
create policy "Owner manages banners" on public.banners
for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Public reads active seasonal collections" on public.seasonal_collections;
create policy "Public reads active seasonal collections" on public.seasonal_collections
for select to anon, authenticated using (is_active = true or public.is_site_admin());
drop policy if exists "Owner manages seasonal collections" on public.seasonal_collections;
create policy "Owner manages seasonal collections" on public.seasonal_collections
for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Public reads published blogs" on public.blog_posts;
create policy "Public reads published blogs" on public.blog_posts
for select to anon, authenticated using (is_published = true or public.is_site_admin());
drop policy if exists "Owner manages blogs" on public.blog_posts;
create policy "Owner manages blogs" on public.blog_posts
for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Public reads website settings" on public.site_settings;
create policy "Public reads website settings" on public.site_settings
for select to anon, authenticated using (id = 'main');
drop policy if exists "Owner manages website settings" on public.site_settings;
create policy "Owner manages website settings" on public.site_settings
for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- Public image delivery, owner-only upload/update/delete. The browser uses only the public anon key.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bakery-media', 'bakery-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif'];

drop policy if exists "Public can view bakery media" on storage.objects;
create policy "Public can view bakery media" on storage.objects
for select to anon, authenticated using (bucket_id = 'bakery-media');
drop policy if exists "Owner can upload bakery media" on storage.objects;
create policy "Owner can upload bakery media" on storage.objects
for insert to authenticated with check (bucket_id = 'bakery-media' and public.is_site_admin());
drop policy if exists "Owner can update bakery media" on storage.objects;
create policy "Owner can update bakery media" on storage.objects
for update to authenticated using (bucket_id = 'bakery-media' and public.is_site_admin()) with check (bucket_id = 'bakery-media' and public.is_site_admin());
drop policy if exists "Owner can delete bakery media" on storage.objects;
create policy "Owner can delete bakery media" on storage.objects
for delete to authenticated using (bucket_id = 'bakery-media' and public.is_site_admin());

-- Seed public-facing website tagline and the address supplied by the business.
insert into public.site_settings (id, tagline, jabalpur_address)
values ('main', 'A celebration of flavours', '1880, Prem Nagar, Near Madan Mahal, Shakti Nagar, Jabalpur, Madhya Pradesh')
on conflict (id) do nothing;

-- Owner onboarding (replace the UUID with the auth user's real ID):
-- insert into public.site_admins (user_id) values ('00000000-0000-0000-0000-000000000000');

-- Explicit API grants; RLS still decides which rows the roles may access.
grant select on public.products, public.banners, public.seasonal_collections, public.blog_posts, public.site_settings to anon, authenticated;
grant insert, update, delete on public.products, public.banners, public.seasonal_collections, public.blog_posts, public.site_settings to authenticated;
grant select on public.site_admins to authenticated;

-- Starter product cards (only inserted on a clean setup).
do $$
begin
  if not exists (select 1 from public.products) then
    insert into public.products (name, category, detail, tag, image_url, sort_order, is_active) values
      ('The Match Day Cake','Celebration','A sporty surprise for the biggest fan.','Made for fans','assets/cricket-cake.webp',10,true),
      ('Character Wonderland','Celebration','Bring their favourite characters to life.','Kids favourite','assets/pokemon-cake.webp',20,true),
      ('Little Boss Celebration','Celebration','A fun cake for a very special little one.','Custom theme','assets/boss-baby-cake.webp',30,true),
      ('Blush Garden Cake','Premium','Soft florals and delicate finishing.','Bestseller style','assets/pink-floral-cake.webp',40,true),
      ('Chocolate Drip Dream','Premium','Rich chocolate, cream and a little drama.','Chocolate love','assets/chocolate-drip-tall.webp',50,true),
      ('Cookies & Cream','Premium','A dreamy finish for cookie lovers.','Crowd favourite','assets/oreo-drip-cake.webp',60,true),
      ('Midnight Chocolate','Premium','A striking two-tone chocolate finish.','Elegant finish','assets/chocolate-fan-cake.webp',70,true),
      ('Fresh Fruit Celebration','Premium','A bright, fruity and feel-good favourite.','Fresh & lovely','assets/fresh-fruit-cake.webp',80,true),
      ('Floral Name Cake','Celebration','A personal message with a floral finish.','Personalised','assets/floral-name-cake.webp',90,true),
      ('Choco Cream Drip','Premium','Silky cream and rich chocolate drips.','Chocolate favourite','assets/choco-cream-drip.webp',100,true),
      ('Sweetheart Message Cake','Celebration','A little message wrapped in sweetness.','Made personal','assets/heart-message-cake.webp',110,true),
      ('Cherry Cloud Cake','Premium','Soft cream, cherries and delicate finishing.','Classic favourite','assets/white-cherry-cake.webp',120,true),
      ('Chocolate Chip Cake','Premium','A golden bake with chocolate in every bite.','Rich & lovely','assets/chocolate-chip-cake.webp',130,true),
      ('Golden Swirl Cake','Premium','A celebration cake with a sunshine finish.','Elegant classic','assets/yellow-cream-cake.webp',140,true);
  end if;
end $$;

-- Five permanent homepage slides. The special occasion slot is intentionally empty until the owner activates one.
do $$
begin
  if not exists (select 1 from public.banners where banner_group='evergreen' and slot_key='birthday') then
    insert into public.banners (label,eyebrow,title,description,button_text,button_link,theme,background,image_url,banner_group,slot_key,sort_order,is_active)
    values ('Birthday','MAKE A WISH · WE’LL BAKE THE MAGIC','A birthday|made unforgettable.','Big wishes deserve a cake that feels just as special.','Design a birthday cake','#customize','birthday','linear-gradient(110deg,#fff3e9,#f5d8e7 55%,#e8dcf1)','assets/boss-baby-cake.webp','evergreen','birthday',10,true);
  end if;
  if not exists (select 1 from public.banners where banner_group='evergreen' and slot_key='anniversary') then
    insert into public.banners (label,eyebrow,title,description,button_text,button_link,theme,background,image_url,banner_group,slot_key,sort_order,is_active)
    values ('Anniversary','CELEBRATE THE LITTLE FOREVER','Love looks|good in layers.','Mark another beautiful year with a cake made just for two.','Create an anniversary cake','#customize','anniversary','linear-gradient(110deg,#fff3ed,#f4dfd9 55%,#eac8d4)','assets/floral-name-cake.webp','evergreen','anniversary',20,true);
  end if;
  if not exists (select 1 from public.banners where banner_group='evergreen' and slot_key='customcake') then
    insert into public.banners (label,eyebrow,title,description,button_text,button_link,theme,background,image_url,banner_group,slot_key,sort_order,is_active)
    values ('Custom Cake Studio','YOUR IDEA, OUR ICING','Dream it.|We’ll bake it.','Design a cake that feels truly yours, from flavour to the smallest finishing detail.','Create your cake','#customize','customcake','linear-gradient(110deg,#fff2e9,#e9c8b5 55%,#f8e4d8)','assets/heart-message-cake.webp','evergreen','customcake',30,true);
  end if;
  if not exists (select 1 from public.banners where banner_group='evergreen' and slot_key='cakes') then
    insert into public.banners (label,eyebrow,title,description,button_text,button_link,theme,background,image_url,banner_group,slot_key,sort_order,is_active)
    values ('Cakes & Desserts','A LITTLE SOMETHING FOR EVERY CRAVING','Cakes, treats|and happy moments.','Explore celebration cakes, indulgent desserts and thoughtful sweet boxes.','Explore the menu','#cakes','cakes','linear-gradient(110deg,#fff4eb,#ecd8c1 55%,#f7e9dd)','assets/chocolate-drip-tall.webp','evergreen','cakes',40,true);
  end if;
  if not exists (select 1 from public.banners where banner_group='evergreen' and slot_key='signature') then
    insert into public.banners (label,eyebrow,title,description,button_text,button_link,theme,background,image_url,banner_group,slot_key,sort_order,is_active)
    values ('Everyday Celebrations','BAKED WITH LOVE · MADE FOR YOUR MOMENTS','A little sweetness|goes a long way.','Thoughtfully crafted cakes for the moments you’ll remember forever.','Explore our cakes','#cakes','signature','linear-gradient(110deg,#fff6eb,#ffedf1 55%,#f5d9e2)','assets/pink-floral-cake.webp','evergreen','signature',50,true);
  end if;
end $$;
