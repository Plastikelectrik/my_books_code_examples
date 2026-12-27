CREATE TABLE monitors (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  interval_sec INTEGER NOT NULL
    CHECK (interval_sec BETWEEN 30 AND 3600),
  next_check_at INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX monitors_due ON monitors (next_check_at);

CREATE TABLE checks (
  id INTEGER PRIMARY KEY,
  monitor_id INTEGER NOT NULL
    REFERENCES monitors (id) ON DELETE CASCADE,
  checked_at INTEGER NOT NULL,
  ok INTEGER NOT NULL CHECK (ok IN (0, 1)),
  status_code INTEGER,
  latency_ms INTEGER NOT NULL,
  reason TEXT
) STRICT;

CREATE INDEX checks_by_monitor
  ON checks (monitor_id, checked_at DESC);

CREATE TABLE incidents (
  id INTEGER PRIMARY KEY,
  monitor_id INTEGER NOT NULL
    REFERENCES monitors (id) ON DELETE CASCADE,
  started_at INTEGER NOT NULL,
  ended_at INTEGER,
  reason TEXT NOT NULL
) STRICT;

-- At most one open incident per monitor
CREATE UNIQUE INDEX one_open_incident
  ON incidents (monitor_id) WHERE ended_at IS NULL;
