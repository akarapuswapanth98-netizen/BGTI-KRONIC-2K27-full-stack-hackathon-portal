'use strict';

/**
 * Database bootstrap for BGTI KRONIC 2K27.
 *
 * Uses Node's built-in `node:sqlite` (Node >= 22.5) so the portal has a real
 * relational database with zero native dependencies and zero hosting cost.
 */

const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const ROOT_DIR = path.resolve(__dirname, '..');

function resolveDatabasePath() {
  const raw = String(process.env.DATABASE_URL || '').trim();
  const dataDir = process.env.DATA_DIR
    ? path.resolve(ROOT_DIR, process.env.DATA_DIR)
    : path.join(ROOT_DIR, 'data');
  const fallback = path.join(dataDir, 'kronic.db');

  if (!raw) return fallback;

  if (raw.startsWith('file:')) {
    const filePart = raw.slice(5).split('?')[0];
    if (!filePart) return fallback;
    const winAbsolute = /^[A-Za-z]:[\\/]/.test(filePart) || filePart.startsWith('\\\\');
    return path.isAbsolute(filePart) || winAbsolute
      ? path.normalize(filePart)
      : path.resolve(ROOT_DIR, filePart);
  }

  if (/^postgres(ql)?:\/\//i.test(raw)) {
    console.warn(
      '[db] DATABASE_URL is a PostgreSQL URL, but this build uses the embedded SQLite database. ' +
      'Falling back to: ' + fallback
    );
    return fallback;
  }

  return path.resolve(ROOT_DIR, raw);
}

const dbPath = resolveDatabasePath();
const uploadDir = process.env.UPLOAD_DIR
  ? path.resolve(ROOT_DIR, process.env.UPLOAD_DIR)
  : path.join(ROOT_DIR, 'storage', 'uploads');

fs.mkdirSync(path.dirname(dbPath), { recursive: true });
fs.mkdirSync(uploadDir, { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id              TEXT PRIMARY KEY,
    team_name       TEXT NOT NULL,
    college_name    TEXT NOT NULL,
    theme           TEXT NOT NULL,
    problem_id      TEXT,
    problem_title   TEXT NOT NULL,
    team_size       INTEGER NOT NULL CHECK (team_size BETWEEN 2 AND 4),
    leader_name     TEXT NOT NULL,
    leader_email    TEXT NOT NULL,
    leader_phone    TEXT NOT NULL,
    members         TEXT NOT NULL DEFAULT '[]',
    fee_amount      INTEGER NOT NULL DEFAULT 600,
    utr_id          TEXT NOT NULL UNIQUE CHECK (length(utr_id) = 12),
    screenshot_url  TEXT,
    payment_status  TEXT NOT NULL DEFAULT 'Pending Verification'
                    CHECK (payment_status IN ('Pending Verification', 'Verified', 'Rejected')),
    checked_in      INTEGER NOT NULL DEFAULT 0 CHECK (checked_in IN (0, 1)),
    is_test         INTEGER NOT NULL DEFAULT 0 CHECK (is_test IN (0, 1)),
    created_at      TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON registrations (created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_registrations_status ON registrations (payment_status);

  CREATE TABLE IF NOT EXISTS announcements (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    message     TEXT NOT NULL,
    posted_by   TEXT NOT NULL DEFAULT 'Organizer',
    created_at  TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS mentor_tickets (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    team_name     TEXT NOT NULL,
    table_number  TEXT NOT NULL,
    category      TEXT NOT NULL
                  CHECK (category IN ('AI/ML', 'Backend', 'Frontend / UI', 'IoT / Hardware', 'Pitch')),
    issue         TEXT NOT NULL,
    status        TEXT NOT NULL DEFAULT 'Open'
                  CHECK (status IN ('Open', 'Claimed', 'Resolved')),
    claimed_by    TEXT,
    created_at    TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS submissions (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    registration_id  TEXT NOT NULL UNIQUE REFERENCES registrations (id) ON DELETE CASCADE,
    github_url       TEXT NOT NULL,
    demo_url         TEXT,
    tech_stack       TEXT NOT NULL,
    pitch_summary    TEXT NOT NULL,
    submitted_at     TEXT NOT NULL,
    updated_at       TEXT
  );

  CREATE TABLE IF NOT EXISTS judging_scores (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    submission_id INTEGER NOT NULL REFERENCES submissions (id) ON DELETE CASCADE,
    judge_name    TEXT NOT NULL COLLATE NOCASE,
    innovation    INTEGER NOT NULL CHECK (innovation BETWEEN 0 AND 30),
    execution     INTEGER NOT NULL CHECK (execution BETWEEN 0 AND 30),
    ui_ux         INTEGER NOT NULL CHECK (ui_ux BETWEEN 0 AND 20),
    impact        INTEGER NOT NULL CHECK (impact BETWEEN 0 AND 20),
    total_score   INTEGER NOT NULL CHECK (total_score BETWEEN 0 AND 100),
    created_at    TEXT NOT NULL,
    UNIQUE (submission_id, judge_name)
  );

  CREATE INDEX IF NOT EXISTS idx_scores_submission ON judging_scores (submission_id);

  CREATE TABLE IF NOT EXISTS admins (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    username       TEXT NOT NULL UNIQUE,
    password_hash  TEXT NOT NULL,
    role           TEXT NOT NULL DEFAULT 'admin',
    created_at     TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS email_outbox (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    to_email    TEXT NOT NULL,
    subject     TEXT NOT NULL,
    html        TEXT,
    text        TEXT,
    status      TEXT NOT NULL DEFAULT 'logged',
    provider    TEXT,
    error       TEXT,
    created_at  TEXT NOT NULL
  );
`);

module.exports = {
  db,
  dbPath,
  uploadDir,
  rootDir: ROOT_DIR
};
