const express = require('express');
const router = express.Router();
const MockDataSource = require('../models/mockDataSource');

router.get('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const sources = MockDataSource.getAll(db);

    const result = sources.map(s => ({
      id: s.id,
      sourceType: s.sourceType,
      sourceName: s.sourceName,
      tableName: s.tableName,
      fields: s.schema,
      recordCount: s.records.length,
      sampleRecords: s.records.slice(0, 3),
      createdAt: s.createdAt,
    }));

    res.json({ data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch schema' });
  }
});

module.exports = router;
