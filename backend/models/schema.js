function createTables(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS mock_data_sources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source_type TEXT NOT NULL,
      source_name TEXT NOT NULL,
      table_name TEXT NOT NULL UNIQUE,
      schema_json TEXT NOT NULL DEFAULT '[]',
      records_json TEXT NOT NULL DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS query_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      data_sources_hit TEXT NOT NULL DEFAULT '[]',
      answer_text TEXT NOT NULL,
      source_links TEXT NOT NULL DEFAULT '[]',
      latency_ms INTEGER NOT NULL DEFAULT 0,
      input_tokens INTEGER NOT NULL DEFAULT 0,
      output_tokens INTEGER NOT NULL DEFAULT 0,
      token_cost_usd REAL NOT NULL DEFAULT 0.0,
      feedback TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

module.exports = { createTables };
