-- Course detail fields managed from the admin panel.
-- Hibernate runs with ddl-auto=update so these are also created automatically,
-- but this migration keeps the canonical schema in sync for fresh databases.
ALTER TABLE courses ADD COLUMN IF NOT EXISTS dept VARCHAR(60);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS college_code VARCHAR(40);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS per_semester_fee NUMERIC(10, 2);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS tour_fee NUMERIC(10, 2) DEFAULT 0.00;
ALTER TABLE courses ADD COLUMN IF NOT EXISTS tour_note VARCHAR(255);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS tagline VARCHAR(255);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS postcard_image_url VARCHAR(500);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS career_scope_json TEXT;
ALTER TABLE courses ADD COLUMN IF NOT EXISTS highlights_json TEXT;
