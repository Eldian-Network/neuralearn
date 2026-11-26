const express = require('express');
const Topic = require('../models/Topic');
const QueryLog = require('../models/QueryLog');
const { getDBStatus } = require('../config/db');
const { processTopicQuery, slugify } = require('../agents/orchestrator');

const router = express.Router();

// GET /api/health - Verify backend & local MongoDB connectivity
router.get('/health', async (req, res) => {
  try {
    const db = getDBStatus();
    const [topicCount, queryCount] = db.connected
      ? await Promise.all([Topic.countDocuments(), QueryLog.countDocuments()])
      : [0, 0];

    res.json({
      status: db.connected ? 'ok' : 'degraded',
      service: 'NeuraLearn AI Backend (Demo)',
      domain: process.env.PUBLIC_DOMAIN || 'neuralearn.eldian-network.tech',
      serverIp: process.env.PUBLIC_SERVER_IP || '141.94.175.194',
      port: Number(process.env.PORT || 5000),
      database: db,
      stats: {
        topicsInDb: topicCount,
        queriesProcessed: queryCount,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST /api/topics/process (and /api/query alias) - Main multi-agent topic processing endpoint
async function handleTopicProcess(req, res) {
  try {
    const rawQuery = req.body?.query || req.body?.topic || req.body?.question || '';
    if (typeof rawQuery !== 'string' || !rawQuery.trim()) {
      return res.status(400).json({
        error: 'Missing required field: provide "query" (or "topic") as a non-empty string.',
        example: { query: 'Explain deadlock in operating systems', level: 'intermediate' },
      });
    }

    const level = req.body?.level || req.body?.complexity || undefined;
    const saveGenerated = req.body?.saveGenerated !== false;
    const clientIp = req.ip || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';

    const result = await processTopicQuery({
      query: rawQuery.trim(),
      level,
      clientIp: String(clientIp),
      saveGenerated,
    });

    return res.status(200).json(result);
  } catch (err) {
    console.error('[API] Error processing topic:', err);
    return res.status(500).json({
      error: 'Failed to process topic request',
      details: err.message,
    });
  }
}

router.post('/topics/process', handleTopicProcess);
router.post('/query', handleTopicProcess);

// GET /api/topics - List topics stored in local MongoDB
router.get('/topics', async (req, res) => {
  try {
    const { subject, search, limit = 50 } = req.query;
    const filter = {};
    if (subject) filter.subject = new RegExp(String(subject), 'i');
    if (search) {
      const regex = new RegExp(String(search), 'i');
      filter.$or = [{ title: regex }, { subject: regex }, { keywords: regex }];
    }

    const topics = await Topic.find(filter)
      .sort({ hitCount: -1, createdAt: -1 })
      .limit(Math.min(100, Number(limit) || 50))
      .select('slug title subject difficulty source hitCount summary.headline createdAt')
      .lean();

    res.json({ count: topics.length, topics });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/topics/:slug - Fetch a specific topic document
router.get('/topics/:slug', async (req, res) => {
  try {
    const topic = await Topic.findOne({ slug: req.params.slug.toLowerCase() }).lean();
    if (!topic) {
      return res.status(404).json({ error: `Topic "${req.params.slug}" not found` });
    }
    res.json(topic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/topics - Add a custom topic directly to MongoDB
router.post('/topics', async (req, res) => {
  try {
    const { title, subject = 'General Studies', keywords = [], difficulty = 'intermediate', videos = [], summary, explanation } = req.body || {};
    if (!title || !summary?.headline || !explanation?.overview) {
      return res.status(400).json({
        error: 'Required fields: title, summary.headline, explanation.overview',
      });
    }

    const slug = slugify(req.body.slug || title);
    const created = await Topic.create({
      slug,
      title,
      subject,
      keywords: Array.isArray(keywords) && keywords.length ? keywords : [slug],
      difficulty,
      videos,
      summary,
      explanation,
      source: 'custom',
    });

    res.status(201).json(created);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A topic with this slug already exists.' });
    }
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/topics/:slug - Remove a topic from MongoDB
router.delete('/topics/:slug', async (req, res) => {
  try {
    const deleted = await Topic.findOneAndDelete({ slug: req.params.slug.toLowerCase() });
    if (!deleted) {
      return res.status(404).json({ error: `Topic "${req.params.slug}" not found` });
    }
    res.json({ deleted: true, slug: deleted.slug });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/history - Recent student topic requests & multi-agent traces
router.get('/history', async (req, res) => {
  try {
    const limit = Math.min(100, Number(req.query.limit) || 20);
    const logs = await QueryLog.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json({ count: logs.length, history: logs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
