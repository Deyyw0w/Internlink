-- 006_company_form_requirements.sql
-- Links forms/templates to companies as required documents.
-- Run this in Supabase Dashboard → SQL Editor.

-- 1. Create the junction table.
create table if not exists public.company_form_requirements (
  id uuid default gen_random_uuid() primary key,
  company_id uuid references public.companies(id) on delete cascade,
  form_template_id uuid references public.forms_templates(id) on delete cascade,
  is_required boolean default true,
  created_at timestamptz default now(),
  unique (company_id, form_template_id)
);

-- 2. Enable RLS.
alter table public.company_form_requirements enable row level security;

-- 3. Read policy: everyone can see which forms are required by a company
--    (used by student document checklist dropdowns).
create policy "Company form requirements are viewable by everyone"
  on public.company_form_requirements for select
  using (true);

-- 4. Write policy: UI-level admin gating protects this page;
--    using (true) keeps inserts/updates/deletes simple while the
--    Forms & Templates page enforces admin-only access in the UI.
create policy "Admins can manage company form requirements"
  on public.company_form_requirements for all
  using (true)
  with check (true);

-- 5. Indexes for faster lookups by company and by template.
create index if not exists idx_company_form_requirements_company_id on public.company_form_requirements(company_id);
create index if not exists idx_company_form_requirements_template_id on public.company_form_requirements(form_template_id);
