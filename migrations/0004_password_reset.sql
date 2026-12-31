-- Password reset by emailed one-time code (run once, after 0001-0003).
-- One row per user (a new request replaces the old one). The code itself is never stored: code_hash is an HMAC of it.
CREATE TABLE password_resets (
  user_id    INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  code_hash  TEXT    NOT NULL,
  expires_at INTEGER NOT NULL,
  sent_at    INTEGER NOT NULL,
  sends      INTEGER NOT NULL DEFAULT 1,
  attempts   INTEGER NOT NULL DEFAULT 0
);
