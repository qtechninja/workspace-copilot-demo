const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const today = new Date().toISOString().split('T')[0];

    const totalQueries = db.prepare('SELECT COUNT(*) as count FROM query_logs').get().count;
    const todayQueries = db.prepare(
      "SELECT COUNT(*) as count FROM query_logs WHERE date(created_at) = ?"
    ).get(today).count;

    const todayCost = db.prepare(
      "SELECT COALESCE(SUM(token_cost_usd), 0) as total FROM query_logs WHERE date(created_at) = ?"
    ).get(today).total;

    const totalCost = db.prepare(
      'SELECT COALESCE(SUM(token_cost_usd), 0) as total FROM query_logs'
    ).get().total;

    const avgLatency = db.prepare(
      'SELECT COALESCE(AVG(latency_ms), 0) as avg FROM query_logs'
    ).get().avg;

    const correct = db.prepare("SELECT COUNT(*) as count FROM query_logs WHERE feedback = 'correct'").get().count;
    const wrong = db.prepare("SELECT COUNT(*) as count FROM query_logs WHERE feedback = 'wrong'").get().count;
    const rated = correct + wrong;
    const accuracyRate = rated > 0 ? Math.round((correct / rated) * 100) : null;

    const dailyRows = db.prepare(`
      SELECT date(created_at) as day, COUNT(*) as queries, SUM(token_cost_usd) as cost
      FROM query_logs
      WHERE created_at >= datetime('now', '-7 days')
      GROUP BY date(created_at)
      ORDER BY day ASC
    `).all();

    const topSources = db.prepare(`
      SELECT data_sources_hit, COUNT(*) as count
      FROM query_logs
      GROUP BY data_sources_hit
      ORDER BY count DESC
      LIMIT 10
    `).all();

    const sourceCounts = {};
    topSources.forEach(row => {
      const sources = JSON.parse(row.data_sources_hit || '[]');
      sources.forEach(s => {
        sourceCounts[s] = (sourceCounts[s] || 0) + row.count;
      });
    });
    const topSourcesList = Object.entries(sourceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({ name, count }));

    res.json({
      data: {
        totalQueries,
        todayQueries,
        todayCost: parseFloat(todayCost.toFixed(4)),
        totalCost: parseFloat(totalCost.toFixed(4)),
        avgLatencyMs: Math.round(avgLatency),
        accuracyRate,
        feedbackCounts: { correct, wrong, unrated: totalQueries - rated },
        dailyActivity: dailyRows.map(r => ({
          day: r.day,
          queries: r.queries,
          cost: parseFloat((r.cost || 0).toFixed(4)),
        })),
        topSources: topSourcesList,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
