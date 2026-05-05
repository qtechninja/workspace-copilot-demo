function parseRow(row) {
  return {
    id: row.id,
    question: row.question,
    dataSourcesHit: JSON.parse(row.data_sources_hit || '[]'),
    answerText: row.answer_text,
    sourceLinks: JSON.parse(row.source_links || '[]'),
    latencyMs: row.latency_ms,
    inputTokens: row.input_tokens,
    outputTokens: row.output_tokens,
    tokenCostUsd: row.token_cost_usd,
    feedback: row.feedback,
    createdAt: row.created_at,
  };
}

function getAll(db, { page = 1, limit = 20, feedback } = {}) {
  const offset = (page - 1) * limit;
  let where = '';
  const params = [];

  if (feedback === 'correct' || feedback === 'wrong') {
    where = 'WHERE feedback = ?';
    params.push(feedback);
  } else if (feedback === 'unrated') {
    where = 'WHERE feedback IS NULL';
  }

  const rows = db
    .prepare(`SELECT * FROM query_logs ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
    .all(...params, limit, offset);

  const { count } = db.prepare(`SELECT COUNT(*) as count FROM query_logs ${where}`).get(...params);

  return { rows: rows.map(parseRow), total: count, page, limit, pages: Math.ceil(count / limit) };
}

function getById(db, id) {
  const row = db.prepare('SELECT * FROM query_logs WHERE id = ?').get(id);
  return row ? parseRow(row) : null;
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO query_logs
      (question, data_sources_hit, answer_text, source_links, latency_ms, input_tokens, output_tokens, token_cost_usd, feedback, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.question,
    JSON.stringify(data.dataSourcesHit || []),
    data.answerText,
    JSON.stringify(data.sourceLinks || []),
    data.latencyMs || 0,
    data.inputTokens || 0,
    data.outputTokens || 0,
    data.tokenCostUsd || 0,
    data.feedback || null,
    data.createdAt || new Date().toISOString(),
  );
  return getById(db, result.lastInsertRowid);
}

function updateFeedback(db, id, feedback) {
  db.prepare('UPDATE query_logs SET feedback = ? WHERE id = ?').run(feedback, id);
  return getById(db, id);
}

module.exports = { getAll, getById, create, updateFeedback };
