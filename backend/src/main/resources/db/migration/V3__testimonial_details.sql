-- Adds the remaining editable testimonial fields used by the admin CMS.
-- (Flyway is currently disabled; Hibernate ddl-auto=update adds these columns too.)
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS batch VARCHAR(100);
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS rating INT DEFAULT 5;
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS video_url VARCHAR(500);
