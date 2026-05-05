function parseRow(row) {
  return {
    id: row.id,
    sourceType: row.source_type,
    sourceName: row.source_name,
    tableName: row.table_name,
    schema: JSON.parse(row.schema_json || '[]'),
    records: JSON.parse(row.records_json || '[]'),
    createdAt: row.created_at,
  };
}

function getAll(db) {
  return db.prepare('SELECT * FROM mock_data_sources ORDER BY source_name').all().map(parseRow);
}

function getById(db, id) {
  const row = db.prepare('SELECT * FROM mock_data_sources WHERE id = ?').get(id);
  return row ? parseRow(row) : null;
}

module.exports = { getAll, getById };
