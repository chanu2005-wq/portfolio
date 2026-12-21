-- Migration: 001_create_contacts_table.sql
-- Creates the contacts table for storing contact form submissions.
-- Idempotent: uses IF NOT EXISTS / DO blocks to avoid failing on re-application.

CREATE TABLE IF NOT EXISTS contacts (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Index on email for lookups by submitter
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);

-- Index on created_at for time-based queries
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at);

-- Index on email_status for filtering by delivery status
CREATE INDEX IF NOT EXISTS idx_contacts_email_status ON contacts(email_status);

-- Constraint: email must contain an '@' character (basic validation)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'contacts_email_check'
  ) THEN
    ALTER TABLE contacts
      ADD CONSTRAINT contacts_email_check
      CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');
  END IF;
END $$;

-- Constraint: name must not be empty after trimming
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'contacts_name_non_empty'
  ) THEN
    ALTER TABLE contacts
      ADD CONSTRAINT contacts_name_non_empty
      CHECK (length(trim(name)) > 0);
  END IF;
END $$;

-- Constraint: message must not be empty after trimming
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'contacts_message_non_empty'
  ) THEN
    ALTER TABLE contacts
      ADD CONSTRAINT contacts_message_non_empty
      CHECK (length(trim(message)) > 0);
  END IF;
END $$;
