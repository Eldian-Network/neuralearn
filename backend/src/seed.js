require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const Topic = require('./models/Topic');
const seedTopics = require('./data/seedTopics');

async function seedDatabase({ force = false } = {}) {
  const existingCount = await Topic.countDocuments({ source: 'seeded' });
  if (existingCount >= seedTopics.length && !force) {
    console.log(`[Seed] Database already contains ${existingCount} seeded topics. Skipping auto-seed.`);
    return { inserted: 0, existing: existingCount };
  }

  let upserted = 0;
  for (const topic of seedTopics) {
    await Topic.updateOne(
      { slug: topic.slug },
      { $setOnInsert: topic },
      { upsert: true }
    );
    upserted += 1;
  }

  const total = await Topic.countDocuments();
  console.log(`[Seed] Processed ${upserted} curated topics. Total topics in MongoDB: ${total}`);
  return { inserted: upserted, total };
}

if (require.main === module) {
  const force = process.argv.includes('--force');
  connectDB()
    .then(() => seedDatabase({ force: true }))
    .then(() => mongoose.connection.close())
    .then(() => {
      console.log('[Seed] Done.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Seed] Failed:', err.message);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
