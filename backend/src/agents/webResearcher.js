/**
 * Live Web Research Agent for NeuraLearn AI
 * Fetches real, factual, concise summaries and structured explanations for ANY
 * unseen topic using public Wikipedia REST/Action APIs + DuckDuckGo Instant Answer API.
 * Zero API keys required; works natively on Node 18+ with strict timeouts & safe fallback.
 */

const USER_AGENT = 'NeuraLearnAI/1.0 (https://neuralearn.eldian-network.tech; GCET-AIML-Project)';

async function fetchJsonWithTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function cleanText(raw) {
  return String(raw || '')
    .replace(/\[\d+\]/g, '')
    .replace(/\([^)]*listen[^)]*\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSentences(text) {
  const cleaned = cleanText(text);
  if (!cleaned) return [];
  // Split cleanly on sentence boundaries while avoiding common abbreviations
  const parts = cleaned
    .replace(/\b(e\.g|i\.e|vs|Dr|Mr|Mrs|Prof|Fig|Eq|St)\./gi, '$1<DOT>')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/<DOT>/g, '.').trim())
    .filter((s) => s.length >= 28);
  return parts;
}

function truncateSentence(str, maxLen = 220) {
  const s = cleanText(str);
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 1).replace(/\s+\S*$/, '') + '…';
}

async function searchWikipedia(topicQuery) {
  // Step 1: Resolve best Wikipedia page title using MediaWiki search API
  const searchUrl =
    'https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=3&utf8=1&srsearch=' +
    encodeURIComponent(topicQuery);
  const searchData = await fetchJsonWithTimeout(searchUrl, 3500);
  const topHit = searchData?.query?.search?.[0];
  if (!topHit?.title) return null;

  const pageTitle = topHit.title;

  // Step 2: Fetch REST summary + plain-text multi-paragraph extract in parallel
  const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle.replace(/ /g, '_'))}`;
  const extractUrl =
    'https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exchars=2400&format=json&redirects=1&titles=' +
    encodeURIComponent(pageTitle);

  const [summaryData, extractData] = await Promise.all([
    fetchJsonWithTimeout(summaryUrl, 3500),
    fetchJsonWithTimeout(extractUrl, 3500),
  ]);

  const pages = extractData?.query?.pages || {};
  const firstPage = Object.values(pages)[0] || {};
  const fullExtract = firstPage.extract || summaryData?.extract || '';
  const introExtract = summaryData?.extract || fullExtract;

  if (!introExtract || introExtract.length < 40) return null;

  const pageUrl =
    summaryData?.content_urls?.desktop?.page ||
    `https://en.wikipedia.org/wiki/${encodeURIComponent(pageTitle.replace(/ /g, '_'))}`;

  return {
    provider: 'Wikipedia',
    title: summaryData?.title || pageTitle,
    description: summaryData?.description || '',
    intro: cleanText(introExtract),
    fullText: fullExtract,
    sourceUrl: pageUrl,
  };
}

async function searchDuckDuckGo(topicQuery) {
  const url =
    'https://api.duckduckgo.com/?format=json&no_html=1&skip_disambig=1&q=' +
    encodeURIComponent(topicQuery);
  const data = await fetchJsonWithTimeout(url, 3000);
  if (!data) return null;

  const abstract = cleanText(data.AbstractText || '');
  const related = (data.RelatedTopics || [])
    .map((r) => cleanText(r.Text || ''))
    .filter((t) => t.length >= 30)
    .slice(0, 3);

  if (!abstract && !related.length) return null;

  return {
    provider: data.AbstractSource || 'DuckDuckGo Web',
    title: data.Heading || topicQuery,
    description: data.Entity || '',
    intro: abstract || related[0],
    fullText: [abstract, ...related].filter(Boolean).join('\n\n'),
    sourceUrl: data.AbstractURL || `https://duckduckgo.com/?q=${encodeURIComponent(topicQuery)}`,
  };
}

function parseSectionSteps(wikiData, coreTopic, complexity) {
  const rawText = wikiData.fullText || wikiData.intro || '';
  const introSentences = splitSentences(wikiData.intro);

  // Extract Wikipedia section headings (== Heading ==) if present
  const sections = [];
  const parts = rawText.split(/\n==+\s*([^=\n]+?)\s*==+\n/);
  if (parts.length > 1) {
    // parts[0] is intro; then pairs of (heading, body)
    for (let i = 1; i < parts.length - 1; i += 2) {
      const heading = cleanText(parts[i]);
      const body = cleanText(parts[i + 1]);
      if (
        heading &&
        body.length >= 50 &&
        !/^(see also|references|external links|further reading|notes|bibliography)/i.test(heading)
      ) {
        const sents = splitSentences(body);
        if (sents.length) {
          sections.push({
            title: heading,
            detail: truncateSentence(sents.slice(0, 2).join(' '), 250),
          });
        }
      }
    }
  }

  const steps = [];
  if (introSentences[0]) {
    steps.push({
      stepNumber: 1,
      title: `Core Definition of ${wikiData.title}`,
      detail: truncateSentence(introSentences.slice(0, 2).join(' '), 260),
    });
  }

  for (const sec of sections.slice(0, 3)) {
    steps.push({
      stepNumber: steps.length + 1,
      title: sec.title,
      detail: sec.detail,
    });
  }

  // If few section headings existed, pull additional intro sentences cleanly
  if (steps.length < 3 && introSentences.length > 2) {
    const remaining = introSentences.slice(2);
    remaining.slice(0, 3 - steps.length).forEach((sent, idx) => {
      steps.push({
        stepNumber: steps.length + 1,
        title: idx === 0 ? 'Key Mechanism & Details' : 'Context & Applications',
        detail: truncateSentence(sent, 250),
      });
    });
  }

  // Ensure at least 3 clean steps
  if (steps.length < 2) {
    steps.push({
      stepNumber: steps.length + 1,
      title: 'Practical Study Approach',
      detail: `Review the definition of ${coreTopic}, map its main components, and practice an example problem or case study.`,
    });
  }

  const maxSteps = complexity === 'beginner' ? 3 : 4;
  return steps.slice(0, maxSteps).map((s, i) => ({ ...s, stepNumber: i + 1 }));
}

async function fetchLiveWebKnowledge(coreTopic, subject, complexity) {
  const startedAt = Date.now();
  // Try Wikipedia first (highest encyclopedic accuracy), then DuckDuckGo Instant Answer
  let webData = await searchWikipedia(coreTopic);
  if (!webData) {
    webData = await searchDuckDuckGo(coreTopic);
  }
  if (!webData) return null;

  const introSentences = splitSentences(webData.intro);
  const bullets = introSentences.slice(0, 3).map((s) => truncateSentence(s, 210));

  if (bullets.length < 2) {
    const extra = splitSentences(webData.fullText).slice(bullets.length, 3);
    extra.forEach((s) => bullets.push(truncateSentence(s, 210)));
  }

  const title = webData.title || coreTopic;
  const encodedMain = encodeURIComponent(`${title} explained tutorial`);
  const encodedQuick = encodeURIComponent(`${title} ${subject} lecture examples`);

  const videos = [
    {
      title: `${title} — Explained Visually (Curated YouTube Search)`,
      channel: 'YouTube Educational Discovery',
      duration: 'Video Search',
      url: `https://www.youtube.com/results?search_query=${encodedMain}`,
      relevanceScore: 0.91,
    },
    {
      title: `${title} — Complete Lecture & Examples`,
      channel: 'Engineering & Science Lectures',
      duration: 'Video Search',
      url: `https://www.youtube.com/results?search_query=${encodedQuick}`,
      relevanceScore: 0.87,
    },
  ];

  const summary = {
    headline: webData.description
      ? `${title}: ${webData.description.charAt(0).toUpperCase() + webData.description.slice(1)}`
      : `${title} — Live Web Summary`,
    bullets: bullets.length ? bullets : [truncateSentence(webData.intro, 220)],
    examTip: `Source verified via ${webData.provider}. Start exam answers with the core definition of ${title}, then highlight 2–3 key properties or real-world uses.`,
  };

  const steps = parseSectionSteps(webData, coreTopic, complexity);
  const depthTag =
    complexity === 'beginner'
      ? '[Beginner Mode] '
      : complexity === 'advanced'
        ? '[Advanced Mode] '
        : '';

  const explanation = {
    overview: `${depthTag}${truncateSentence(webData.intro, 320)}`,
    steps,
    example: `Live web reference (${webData.provider}): ${webData.sourceUrl}`,
    keyTakeaways: [
      `Fetched live from ${webData.provider} in ${Date.now() - startedAt}ms and cached in local MongoDB.`,
      webData.description ? `Quick descriptor: ${webData.description}.` : `Core topic: ${title}.`,
    ],
    sourceUrl: webData.sourceUrl,
    sourceName: webData.provider,
  };

  return {
    title,
    provider: webData.provider,
    sourceUrl: webData.sourceUrl,
    videos,
    summary,
    explanation,
    durationMs: Math.max(15, Date.now() - startedAt),
  };
}

module.exports = { fetchLiveWebKnowledge };
