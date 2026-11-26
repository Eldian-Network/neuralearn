require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./config/db');
const { seedDatabase } = require('./seed');
const apiRoutes = require('./routes/api');

const app = express();

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 5000);
const PUBLIC_DOMAIN = process.env.PUBLIC_DOMAIN || 'neuralearn.eldian-network.tech';
const PUBLIC_SERVER_IP = process.env.PUBLIC_SERVER_IP || '141.94.175.194';

// Trust reverse proxy headers when routed behind Nginx on 141.94.175.194
app.set('trust proxy', true);

// Configure CORS (open by default for demo; configurable via CORS_ORIGINS)
const corsOrigins = process.env.CORS_ORIGINS || '*';
app.use(
  cors({
    origin: corsOrigins === '*' ? true : corsOrigins.split(',').map((s) => s.trim()),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// API Routes
app.use('/api', apiRoutes);

// Serve the NeuraLearn multi-page frontend from project root
const frontendDir = path.resolve(__dirname, '..', '..');
app.use(express.static(frontendDir));

const pageMap = {
  '/': 'index.html',
  '/studio': 'studio.html',
  '/architecture': 'architecture.html',
  '/knowledge': 'knowledge.html',
  '/history': 'history.html',
  '/admin': 'admin.html',
};
Object.entries(pageMap).forEach(([route, file]) => {
  app.get(route, (req, res) => res.sendFile(path.join(frontendDir, file)));
});

// 404 handler for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    availableEndpoints: [
      'GET  /api/health',
      'POST /api/topics/process',
      'POST /api/query',
      'GET  /api/topics',
      'GET  /api/topics/:slug',
      'POST /api/topics',
      'GET  /api/history',
    ],
  });
});

async function startServer() {
  try {
    await connectDB();

    if (String(process.env.AUTO_SEED || 'true').toLowerCase() === 'true') {
      await seedDatabase({ force: false });
    }

    const server = app.listen(PORT, HOST, () => {
      console.log('======================================================');
      console.log('  NeuraLearn AI - Demonstration Backend Running');
      console.log(`  Domain     : https://${PUBLIC_DOMAIN}`);
      console.log(`  Public IP  : http://${PUBLIC_SERVER_IP}:${PORT}`);
      console.log(`  Local URL  : http://127.0.0.1:${PORT}`);
      console.log(`  API Health : https://${PUBLIC_DOMAIN}/api/health`);
      console.log(`  Process API: POST https://${PUBLIC_DOMAIN}/api/topics/process`);
      console.log('======================================================');
    });

    const shutdown = () => {
      console.log('\n[Server] Shutting down gracefully...');
      server.close(() => process.exit(0));
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('[Server] Startup failed:', err.message);
    process.exit(1);
  }
}

startServer();
