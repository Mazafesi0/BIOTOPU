create table if not exists public.site_load_counter (
  counter_name text primary key check (counter_name = 'ticket'),
  value bigint not null default 0 check (value >= 0)
);

insert into public.site_load_counter (counter_name, value)
values ('ticket', 0)
on conflict (counter_name) do nothing;

alter table public.site_load_counter enable row level security;
revoke all on table public.site_load_counter from public, anon, authenticated;

create or replace function public.register_site_load()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  next_value bigint;
begin
  update public.site_load_counter
  set value = value + 1
  where counter_name = 'ticket'
  returning value into next_value;

  if next_value is null then
    raise exception 'Ticket counter row is missing.';
  end if;

  return next_value::text;
end;
$$;

revoke all on function public.register_site_load() from public;
grant execute on function public.register_site_load() to anon, authenticated;
