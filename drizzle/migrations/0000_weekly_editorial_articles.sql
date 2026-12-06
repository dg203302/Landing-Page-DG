create table public.article_editors (user_id uuid primary key);
grant select on public.article_editors to authenticated;
grant all on public.article_editors to service_role;
alter table public.article_editors enable row level security;
create policy editor_self on public.article_editors for select to authenticated using (user_id=(select auth.uid()));
create function public.is_article_editor() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.article_editors where user_id=auth.uid()); $$;
revoke all on function public.is_article_editor() from public,anon;
grant execute on function public.is_article_editor() to authenticated,service_role;
create table public.articles (id uuid primary key default gen_random_uuid(), week_key date not null unique, slug text not null unique check(slug ~ '^[a-z0-9-]+$'), project text not null, content jsonb not null, status text not null default 'draft' check(status in ('draft','published')), created_at timestamptz not null default now(), published_at timestamptz);
grant select on public.articles to anon;
grant select,update on public.articles to authenticated;
grant all on public.articles to service_role;
alter table public.articles enable row level security;
create policy published_read on public.articles for select to anon using(status='published');
create policy editorial_read on public.articles for select to authenticated using(status='published' or (select public.is_article_editor()));
create policy editorial_update on public.articles for update to authenticated using((select public.is_article_editor())) with check((select public.is_article_editor()));
create table public.article_automation (id boolean primary key default true check(id), paused boolean not null default false, pause_reason text, lease_token uuid, lease_until timestamptz, source_facts jsonb not null default '{}'::jsonb, last_success timestamptz);
grant select on public.article_automation to authenticated;
grant all on public.article_automation to service_role;
alter table public.article_automation enable row level security;
create policy automation_editor_read on public.article_automation for select to authenticated using((select public.is_article_editor()));
insert into public.article_automation(id) values(true);
create table public.article_jobs (week_key date primary key, state text not null check(state in('running','completed','failed')), error text, run_id text, created_at timestamptz not null default now());
grant select on public.article_jobs to authenticated;
grant all on public.article_jobs to service_role;
alter table public.article_jobs enable row level security;
create policy jobs_editor_read on public.article_jobs for select to authenticated using((select public.is_article_editor()));
create function public.claim_article_job(p_week date,p_token uuid) returns boolean language plpgsql security definer set search_path=public as $$
begin
update public.article_automation set lease_token=p_token,lease_until=now()+interval '30 minutes' where id and not paused and (lease_until is null or lease_until<now());
if not found then return false; end if;
insert into public.article_jobs(week_key,state) values(p_week,'running') on conflict do nothing;
if not found then update public.article_automation set lease_token=null,lease_until=null where lease_token=p_token; return false; end if;
return true;
end; $$;
revoke all on function public.claim_article_job(date,uuid) from public,anon,authenticated;
grant execute on function public.claim_article_job(date,uuid) to service_role;
create function public.complete_article_job(p_week date,p_token uuid,p_slug text,p_project text,p_content jsonb) returns uuid language plpgsql security definer set search_path=public as $$
declare aid uuid;
begin
if not exists(select 1 from public.article_automation where id and lease_token=p_token and lease_until>now() and not paused) then raise exception 'Lease unavailable'; end if;
insert into public.articles(week_key,slug,project,content) values(p_week,p_slug,p_project,p_content) returning id into aid;
update public.article_jobs set state='completed' where week_key=p_week;
update public.article_automation set lease_token=null,lease_until=null,last_success=now() where lease_token=p_token;
return aid;
end; $$;
revoke all on function public.complete_article_job(date,uuid,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.complete_article_job(date,uuid,text,text,jsonb) to service_role;