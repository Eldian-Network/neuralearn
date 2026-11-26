const mongoose = require('mongoose');

const AgentStepSchema = new mongoose.Schema(
  {
    agent: { type: String, required: true },
    role: { type: String, required: true },
    status: { type: String, enum: ['completed', 'fallback'], default: 'completed' },
    durationMs: { type: Number, required: true },
    note: { type: String, default: '' },
  },
  { _id: false }
);

const QueryLogSchema = new mongoose.Schema(
  {
    query: { type: String, required: true, trim: true },
    normalizedQuery: { type: String, required: true, lowercase: true, trim: true },
    detectedSubject: { type: String, default: 'General Studies' },
    detectedIntent: { type: String, default: 'explain' },
    complexity: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    matchType: {
      type: String,
      enum: ['exact', 'keyword', 'web', 'synthesized'],
      default: 'synthesized',
    },
    confidence: { type: Number, default: 0.75 },
    matchedTopicSlug: { type: String, default: null },
    matchedTopicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', default: null },
    agentTrace: [AgentStepSchema],
    totalLatencyMs: { type: Number, default: 0 },
    clientIp: { type: String, default: '' },
    responseSnapshot: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

QueryLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('QueryLog', QueryLogSchema);
