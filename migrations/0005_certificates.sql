-- Certificates (run once, after 0001-0004). Adds two tables; existing data is not changed.
-- cert_results: best SERVER-GRADED score per user, level and test (0-9 regular, 10 listening, 11 speaking).
CREATE TABLE IF NOT EXISTS cert_results (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  level TEXT NOT NULL, test INTEGER NOT NULL,
  score INTEGER NOT NULL, total INTEGER NOT NULL, ts INTEGER NOT NULL,
  PRIMARY KEY (user_id, level, test)
);
CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  level TEXT NOT NULL, name TEXT NOT NULL, issued_at INTEGER NOT NULL,
  UNIQUE (user_id, level)
);
