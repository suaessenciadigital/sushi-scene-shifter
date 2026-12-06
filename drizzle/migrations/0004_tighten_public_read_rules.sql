drop policy "public read settings" on public.site_settings;
create policy "public read settings" on public.site_settings for select to anon, authenticated using (id = 1);
drop policy "catalog media read" on storage.objects;
create policy "catalog media read" on storage.objects for select to anon, authenticated using (
  bucket_id = 'media' and (
    exists (select 1 from public.products p where p.active and p.image_url = 'media/' || storage.objects.name)
    or exists (select 1 from public.site_settings s where s.id = 1 and s.logo_url = 'media/' || storage.objects.name)
  )
);
create policy "admin read media" on storage.objects for select to authenticated using (bucket_id = 'media' and public.has_role(auth.uid(), 'admin'));