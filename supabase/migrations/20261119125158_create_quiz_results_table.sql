/*
# Create quiz_results table (single-tenant, no auth)

EDU HUB is a public educational website with no sign-in. Quiz attempts
are stored so visitors can see aggregate statistics and recent activity.

1. New Tables
- `quiz_results`
  - `id` (uuid, primary key)
  - `quiz_id` (text, identifies which quiz was taken, e.g. "science-basics")
  - `quiz_title` (text, human-readable quiz title in English)
  - `score` (integer, number of correct answers)
  - `total` (integer, total number of questions)
  - `taker_name` (text, optional name the visitor entered)
  - `created_at` (timestamp, when the attempt was made)
2. Security
- Enable RLS on `quiz_results`.
- Grant CRUD to `anon` + `authenticated` so the Data API can reach the table.
- Allow anon + authenticated CRUD because the data is intentionally public/shared.
*/

CREATE TABLE IF NOT EXISTS quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id text NOT NULL,
  quiz_title text NOT NULL,
  score integer NOT NULL,
  total integer NOT NULL,
  taker_name text DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON quiz_results TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_quiz_results" ON quiz_results;
CREATE POLICY "anon_select_quiz_results" ON quiz_results FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_quiz_results" ON quiz_results;
CREATE POLICY "anon_insert_quiz_results" ON quiz_results FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_quiz_results" ON quiz_results;
CREATE POLICY "anon_update_quiz_results" ON quiz_results FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_quiz_results" ON quiz_results;
CREATE POLICY "anon_delete_quiz_results" ON quiz_results FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_quiz_results_quiz_id ON quiz_results(quiz_id);
CREATE INDEX IF NOT EXISTS idx_quiz_results_created_at ON quiz_results(created_at DESC);
