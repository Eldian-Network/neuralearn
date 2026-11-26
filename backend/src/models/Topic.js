const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    channel: { type: String, default: 'Curated Educational Channel' },
    duration: { type: String, default: '10:00' },
    url: { type: String, required: true },
    relevanceScore: { type: Number, default: 0.92 },
  },
  { _id: false }
);

const StepSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    title: { type: String, required: true },
    detail: { type: String, required: true },
  },
  { _id: false }
);

const TopicSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true, index: true },
    keywords: [{ type: String, lowercase: true, trim: true }],
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    videos: [VideoSchema],
    summary: {
      headline: { type: String, required: true },
      bullets: [{ type: String }],
      examTip: { type: String, default: '' },
    },
    explanation: {
      overview: { type: String, required: true },
      steps: [StepSchema],
      example: { type: String, default: '' },
      keyTakeaways: [{ type: String }],
      sourceUrl: { type: String, default: '' },
      sourceName: { type: String, default: '' },
    },
    source: {
      type: String,
      enum: ['seeded', 'web', 'generated', 'custom'],
      default: 'seeded',
    },
    hitCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

TopicSchema.index({ keywords: 1 });
TopicSchema.index({ title: 'text', subject: 'text', keywords: 'text' });

module.exports = mongoose.model('Topic', TopicSchema);
