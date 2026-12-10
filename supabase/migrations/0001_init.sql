-- SH-EDU Backend Foundation — initial schema
-- Run in Supabase SQL editor or via Supabase CLI migrations.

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
  role text not null check (role in ('platform_admin','school_admin','teacher','student','parent')),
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

-- profiles: own row; platform_admin all
create policy profiles_select on public.profiles for select
  using (
    id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (tenant_id = public.current_tenant_id() and public.current_role() in ('school_admin'))
  );

create policy profiles_update on public.profiles for update
  using (id = auth.uid() or public.current_role() = 'platform_admin');

-- tenants
create policy tenants_select on public.tenants for select
  using (
    public.current_role() = 'platform_admin'
    or id = public.current_tenant_id()
  );

-- generic tenant-scoped tables
create policy classes_tenant on public.classes for all
  using (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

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

create policy students_tenant on public.students for all
  using (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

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
create policy lessons_select on public.lessons for select
  using (
    tenant_id is null
    or public.current_role() = 'platform_admin'
    or tenant_id = public.current_tenant_id()
  );

create policy lessons_write on public.lessons for insert
  with check (
    public.current_role() in ('platform_admin','school_admin')
    and (tenant_id is null or tenant_id = public.current_tenant_id())
  );

create policy lesson_translations_select on public.lesson_translations for select
  using (
    exists (
      select 1 from public.lessons l
      where l.id = lesson_translations.lesson_id
        and (l.tenant_id is null or l.tenant_id = public.current_tenant_id() or public.current_role() = 'platform_admin')
    )
  );

-- progress: own student only (or teacher/admin of that student's tenant)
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

create policy progress_write on public.progress for insert
  with check (student_id = auth.uid());

-- quiz_results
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

create policy quiz_results_write on public.quiz_results for insert
  with check (student_id = auth.uid() and tenant_id = public.current_tenant_id());

-- escalations
create policy escalations_select on public.escalations for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher')
      and tenant_id = public.current_tenant_id()
    )
  );

create policy escalations_write on public.escalations for insert
  with check (student_id = auth.uid() and tenant_id = public.current_tenant_id());

create policy escalations_update on public.escalations for update
  using (
    public.current_role() in ('school_admin','teacher','platform_admin')
    and tenant_id = public.current_tenant_id()
  );

-- consents
create policy consents_select on public.consents for select
  using (
    student_id = auth.uid()
    or public.current_role() = 'platform_admin'
    or (
      public.current_role() in ('school_admin','teacher','parent')
      and tenant_id = public.current_tenant_id()
    )
  );

create policy consents_write on public.consents for all
  using (
    public.current_role() in ('platform_admin','school_admin','parent')
  )
  with check (tenant_id = public.current_tenant_id());

-- deletion_requests
create policy deletion_requests_select on public.deletion_requests for select
  using (
    requested_by = auth.uid()
    or public.current_role() in ('platform_admin','school_admin')
  );

create policy deletion_requests_write on public.deletion_requests for insert
  with check (requested_by = auth.uid());

-- audit_logs: platform_admin and school_admin read own tenant
create policy audit_logs_select on public.audit_logs for select
  using (
    public.current_role() = 'platform_admin'
    or (tenant_id = public.current_tenant_id() and public.current_role() = 'school_admin')
  );

-- teachers can read their class students' profiles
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

-- parents can read their children's profiles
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
