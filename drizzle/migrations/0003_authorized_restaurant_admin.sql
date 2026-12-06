create table public.admin_invites (email text primary key);
grant all on public.admin_invites to service_role;
alter table public.admin_invites enable row level security;
insert into public.admin_invites(email) values ('agencia@suaessenciadigital.com.br');
create or replace function public.assign_invited_admin() returns trigger language plpgsql security definer set search_path = public as $$
begin
 if new.email_confirmed_at is not null and exists(select 1 from public.admin_invites where email = lower(new.email)) then
  insert into public.user_roles(user_id, role) values (new.id, 'admin') on conflict(user_id,role) do nothing;
 end if;
 return new;
end;
$$;
revoke execute on function public.assign_invited_admin() from public, anon, authenticated;
create trigger restaurant_invited_admin after insert or update of email_confirmed_at on auth.users for each row execute function public.assign_invited_admin();
insert into public.user_roles(user_id,role) select u.id, 'admin' from auth.users u join public.admin_invites i on i.email = lower(u.email) where u.email_confirmed_at is not null on conflict(user_id,role) do nothing;