/*
# Create leads table for landing page form submissions

1. New Tables
- `leads` — заявки с форм лендинга МАСТЕРСТРОЙ-38:
  - `id` (uuid, primary key)
  - `name` (text, имя клиента, nullable)
  - `phone` (text, not null — телефон в формате +7XXXXXXXXXX)
  - `form_type` (text, not null — какая форма отправила: quiz, project, callback)
  - `message` (text, nullable — название проекта / расчёт калькулятора и т.п.)
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `leads`.
- Grant INSERT (columns: name, phone, form_type, message) and SELECT to anon + authenticated —
  the landing has no sign-in, so visitors submit as `anon`.
- Policies: anyone can insert a lead; no public read/update/delete (SELECT grant exists only so
  the insert round-trip works; the SELECT policy is deny-by-default).
3. Notes
- Single-tenant, no auth. Leads are read back only by the company (service role / direct DB access).
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  phone text NOT NULL,
  form_type text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, form_type, message) ON leads TO anon, authenticated;
GRANT SELECT ON leads TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a lead" ON leads;
CREATE POLICY "Anyone can submit a lead"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Leads are not publicly readable" ON leads;
CREATE POLICY "Leads are not publicly readable"
ON leads FOR SELECT
TO anon, authenticated
USING (false);