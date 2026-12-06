drop trigger if exists on_auth_user_created_admin on auth.users;
revoke execute on function public.first_user_admin() from public, anon, authenticated;
drop policy "public read active products" on public.products;
create policy "public read active products" on public.products for select to anon, authenticated using (active);
create policy "admin read all products" on public.products for select to authenticated using (public.has_role(auth.uid(),'admin'));
drop policy "public read media" on storage.objects;
create policy "catalog media read" on storage.objects for select to anon, authenticated using (bucket_id = 'media');
alter table public.products add constraint products_price_nonnegative check (price >= 0);
alter table public.products add constraint products_name_not_blank check (length(trim(name)) > 0);