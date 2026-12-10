-- SH-EDU Backend Foundation — initial schema (security-hardened)
-- Run in the Supabase SQL editor or via Supabase CLI migrations.

create extension if not exists "pgcrypto";

-- ---------- tenants ----------
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- ---------- profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  tenant_id uuid references public.tenants (id) on delete cascade,
  role text not null default 'student'
    check (role in ('platform_admin','school_admin','teacher','student','parent')),
  display_name text not null,
  lang text not null default 'en',
  created_at timestamptz not null default now()
);

-- ---------- classes ----------
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  label text not null,
  created_at timestamptz not null default now()
);

-- ---------- teacher_classes ----------
create table if not exists public.teacher_classes (
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  class_id uuid not null references public.classes (id) on delete cascade,
  primary key (teacher_id, class_id)
);

-- ---------- students ----------
create table if not exists public.students (
  id uuid primary key references public.profiles (id) on delete cascade,
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null
);

-- ---------- guardians ----------
create table if not exists public.guardians (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  parent_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  unique (parent_id, student_id)
);

-- ---------- lessons ----------
create table if not exists public.lessons (
  id text primary key,
  tenant_id uuid references public.tenants (id) on delete cascade,
  title text not null,
  subject text not null,
  class_label text,
  board text,
  review_status text not null default 'review',
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_translations (
  lesson_id text not null references public.lessons (id) on delete cascade,
  lang text not null,
  body text not null,
  review_status text not null default 'review',
  primary key (lesson_id, lang)
);

-- ---------- progress ----------
create table if not exists public.progress (
  student_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id text not null references public.lessons (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

-- ---------- quiz_results ----------
create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id text not null references public.lessons (id) on delete cascade,
  score int not null,
  total int not null,
  percent numeric not null,
  at timestamptz not null default now()
);

-- ---------- escalations ----------
create table if not exists public.escalations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  question text not null,
  lang text not null default 'en',
  status text not null default 'open' check (status in ('open','answered')),
  answer text,
  answered_by uuid references public.profiles (id),
  at timestamptz not null default now(),
  answered_at timestamptz
);

-- ---------- consents ----------
create table if not exists public.consents (
  student_id uuid primary key references public.profiles (id) on delete cascade,
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  data boolean not null default true,
  ai boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------- deletion_requests ----------
create table if not exists public.deletion_requests (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  requested_by uuid not null references public.profiles (id),
  status text not null default 'pending' check (status in ('pending','completed')),
  at timestamptz not null default now(),
  completed_at timestamptz
);

-- ---------- audit_logs ----------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants (id) on delete set null,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  target_type text,
  target_id text,
  metadata jsonb not null default '{}'::jsonb,
  at timestamptz not null default now()
);

-- ---------- helper: current tenant ----------
create or replace function public.current_tenant_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select tenant_id from public.profiles where id = auth.uid();
$$;

create or replace function public.current_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Lock down helper execution: only authenticated users may call them.
revoke execute on function public.current_tenant_id() from public;
revoke execute on function public.current_role() from public;
grant execute on function public.current_tenant_id() to authenticated;
grant execute on function public.current_role() to authenticated;

-- ---------- trigger: protect role and tenant_id changes ----------
-- Service role (auth.uid() is null) and platform admins may change these fields.
-- Everyone else is blocked, even if RLS is bypassed by a future policy mistake.
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (new.role is distinct from old.role or new.tenant_id is distinct from old.tenant_id) then
    if auth.uid() is null then
      -- service role / trusted server path
      return new;
    end if;
    if public.current_role() = 'platform_admin' then
      return new;
    end if;
    raise exception 'changing role or tenant_id is not allowed';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_fields on public.profiles;
create trigger profiles_protect_fields
  before update on public.profiles
  for each row
  execute function public.protect_profile_fields();

revoke execute on function public.protect_profile_fields() from public;

-- ---------- RLS ----------
alter table public.tenants enable row level security;
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.teacher_classes enable row level security;
alter table public.students enable row level security;
alter table public.guardians enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_translations enable row level security;
alter table public.progress enable row level security;
alter table public.quiz_results enable row level security;
alter table public.escalations enable row level security;
alter table public.consents enable row level security;
alter table public.deletion_requests enable row level security;
alter table public.audit_logs enable row level security;

-- tenants: readable by members of that tenant and platform admins; insertable only by platform admins
drop policy if exists tenants_select on public.tenants;
create policy tenants_select on public.tenants for select
  using (
    public.current_role() = 'platform_admin'
    or id = public.current_tenant_id()
  );

drop policy if exists tenants_insert on public.tenants;
create policy tenants_insert on public.tenants for insert
  with check (public.current_role() = 'platform_admin');

drop policy if exists tenants_update on public.tenants;
create policy tenants_update on public.tenants for update
  using (public.current_role() = 'platform_admin')
  with check (public.current_role() = 'platform_admin');

-- profiles: own row; platform admins all; school admins own tenant
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select
  using (
    id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (tenant_id = public.current_tenant_id() and public.current_role() = 'school_admin')
  );

drop policy if exists profiles_teacher_select on public.profiles;
create policy profiles_teacher_select on public.profiles for select
  using (
    public.current_role() = 'teacher'
    and tenant_id = public.current_tenant_id()
    and exists (
      select 1 from public.students s
      join public.teacher_classes tc on tc.class_id = s.class_id
      where s.id = profiles.id and tc.teacher_id = auth.uid()
    )
  );

drop policy if exists profiles_parent_select on public.profiles;
create policy profiles_parent_select on public.profiles for select
  using (
    public.current_role() = 'parent'
    and exists (
      select 1 from public.guardians g
      where g.parent_id = auth.uid()
        and g.student_id = profiles.id
        and g.verified = true
    )
  );

-- Self-registration is allowed only as a student with no tenant.
-- Role and tenant assignment for other roles happens through trusted server-side onboarding.
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert
  with check (
    id = auth.uid()
    and role = 'student'
    and tenant_id is null
  );

-- Self-update: own row only, and role/tenant_id must remain unchanged.
-- Platform admins may update any profile (role/tenant changes go through the trigger check above).
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update
  using (
    id = auth.uid()
    or public.current_role() = 'platform_admin'
  )
  with check (
    (id = auth.uid()
      and role = (select p.role from public.profiles p where p.id = auth.uid())
      and tenant_id is not distinct from (select p.tenant_id from public.profiles p where p.id = auth.uid()))
    or public.current_role() = 'platform_admin'
  );

-- classes
drop policy if exists classes_tenant on public.classes;
create policy classes_tenant on public.classes for all
  using (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

-- teacher_classes
drop policy if exists teacher_classes_select on public.teacher_classes;
create policy teacher_classes_select on public.teacher_classes for select
  using (
    public.current_role() = 'platform_admin'
    or teacher_id = auth.uid()
    or exists (
      select 1 from public.classes c
      where c.id = teacher_classes.class_id
        and c.tenant_id = public.current_tenant_id()
        and public.current_role() in ('school_admin','teacher')
    )
  );

drop policy if exists teacher_classes_write on public.teacher_classes;
create policy teacher_classes_write on public.teacher_classes for all
  using (
    public.current_role() in ('platform_admin','school_admin')
  )
  with check (
    public.current_role() in ('platform_admin','school_admin')
  );

-- students
drop policy if exists students_tenant on public.students;
create policy students_tenant on public.students for all
  using (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

-- guardians
drop policy if exists guardians_tenant on public.guardians;
create policy guardians_tenant on public.guardians for all
  using (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

-- lessons: shared curriculum (tenant_id null) readable by all authenticated; tenant-owned by tenant
drop policy if exists lessons_select on public.lessons;
create policy lessons_select on public.lessons for select
  using (
    tenant_id is null
    or public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists lessons_write on public.lessons;
create policy lessons_write on public.lessons for insert
  with check (
    public.current_role() in ('platform_admin','school_admin')
    and (tenant_id is null or tenant_id = public.current_tenant_id())
  );

drop policy if exists lessons_update on public.lessons;
create policy lessons_update on public.lessons for update
  using (
    public.current_role() in ('platform_admin','school_admin')
    and (tenant_id is null or tenant_id = public.current_tenant_id())
  )
  with check (
    public.current_role() in ('platform_admin','school_admin')
    and (tenant_id is null or tenant_id = public.current_tenant_id())
  );

-- lesson_translations
drop policy if exists lesson_translations_select on public.lesson_translations;
create policy lesson_translations_select on public.lesson_translations for select
  using (
    exists (
      select 1 from public.lessons l
      where l.id = lesson_translations.lesson_id
        and (l.tenant_id is null or l.tenant_id = public.current_tenant_id() or public.current_role() = 'platform_admin')
    )
  );

drop policy if exists lesson_translations_write on public.lesson_translations;
create policy lesson_translations_write on public.lesson_translations for all
  using (
    public.current_role() in ('platform_admin','school_admin')
  )
  with check (
    public.current_role() in ('platform_admin','school_admin')
  );

-- progress
drop policy if exists progress_select on public.progress;
create policy progress_select on public.progress for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher')
      and exists (
        select 1 from public.students s
        where s.id = progress.student_id
          and s.tenant_id = public.current_tenant_id()
      )
    )
  );

drop policy if exists progress_write on public.progress;
create policy progress_write on public.progress for insert
  with check (student_id = auth.uid());

drop policy if exists progress_delete on public.progress;
create policy progress_delete on public.progress for delete
  using (student_id = auth.uid());

-- quiz_results
drop policy if exists quiz_results_select on public.quiz_results;
create policy quiz_results_select on public.quiz_results for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher')
      and tenant_id = public.current_tenant_id()
    )
    or (
      public.current_role() = 'parent'
      and exists (
        select 1 from public.guardians g
        where g.parent_id = auth.uid()
          and g.student_id = quiz_results.student_id
          and g.verified = true
      )
    )
  );

drop policy if exists quiz_results_write on public.quiz_results;
create policy quiz_results_write on public.quiz_results for insert
  with check (student_id = auth.uid() and tenant_id = public.current_tenant_id());

-- escalations
drop policy if exists escalations_select on public.escalations;
create policy escalations_select on public.escalations for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher')
      and tenant_id = public.current_tenant_id()
    )
  );

drop policy if exists escalations_write on public.escalations;
create policy escalations_write on public.escalations for insert
  with check (student_id = auth.uid() and tenant_id = public.current_tenant_id());

-- Platform admins may update across tenants; tenant staff only within their tenant.
drop policy if exists escalations_update on public.escalations;
create policy escalations_update on public.escalations for update
  using (
    public.current_role() = 'platform_admin'
    or (public.current_role() in ('school_admin','teacher') and tenant_id = public.current_tenant_id())
  )
  with check (
    public.current_role() = 'platform_admin'
    or (public.current_role() in ('school_admin','teacher') and tenant_id = public.current_tenant_id())
  );

-- consents
drop policy if exists consents_select on public.consents;
create policy consents_select on public.consents for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher','parent')
      and tenant_id = public.current_tenant_id()
    )
  );

drop policy if exists consents_write on public.consents;
create policy consents_write on public.consents for all
  using (
    public.current_role() in ('platform_admin','school_admin','parent')
    and (public.current_role() = 'platform_admin' or tenant_id = public.current_tenant_id())
  )
  with check (
    public.current_role() in ('platform_admin','school_admin','parent')
    and (public.current_role() = 'platform_admin' or tenant_id = public.current_tenant_id())
  );

-- deletion_requests
drop policy if exists deletion_requests_select on public.deletion_requests;
create policy deletion_requests_select on public.deletion_requests for select
  using (
    requested_by = auth.uid()
    or public.current_role() in ('platform_admin','school_admin')
  );

drop policy if exists deletion_requests_write on public.deletion_requests;
create policy deletion_requests_write on public.deletion_requests for insert
  with check (requested_by = auth.uid());

drop policy if exists deletion_requests_update on public.deletion_requests;
create policy deletion_requests_update on public.deletion_requests for update
  using (public.current_role() in ('platform_admin','school_admin'))
  with check (public.current_role() in ('platform_admin','school_admin'));

-- audit_logs
drop policy if exists audit_logs_select on public.audit_logs;
create policy audit_logs_select on public.audit_logs for select
  using (
    public.current_role() = 'platform_admin'
    or (tenant_id = public.current_tenant_id() and public.current_role() = 'school_admin')
  );

drop policy if exists audit_logs_insert on public.audit_logs;
create policy audit_logs_insert on public.audit_logs for insert
  with check (
    public.current_role() in ('platform_admin','school_admin','teacher','student','parent')
  );
