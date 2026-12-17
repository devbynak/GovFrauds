-- Postgres schema (Neon). Not yet wired to the app: the app uses store/memory.js until a pg store is added.
-- No column holds an IP address, user agent or timestamp finer than a day for public submissions.
CREATE TABLE IF NOT EXISTS reports (
  ref            text PRIMARY KEY,
  received_day   date NOT NULL,
  category       text NOT NULL,
  office         text NOT NULL,
  state          text NOT NULL,
  severity       smallint NOT NULL CHECK (severity BETWEEN 1 AND 4),
  status         text NOT NULL DEFAULT 'open' CHECK (status IN ('open','awaiting_second','published','declined')),
  raw_text       text,            -- set to NULL on decision; encrypt at rest (see THREAT_MODEL)
  public_text    text,
  redactions     jsonb NOT NULL DEFAULT '[]',
  approvals      text[] NOT NULL DEFAULT '{}',
  clustered      boolean NOT NULL DEFAULT false,
  dupe_key       text,
  assigned_to    text
);
CREATE TABLE IF NOT EXISTS desk_users (
  email        text PRIMARY KEY,
  role         text NOT NULL CHECK (role IN ('admin','reviewer','partner')),
  totp_secret  text NOT NULL      -- encrypt at rest
);
CREATE TABLE IF NOT EXISTS audit_log (
  seq     bigint PRIMARY KEY,
  at      date NOT NULL,
  actor   text NOT NULL,
  action  text NOT NULL,
  subject text NOT NULL,
  prev    char(64) NOT NULL,
  hash    char(64) NOT NULL
);
-- Append only: block updates and deletes at the database level.
CREATE OR REPLACE FUNCTION audit_no_change() RETURNS trigger AS $$ BEGIN RAISE EXCEPTION 'audit_log is append only'; END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS audit_immutable ON audit_log;
CREATE TRIGGER audit_immutable BEFORE UPDATE OR DELETE ON audit_log FOR EACH ROW EXECUTE FUNCTION audit_no_change();
