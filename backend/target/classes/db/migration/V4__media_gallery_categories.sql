-- Shared Campus Highlights + Photo Gallery metadata.
-- Hibernate runs with ddl-auto=update, so these columns are also added
-- automatically at startup; this script documents the schema for fresh DBs
-- when Flyway is enabled.
ALTER TABLE media_gallery ADD COLUMN IF NOT EXISTS badge VARCHAR(100);
ALTER TABLE media_gallery ADD COLUMN IF NOT EXISTS display_order INT DEFAULT 0 NOT NULL;
ALTER TABLE media_gallery ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE NOT NULL;

UPDATE media_gallery SET badge = category WHERE badge IS NULL OR badge = '';
UPDATE media_gallery SET display_order = 0 WHERE display_order IS NULL;
UPDATE media_gallery SET is_active = TRUE WHERE is_active IS NULL;
