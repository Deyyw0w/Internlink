-- 007_student_company_template_links.sql
-- Connect student applications to companies, and student requirements to form templates.
-- Run this in Supabase Dashboard → SQL Editor.

-- 1. Add company_id to internship_applications so we know which company
--    each student applied to (instead of relying on host_company text match).
alter table public.internship_applications add column if not exists company_id uuid references public.companies(id);

create index if not exists idx_internship_applications_company_id on public.internship_applications(company_id);

-- 2. Add form_template_id to student_requirements so we can track which
--    company-required template a student requirement is based on.
alter table public.student_requirements add column if not exists form_template_id uuid references public.forms_templates(id);

create index if not exists idx_student_requirements_form_template_id on public.student_requirements(form_template_id);

-- 3. Enable RLS on student_requirements if not already enabled.
alter table public.student_requirements enable row level security;

-- 4. Policy: students can see their own requirements.
create policy if not exists "Students can view their own requirements"
  on public.student_requirements for select
  using (auth.uid() = student_id);

-- 5. Policy: students can insert/update their own requirements.
create policy if not exists "Students can manage their own requirements"
  on public.student_requirements for all
  using (auth.uid() = student_id)
  with check (auth.uid() = student_id);
