create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '',
 avatar_url text,
 created_at timestamptz not null default now()
);
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create or replace function public.create_user_profile() returns trigger language plpgsql security definer set search_path = public as $$
begin
 insert into public.profiles(id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'display_name', ''));
 return new;
end;
$$;
revoke execute on function public.create_user_profile() from public, anon, authenticated;
create trigger restaurant_user_profile after insert on auth.users for each row execute function public.create_user_profile();
insert into public.profiles(id, display_name) select id, coalesce(raw_user_meta_data->>'display_name','') from auth.users on conflict (id) do nothing;