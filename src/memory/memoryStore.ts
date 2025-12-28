import Database from "better-sqlite3";

export const db = new Database("memory.db");

db.exec(`
CREATE TABLE IF NOT EXISTS memories (
  id TEXT PRIMARY KEY,
  type TEXT,
  vendor TEXT,
  key TEXT,
  value TEXT,
  confidence REAL,
  updatedAt TEXT
);
`);