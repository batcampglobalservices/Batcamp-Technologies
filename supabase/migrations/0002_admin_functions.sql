-- Aggregations for the /admin dashboard.
-- Executable by the service role only.

-- Daily views and unique visitors, with empty days filled in.
create or replace function public.admin_visits_daily(days int default 30, tz text default 'UTC')
returns table (day date, views bigint, visitors bigint)
language sql stable security definer set search_path = public as $$
  with span as (
    select generate_series(
      (now() at time zone tz)::date - (days - 1),
      (now() at time zone tz)::date,
      interval '1 day'
    )::date as day
  ),
  agg as (
    select (created_at at time zone tz)::date as day,
           count(*) as views,
           count(distinct visitor_id) as visitors
    from page_views
    where created_at >= now() - make_interval(days => days + 1)
    group by 1
  )
  select s.day, coalesce(a.views, 0), coalesce(a.visitors, 0)
  from span s left join agg a using (day)
  order by s.day;
$$;

-- Totals since a point in time.
create or replace function public.admin_visits_totals(since timestamptz)
returns table (views bigint, visitors bigint)
language sql stable security definer set search_path = public as $$
  select count(*), count(distinct visitor_id) from page_views where created_at >= since;
$$;

-- Top values for one dimension: path | referrer | device | browser | country.
create or replace function public.admin_visits_top(dim text, since timestamptz, lim int default 10)
returns table (label text, views bigint, visitors bigint)
language sql stable security definer set search_path = public as $$
  select coalesce(
           case dim
             when 'path' then path
             when 'referrer' then referrer
             when 'device' then device
             when 'browser' then browser
             when 'country' then country
           end, '(direct / unknown)') as label,
         count(*) as views,
         count(distinct visitor_id) as visitors
  from page_views
  where created_at >= since
    and dim in ('path', 'referrer', 'device', 'browser', 'country')
  group by 1
  order by views desc
  limit lim;
$$;

-- Enquiry counts by type and status.
create or replace function public.admin_enquiry_counts()
returns table (type text, status text, total bigint)
language sql stable security definer set search_path = public as $$
  select type, status, count(*) from enquiries group by 1, 2;
$$;

revoke all on function public.admin_visits_daily(int, text)              from public, anon, authenticated;
revoke all on function public.admin_visits_totals(timestamptz)           from public, anon, authenticated;
revoke all on function public.admin_visits_top(text, timestamptz, int)   from public, anon, authenticated;
revoke all on function public.admin_enquiry_counts()                     from public, anon, authenticated;
grant execute on function public.admin_visits_daily(int, text)            to service_role;
grant execute on function public.admin_visits_totals(timestamptz)         to service_role;
grant execute on function public.admin_visits_top(text, timestamptz, int) to service_role;
grant execute on function public.admin_enquiry_counts()                   to service_role;
