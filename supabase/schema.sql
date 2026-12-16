-- =====================================================================
-- Yuitsu Physiotherapy · Client Exercise Plan PDF Portal (Supabase Setup)
-- Run this script ONCE in Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

-- 1. Patient exercise plans metadata table
create table if not exists public.patient_exercise_plans (
  code text primary key,
  patient_alias text not null default '',
  therapist_name text not null,
  updated_date text not null,
  phase_zh text not null,
  phase_en text not null,
  title_zh text not null,
  title_en text not null,
  notes_zh text not null default '',
  notes_en text not null default '',
  pdf_path text,
  pdf_name text,
  pdf_size bigint,
  external_pdf_url text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (codes are unguessable clinic-issued tokens like YT-7K92M)
alter table public.patient_exercise_plans enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.patient_exercise_plans to anon, authenticated;

drop policy if exists "Allow anon read plans" on public.patient_exercise_plans;
create policy "Allow anon read plans"
  on public.patient_exercise_plans for select
  using (true);

drop policy if exists "Allow anon insert plans" on public.patient_exercise_plans;
create policy "Allow anon insert plans"
  on public.patient_exercise_plans for insert
  with check (true);

drop policy if exists "Allow anon update plans" on public.patient_exercise_plans;
create policy "Allow anon update plans"
  on public.patient_exercise_plans for update
  using (true)
  with check (true);

drop policy if exists "Allow anon delete plans" on public.patient_exercise_plans;
create policy "Allow anon delete plans"
  on public.patient_exercise_plans for delete
  using (true);

-- 2. Storage bucket for therapist-uploaded exercise plan PDFs
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('exercise-pdfs', 'exercise-pdfs', true, 15728640, array['application/pdf'])
on conflict (id) do nothing;

drop policy if exists "Public read exercise-pdfs" on storage.objects;
create policy "Public read exercise-pdfs"
  on storage.objects for select
  using (bucket_id = 'exercise-pdfs');

drop policy if exists "Anon upload exercise-pdfs" on storage.objects;
create policy "Anon upload exercise-pdfs"
  on storage.objects for insert
  with check (bucket_id = 'exercise-pdfs');

drop policy if exists "Anon update exercise-pdfs" on storage.objects;
create policy "Anon update exercise-pdfs"
  on storage.objects for update
  using (bucket_id = 'exercise-pdfs');

drop policy if exists "Anon delete exercise-pdfs" on storage.objects;
create policy "Anon delete exercise-pdfs"
  on storage.objects for delete
  using (bucket_id = 'exercise-pdfs');
