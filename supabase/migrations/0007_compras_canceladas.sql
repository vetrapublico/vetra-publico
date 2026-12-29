-- Compra cancelada ou estornada, marcada pela pessoa: fica num lugar só dela no
-- extrato, separada das "fora das contas". Continua com `excluded_from_totals`,
-- então não conta nos gastos. Pode rodar mais de uma vez.
begin;

alter table public.financial_entries
  add column if not exists cancelled boolean not null default false;

comment on column public.financial_entries.cancelled is
  'Cancelada ou estornada, marcada pela pessoa. Só vale com excluded_from_totals.';

-- Vale para a compra parcelada inteira, como as outras duas marcas.
create or replace function public.installment_inherit_exclusion()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.installment_group_id is null then
    return new;
  end if;
  if not new.excluded_from_totals and exists (
    select 1 from public.financial_entries sibling
    where sibling.user_id = new.user_id
      and sibling.account = new.account
      and sibling.installment_group_id = new.installment_group_id
      and sibling.excluded_from_totals
  ) then
    new.excluded_from_totals := true;
  end if;
  if not new.excluded_from_daily and exists (
    select 1 from public.financial_entries sibling
    where sibling.user_id = new.user_id
      and sibling.account = new.account
      and sibling.installment_group_id = new.installment_group_id
      and sibling.excluded_from_daily
  ) then
    new.excluded_from_daily := true;
  end if;
  if not new.cancelled and exists (
    select 1 from public.financial_entries sibling
    where sibling.user_id = new.user_id
      and sibling.account = new.account
      and sibling.installment_group_id = new.installment_group_id
      and sibling.cancelled
  ) then
    new.cancelled := true;
  end if;
  return new;
end;
$$;
revoke all on function public.installment_inherit_exclusion() from public;

create or replace function public.installment_share_exclusion()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if pg_trigger_depth() > 1 or new.installment_group_id is null then
    return null;
  end if;
  if new.excluded_from_totals is distinct from old.excluded_from_totals
     or new.excluded_from_daily is distinct from old.excluded_from_daily
     or new.cancelled is distinct from old.cancelled then
    update public.financial_entries sibling
      set excluded_from_totals = new.excluded_from_totals,
          excluded_from_daily = new.excluded_from_daily,
          cancelled = new.cancelled
      where sibling.user_id = new.user_id
        and sibling.account = new.account
        and sibling.installment_group_id = new.installment_group_id
        and sibling.id <> new.id
        and (sibling.excluded_from_totals is distinct from new.excluded_from_totals
          or sibling.excluded_from_daily is distinct from new.excluded_from_daily
          or sibling.cancelled is distinct from new.cancelled);
  end if;
  return null;
end;
$$;
revoke all on function public.installment_share_exclusion() from public;

drop trigger if exists installment_share_exclusion on public.financial_entries;
create trigger installment_share_exclusion
  after update of excluded_from_totals, excluded_from_daily, cancelled on public.financial_entries
  for each row execute function public.installment_share_exclusion();

commit;

-- A API do Supabase passa a enxergar a coluna nova na hora.
notify pgrst, 'reload schema';
