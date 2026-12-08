-- Empty database schema for Nurse-Siftreq (no staff data).
-- Run once against the NEW, EMPTY nurse database only:
--   npx wrangler d1 execute nurse-siftreq-db --remote --file schema/0000_init.sql
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  pin_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id INTEGER NOT NULL,
  request_date TEXT NOT NULL,
  shift_code TEXT NOT NULL CHECK (shift_code IN ('H','O','N','A','Y','U','F','S','K')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(member_id, request_date),
  FOREIGN KEY(member_id) REFERENCES members(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_requests_date ON requests(request_date);
CREATE INDEX IF NOT EXISTS idx_requests_member_date ON requests(member_id, request_date);
CREATE TABLE IF NOT EXISTS member_name_migrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Default settings (change later in the admin screen).
INSERT OR IGNORE INTO settings(key, value) VALUES ('request_month', '2027-01');
INSERT OR IGNORE INTO settings(key, value) VALUES ('deadline', '2026-12-31');
INSERT OR IGNORE INTO settings(key, value) VALUES ('requests_open', '0');
INSERT OR IGNORE INTO settings(key, value) VALUES ('max_y_requests', '0');
INSERT OR IGNORE INTO settings(key, value) VALUES ('allowed_codes', 'Y,U,F,S,K');
INSERT OR IGNORE INTO settings(key, value) VALUES ('announcement', '');
