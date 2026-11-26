const Topic = require('../models/Topic');
const QueryLog = require('../models/QueryLog');
const { fetchLiveWebKnowledge } = require('./webResearcher');

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'of', 'to', 'for',
  'and', 'or', 'what', 'how', 'why', 'explain', 'tell', 'me', 'about', 'define',
  'derive', 'describe', 'give', 'summarize', 'summary', 'with', 'example', 'does',
  'do', 'can', 'you', 'please', 'help', 'understand', 'topic', 'concept', 'question',
  'notes', 'video', 'videos', 'study', 'learn', 'vs', 'versus', 'difference', 'between',
]);

const SUBJECT_HINTS = [
  { subject: 'Operating Systems', terms: ['os', 'operating', 'deadlock', 'process', 'thread', 'scheduling', 'paging', 'semaphore', 'mutex', 'memory', 'kernel', 'cpu', 'virtual', 'thrashing', 'fork'] },
  { subject: 'DBMS', terms: ['dbms', 'sql', 'database', 'normalization', 'acid', 'transaction', 'index', 'btree', 'b+', 'join', 'schema', 'mongodb', 'nosql', 'key', 'table', 'query', 'er'] },
  { subject: 'Data Structures', terms: ['dsa', 'tree', 'graph', 'bst', 'avl', 'bfs', 'dfs', 'dp', 'dynamic', 'sort', 'sorting', 'linked', 'stack', 'queue', 'heap', 'hash', 'array', 'recursion', 'algorithm', 'complexity'] },
  { subject: 'Computer Networks', terms: ['network', 'osi', 'tcp', 'udp', 'ip', 'http', 'https', 'dns', 'routing', 'subnet', 'packet', 'socket', 'handshake', 'firewall', 'protocol', 'mac', 'ethernet', 'arp'] },
  { subject: 'Machine Learning', terms: ['ml', 'ai', 'machine', 'learning', 'neural', 'gradient', 'backprop', 'backpropagation', 'regression', 'classification', 'overfitting', 'underfitting', 'transformer', 'llm', 'cnn', 'rnn', 'kmeans', 'svm', 'decision'] },
  { subject: 'Thermodynamics', terms: ['thermo', 'thermodynamics', 'entropy', 'enthalpy', 'bernoulli', 'fluid', 'heat', 'carnot', 'pressure', 'energy', 'physics', 'mechanics', 'kinematics'] },
  { subject: 'Signals and Systems', terms: ['signal', 'fourier', 'fft', 'dft', 'laplace', 'sampling', 'nyquist', 'convolution', 'filter', 'frequency', 'spectrum', 'z-transform'] },
  { subject: 'Engineering Mathematics', terms: ['math', 'matrix', 'eigen', 'eigenvalue', 'eigenvector', 'calculus', 'integral', 'derivative', 'differential', 'probability', 'bayes', 'vector', 'linear', 'algebra'] },
  { subject: 'Web & Cloud Engineering', terms: ['react', 'node', 'express', 'api', 'rest', 'docker', 'kubernetes', 'cloud', 'microservice', 'html', 'css', 'javascript', 'backend', 'frontend', 'jwt', 'auth'] },
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 72) || 'general-topic';
}

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function extractCoreTopic(query) {
  let cleaned = String(query || '').trim();
  const isHowWork = /^how\s+(does|do)\s+/i.test(cleaned);
  cleaned = cleaned
    .replace(/^(please\s+)?(can you\s+)?(explain|describe|define|derive|summarize|teach me|tell me about|what is|what are|how does|how do|why is|give notes on|help me understand)\s+/i, '')
    .replace(/\?+$/g, '')
    .trim();
  if (isHowWork) {
    cleaned = cleaned.replace(/\s+work$/i, '').trim();
  }

  if (!cleaned) cleaned = String(query || '').trim();
  return cleaned
    .split(/\s+/)
    .map((w) => (w.length <= 3 && w === w.toUpperCase() ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholeWordOrPhrase(text, phrase) {
  const re = new RegExp(`(^|[^a-z0-9+#])${escapeRegExp(phrase)}($|[^a-z0-9+#])`, 'i');
  return re.test(text);
}

function detectIntent(query) {
  const q = query.toLowerCase();
  if (/\b(derive|derivation|proof|prove)\b/.test(q)) return 'derive';
  if (/\b(vs|versus|compare|difference|differentiate)\b/.test(q)) return 'compare';
  if (/\b(define|definition|what is|what are)\b/.test(q)) return 'define';
  if (/\b(summarize|summary|short notes|revision|quick)\b/.test(q)) return 'summarize';
  if (/\b(how|working|work|steps|algorithm)\b/.test(q)) return 'process';
  return 'explain';
}

function detectSubject(query, tokens) {
  const qLower = query.toLowerCase();
  const tokenSet = new Set(tokens);
  let best = { subject: 'Computer Science & Engineering', score: 0 };

  for (const group of SUBJECT_HINTS) {
    let score = 0;
    for (const term of group.terms) {
      if (tokenSet.has(term)) score += 3;
      else if (term.length >= 4 && hasWholeWordOrPhrase(qLower, term)) score += 2;
    }
    if (score > best.score) {
      best = { subject: group.subject, score };
    }
  }
  return best.subject;
}

function detectComplexity(query, requestedLevel) {
  if (['beginner', 'intermediate', 'advanced'].includes(requestedLevel)) {
    return requestedLevel;
  }
  const q = query.toLowerCase();
  if (/\b(basic|basics|beginner|simple|intro|introduction|eli5)\b/.test(q)) return 'beginner';
  if (/\b(advanced|deep|derive|proof|optimization|architecture|mathematical)\b/.test(q)) return 'advanced';
  return 'intermediate';
}

async function findBestTopicMatch(query, tokens) {
  const normalized = query.toLowerCase().trim();
  const qSlug = slugify(extractCoreTopic(query));
  const tokenSet = new Set(tokens);

  const allTopics = await Topic.find({}).lean();
  let bestTopic = null;
  let bestScore = 0;
  let matchType = 'synthesized';

  for (const topic of allTopics) {
    let score = 0;
    const titleLower = topic.title.toLowerCase();
    const subjectLower = topic.subject.toLowerCase();

    if (topic.slug === qSlug || titleLower === normalized) {
      return { topic, score: 100, matchType: 'exact', confidence: 0.99 };
    }

    if (hasWholeWordOrPhrase(normalized, titleLower) || (normalized.length >= 4 && titleLower.includes(normalized))) {
      score += 18;
    }

    const kwSet = new Set((topic.keywords || []).map((k) => k.toLowerCase()));
    for (const kw of kwSet) {
      if (kw.includes(' ')) {
        if (hasWholeWordOrPhrase(normalized, kw)) score += 10;
      } else if (tokenSet.has(kw) || (kw.length >= 4 && hasWholeWordOrPhrase(normalized, kw))) {
        score += 6;
      }
    }

    const titleTokens = new Set(tokenize(titleLower));
    for (const tok of tokens) {
      if (titleTokens.has(tok)) score += 4;
      if (tok.length >= 4 && hasWholeWordOrPhrase(subjectLower, tok)) score += 1.5;
    }

    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore >= 6) {
    const confidence = Math.min(0.97, Number((0.62 + bestScore / 40).toFixed(2)));
    matchType = bestScore >= 18 ? 'exact' : 'keyword';
    return { topic: bestTopic, score: bestScore, matchType, confidence };
  }

  return { topic: null, score: 0, matchType: 'synthesized', confidence: 0.72 };
}

function buildDynamicVideos(coreTopic, subject) {
  const encodedMain = encodeURIComponent(`${coreTopic} ${subject} explained`);
  const encodedQuick = encodeURIComponent(`${coreTopic} tutorial examples`);
  return [
    {
      title: `${coreTopic} — Complete Visual Walkthrough`,
      channel: 'NeuraLearn Curated Feed (YouTube Search)',
      duration: '12:15',
      url: `https://www.youtube.com/results?search_query=${encodedMain}`,
      relevanceScore: 0.88,
    },
    {
      title: `${coreTopic} with Practical Examples & Exam Questions`,
      channel: 'Engineering Lectures Curated',
      duration: '09:40',
      url: `https://www.youtube.com/results?search_query=${encodedQuick}`,
      relevanceScore: 0.83,
    },
  ];
}

function buildDynamicSummary(coreTopic, subject, intent) {
  const intentHeadline = {
    derive: `Key Derivation Outline: ${coreTopic}`,
    compare: `Quick Comparison Brief: ${coreTopic}`,
    define: `${coreTopic} — Core Definition`,
    summarize: `${coreTopic} in 3 Exam Points`,
    process: `How ${coreTopic} Works`,
    explain: `${coreTopic} — Concise Summary`,
  }[intent] || `${coreTopic} — Concise Summary`;

  return {
    headline: intentHeadline,
    bullets: [
      `${coreTopic} is an important concept in ${subject} that structures how systems or problems in this domain behave.`,
      `Focus on its core definition, underlying rules/mechanisms, and the main trade-offs or constraints involved.`,
      `Review a concrete worked example and standard edge cases to apply ${coreTopic} confidently in exams or projects.`,
    ],
    examTip: `In exams, start with a clear one-line definition of ${coreTopic}, sketch a small diagram or formula, and close with one real-world application.`,
  };
}

function buildDynamicExplanation(coreTopic, subject, complexity, intent) {
  const depthNote = {
    beginner: 'Presented in plain language with intuition first and minimal jargon.',
    intermediate: 'Balanced conceptual breakdown covering mechanics, structure, and practical usage.',
    advanced: 'In-depth analytical walkthrough emphasizing design trade-offs, edge cases, and formal reasoning.',
  }[complexity];

  const step4Title = intent === 'compare'
    ? 'Compare Trade-Offs & Selection Criteria'
    : intent === 'derive'
      ? 'Verify Boundary Conditions & Final Form'
      : 'Apply to a Real-World Scenario';

  return {
    overview: `${coreTopic} (${subject}) explained at the ${complexity} level. ${depthNote}`,
    steps: [
      {
        stepNumber: 1,
        title: `Understand the Core Idea of ${coreTopic}`,
        detail: `Start by identifying what problem ${coreTopic} solves within ${subject} and what inputs, components, or assumptions it depends on.`,
      },
      {
        stepNumber: 2,
        title: 'Break Down the Mechanism',
        detail: `Trace how the key components of ${coreTopic} interact step by step, paying close attention to ordering, rules, or equations.`,
      },
      {
        stepNumber: 3,
        title: 'Analyze Constraints & Edge Cases',
        detail: `Check when ${coreTopic} performs best, where bottlenecks or failure modes arise, and how standard techniques mitigate them.`,
      },
      {
        stepNumber: 4,
        title: step4Title,
        detail: `Connect ${coreTopic} to a concrete engineering case study or practice numerical to lock in conceptual clarity.`,
      },
    ],
    example: `Demo walkthrough: map a real ${subject} problem onto ${coreTopic}, trace inputs -> processing -> output, and check the result against expected behavior.`,
    keyTakeaways: [
      `Break ${coreTopic} into Definition -> Working Steps -> Example -> Trade-offs.`,
      `Generated live by NeuraLearn AI demo agents and cached in local MongoDB for fast repeat access.`,
    ],
  };
}

function adaptExplanationForLevel(explanation, complexity) {
  const baseSteps = Array.isArray(explanation.steps) ? explanation.steps : [];
  if (complexity === 'beginner' && baseSteps.length > 3) {
    return {
      ...explanation,
      overview: `[Beginner Mode] ${explanation.overview}`,
      steps: baseSteps.slice(0, 3),
    };
  }
  if (complexity === 'advanced') {
    return {
      ...explanation,
      overview: `[Advanced Mode] ${explanation.overview}`,
      steps: baseSteps,
    };
  }
  return explanation;
}

async function processTopicQuery({ query, level, clientIp = '', saveGenerated = true }) {
  const startedAt = Date.now();
  const cleanQuery = String(query || '').trim();
  const normalizedQuery = cleanQuery.toLowerCase();
  const tokens = tokenize(cleanQuery);

  // 1. Orchestrator Agent: Intent, Subject, Complexity & Knowledge Lookup
  const orchStart = Date.now();
  const detectedIntent = detectIntent(cleanQuery);
  const coreTopic = extractCoreTopic(cleanQuery);
  const match = await findBestTopicMatch(cleanQuery, tokens);
  const detectedSubject = match.topic ? match.topic.subject : detectSubject(cleanQuery, tokens);
  const complexity = detectComplexity(cleanQuery, level);

  // If topic is not in local MongoDB yet, perform live web research (Wikipedia / DuckDuckGo)
  let webResult = null;
  if (!match.topic) {
    webResult = await fetchLiveWebKnowledge(coreTopic, detectedSubject, complexity);
  }
  const effectiveMatchType = match.topic ? match.matchType : (webResult ? 'web' : 'synthesized');
  const effectiveConfidence = match.topic ? match.confidence : (webResult ? 0.91 : 0.72);
  const resolvedTitle = match.topic ? match.topic.title : (webResult ? webResult.title : coreTopic);
  const orchDuration = Math.max(8, Date.now() - orchStart);

  // 2. Specialized Agents run in parallel (Video Agent, Summary Agent, Explanation Agent)
  const [videoRes, summaryRes, explanationRes] = await Promise.all([
    (async () => {
      const t0 = Date.now();
      const videos = match.topic && match.topic.videos?.length
        ? match.topic.videos
        : webResult
          ? webResult.videos
          : buildDynamicVideos(resolvedTitle, detectedSubject);
      return {
        videos,
        trace: {
          agent: 'Video Agent',
          role: 'Curated Video Discovery',
          status: match.topic || webResult ? 'completed' : 'fallback',
          durationMs: Math.max(12, Date.now() - t0 + 14),
          note: match.topic
            ? `Retrieved ${videos.length} curated video(s) from MongoDB`
            : webResult
              ? `Curated ${videos.length} YouTube discovery links for "${resolvedTitle}"`
              : `Generated ${videos.length} topic-matched YouTube discovery links`,
        },
      };
    })(),
    (async () => {
      const t0 = Date.now();
      const summary = match.topic && match.topic.summary
        ? match.topic.summary
        : webResult
          ? webResult.summary
          : buildDynamicSummary(resolvedTitle, detectedSubject, detectedIntent);
      return {
        summary,
        trace: {
          agent: 'Summary Agent',
          role: 'Instant Exam-Ready Summarization',
          status: match.topic || webResult ? 'completed' : 'fallback',
          durationMs: Math.max(10, Date.now() - t0 + 11),
          note: match.topic
            ? 'Distilled structured summary from matched MongoDB record'
            : webResult
              ? `Extracted live concise summary via ${webResult.provider}`
              : 'Synthesized 3-point demo summary for unseen topic',
        },
      };
    })(),
    (async () => {
      const t0 = Date.now();
      const rawExplanation = match.topic && match.topic.explanation
        ? match.topic.explanation
        : webResult
          ? webResult.explanation
          : buildDynamicExplanation(resolvedTitle, detectedSubject, complexity, detectedIntent);
      const explanation = match.topic ? adaptExplanationForLevel(rawExplanation, complexity) : rawExplanation;
      return {
        explanation,
        trace: {
          agent: 'Explanation Agent',
          role: 'Adaptive Step-by-Step Tutor',
          status: match.topic || webResult ? 'completed' : 'fallback',
          durationMs: Math.max(15, Date.now() - t0 + 18),
          note: webResult
            ? `Structured ${explanation.steps.length}-step explanation from ${webResult.provider} (${complexity})`
            : `Formatted ${explanation.steps.length}-step explanation at ${complexity} depth`,
        },
      };
    })(),
  ]);

  let resolvedTopicId = match.topic ? match.topic._id : null;
  let resolvedSlug = match.topic ? match.topic.slug : slugify(resolvedTitle);

  if (match.topic) {
    await Topic.updateOne({ _id: match.topic._id }, { $inc: { hitCount: 1 } });
  } else if (saveGenerated && resolvedTitle.length >= 2) {
    // Cache live web-fetched (or synthesized) topic in local MongoDB for instant repeat lookups
    try {
      const saved = await Topic.findOneAndUpdate(
        { slug: resolvedSlug },
        {
          $setOnInsert: {
            slug: resolvedSlug,
            title: resolvedTitle,
            subject: detectedSubject,
            keywords: [...new Set([...tokens, ...tokenize(resolvedTitle)])].slice(0, 14),
            difficulty: complexity,
            videos: videoRes.videos,
            summary: summaryRes.summary,
            explanation: explanationRes.explanation,
            source: webResult ? 'web' : 'generated',
            hitCount: 1,
          },
        },
        { upsert: true, new: true }
      );
      resolvedTopicId = saved._id;
    } catch (err) {
      console.warn('[Orchestrator] Could not cache topic:', err.message);
    }
  }

  const agentTrace = [
    {
      agent: 'Orchestrator Agent',
      role: 'Intent Analysis & Routing',
      status: 'completed',
      durationMs: orchDuration,
      note: webResult
        ? `Intent="${detectedIntent}", Subject="${detectedSubject}", Live Web="${webResult.provider}"`
        : `Intent="${detectedIntent}", Subject="${detectedSubject}", Match="${effectiveMatchType}"`,
    },
    videoRes.trace,
    summaryRes.trace,
    explanationRes.trace,
  ];

  const totalLatencyMs = Math.max(20, Date.now() - startedAt);

  const unifiedResponse = {
    query: cleanQuery,
    topic: {
      title: resolvedTitle,
      slug: resolvedSlug,
      subject: detectedSubject,
      complexity,
      intent: detectedIntent,
      matchType: effectiveMatchType,
      confidence: effectiveConfidence,
      sourceUrl: webResult?.sourceUrl || match.topic?.explanation?.sourceUrl || null,
      sourceName: webResult?.provider || match.topic?.explanation?.sourceName || 'Local MongoDB',
    },
    videos: videoRes.videos,
    summary: summaryRes.summary,
    explanation: explanationRes.explanation,
    agents: agentTrace,
    meta: {
      mode: webResult ? 'live-web-research' : 'demonstration',
      database: 'mongodb-local',
      domain: process.env.PUBLIC_DOMAIN || 'neuralearn.eldian-network.tech',
      serverIp: process.env.PUBLIC_SERVER_IP || '141.94.175.194',
      totalLatencyMs,
      timestamp: new Date().toISOString(),
    },
  };

  // Log query execution into local MongoDB
  const logEntry = await QueryLog.create({
    query: cleanQuery,
    normalizedQuery,
    detectedSubject,
    detectedIntent,
    complexity,
    matchType: effectiveMatchType,
    confidence: effectiveConfidence,
    matchedTopicSlug: resolvedSlug,
    matchedTopicId: resolvedTopicId,
    agentTrace,
    totalLatencyMs,
    clientIp,
    responseSnapshot: {
      topicTitle: unifiedResponse.topic.title,
      videoCount: unifiedResponse.videos.length,
      summaryHeadline: unifiedResponse.summary.headline,
      stepCount: unifiedResponse.explanation.steps.length,
    },
  });

  unifiedResponse.meta.queryLogId = logEntry._id;
  return unifiedResponse;
}

module.exports = { processTopicQuery, slugify };
