# SH-EDU Backend Foundation — Architecture and Database Design

Status: Draft for review. Frontend checkpoint: commit `702adbc`.

This document defines the backend foundation for Star Hindis Digital School. It does not change the frontend MVP. The frontend commit `702adbc` stays untouched and recoverable.

## 1. Decision

Primary backend for the first production iteration: **Supabase**.

- PostgreSQL for data.
- Supabase Auth for identity.
- Row Level Security (RLS) for tenant isolation.
- Supabase Storage for media.

Self-hosted PostgreSQL remains an option later. Supabase is chosen now to reduce infrastructure work while keeping PostgreSQL and RLS as the foundation.

## 2. Tenant model

- Every school is one tenant with a unique `tenant_id` (UUID).
- Platform administrators are not tied to one tenant.
- Every school-owned record carries `tenant_id`.
- Authorization is enforced on the server and in database policies. Frontend checks are only for display.

## 3. Roles

| Role | Scope | Access |
| --- | --- | --- |
| `platform_admin` | All tenants | Explicitly controlled cross-tenant access |
| `school_admin` | Own tenant | Students, teachers, classes, results of own school |
| `teacher` | Assigned classes | Only authorized classes and their students |
| `student` | Own records | Own profile, lessons, results, escalations |
| `parent` | Own children | Only verified guardian relationships |

## 4. Core schema (PostgreSQL)

### Identity

- `tenants(id uuid pk, name text, created_at timestamptz)`
- `profiles(id uuid pk references auth.users, tenant_id uuid references tenants, role text, display_name text, lang text, created_at timestamptz)`
- `guardians(id uuid pk, tenant_id uuid, parent_id uuid references profiles, student_id uuid references profiles, verified boolean, created_at timestamptz)`

### Education

- `classes(id uuid pk, tenant_id uuid, label text, created_at timestamptz)`
- `teacher_classes(teacher_id uuid, class_id uuid, primary key (teacher_id, class_id))`
- `students(id uuid pk references profiles, tenant_id uuid, class_id uuid references classes)`

### Learning

- `lessons(id text pk, tenant_id uuid nullable for shared curriculum, title text, subject text, class_label text, board text, review_status text, content jsonb, created_at timestamptz)`
- `lesson_translations(lesson_id text, lang text, body text, review_status text, primary key (lesson_id, lang))`
- `quiz_results(id uuid pk, tenant_id uuid, student_id uuid references profiles, lesson_id text references lessons, score int, total int, percent numeric, at timestamptz)`
- `progress(student_id uuid, lesson_id text, completed_at timestamptz, primary key (student_id, lesson_id))`

### Tutor and escalation

- `escalations(id uuid pk, tenant_id uuid, student_id uuid, question text, lang text, status text, answer text, answered_by uuid, at timestamptz, answered_at timestamptz)`

### Consent and privacy

- `consents(student_id uuid pk, tenant_id uuid, data boolean, ai boolean, updated_at timestamptz)`
- `deletion_requests(id uuid pk, tenant_id uuid, student_id uuid, requested_by uuid, status text, at timestamptz, completed_at timestamptz)`
- `audit_logs(id uuid pk, tenant_id uuid nullable, actor_id uuid, action text, target_type text, target_id text, metadata jsonb, at timestamptz)`

## 5. Row Level Security

Enable RLS on every table. Policies:

- `platform_admin`: access all rows only through explicit admin functions, logged in `audit_logs`.
- `school_admin`: rows where `tenant_id = (select tenant_id from profiles where id = auth.uid())`.
- `teacher`: rows for classes in `teacher_classes` for that teacher; students enrolled in those classes.
- `student`: rows where `student_id = auth.uid()` (or `id = auth.uid()` for own profile).
- `parent`: rows for students in `guardians` where `parent_id = auth.uid()` and `verified = true`.

No table may allow cross-tenant reads for non-platform roles.

## 6. Authentication and identity

- Use Supabase Auth (email/password first; magic link later).
- Map `auth.users.id` to `profiles.id`.
- Role is stored in `profiles.role`, not in JWT claims only. RLS reads `profiles`.
- MFA required for `platform_admin` and `school_admin`.
- Session refresh handled by Supabase client SDK.

## 7. API boundaries

- Next.js server actions or route handlers call Supabase with the user's session.
- Service-role key is used only on the server for admin operations and migrations.
- Never expose service-role key to the browser.
- All writes go through server-side functions that validate role and tenant.

## 8. Application integration plan

1. Add Supabase client (`@supabase/supabase-js`, `@supabase/ssr`).
2. Replace `StoreProvider` localStorage load/save with authenticated fetches.
3. Keep lessons and i18n in code; move quiz results, progress, escalations, consents, deletion requests to the database.
4. Preserve the existing lesson, quiz, result and multilingual behaviour.
5. Keep demo accounts only behind a dev flag.

## 9. Migration plan

- Do not copy the `sh-edu-mvp-v1` JSON object into one table.
- Write a one-time migration script that reads the local JSON and inserts normalized rows.
- Run it per user on first sign-in, or as a seeded demo dataset.
- Drop localStorage usage after migration is verified.

## 10. Environment variables

Client (public):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Server only:

- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_DB_URL` (for migrations)

Never commit these values. Store them in the hosting platform's secret manager.

## 11. Security checklist

- [ ] RLS enabled on every table.
- [ ] No service-role key in client bundle.
- [ ] Tenant filter on every query.
- [ ] Authorization tested for each role.
- [ ] Cross-tenant access attempt returns empty or denied.
- [ ] Consent and deletion requests auditable.
- [ ] Backup and restore tested.
- [ ] Error logging in place.

## 12. Rollback

- Frontend checkpoint remains commit `702adbc`.
- Backend work lives on branch `feature/sh-edu-backend-foundation`.
- If backend integration fails, revert to `702adbc` and keep using localStorage MVP.

## 13. Next steps

1. Create Supabase project and record URL and keys in secret manager.
2. Apply schema and RLS policies via SQL migrations.
3. Implement auth and profile creation.
4. Replace localStorage store with server-backed store.
5. Run authorization and isolation tests.
