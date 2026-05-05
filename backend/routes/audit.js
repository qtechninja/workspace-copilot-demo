const express = require('express');
const router = express.Router();
const QueryLog = require('../models/queryLog');

router.get('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const feedback = req.query.feedback;

    const result = QueryLog.getAll(db, { page, limit, feedback });
    res.json({ data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

router.patch('/:id/feedback', (req, res) => {
  try {
    const db = req.app.locals.db;
    const id = parseInt(req.params.id);

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }

    const { feedback } = req.body;
    if (!['correct', 'wrong'].includes(feedback)) {
      return res.status(400).json({ error: 'feedback must be "correct" or "wrong"' });
    }

    const log = QueryLog.getById(db, id);
    if (!log) return res.status(404).json({ error: 'Query log not found' });

    const updated = QueryLog.updateFeedback(db, id, feedback);
    res.json({ data: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update feedback' });
  }
});

module.exports = router;
