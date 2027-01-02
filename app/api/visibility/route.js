import { NextResponse } from 'next/server';

// Deterministic technical AI-search readiness check.
// Measures only real fetched signals (HTTPS, HTTP status, robots.txt AI crawler rules,
// llms.txt availability, JSON-LD/Schema.org, Open Graph, meta description, canonical,
// visible H1, and viewport). Zero fabricated scores or hash jitter; live ChatGPT,
// Perplexity, Google AI Overview, and Reddit citations are checked during partner review.

const clamp = (n, min, max) => Math.max(min, Math.min(max, Math.round(n)));

const AI_BOTS = ['gptbot', 'oai-searchbot', 'perplexitybot', 'claudebot', 'google-extended'];

function checkRobotsBlocked(robotsText) {
  if (!robotsText) return { hasRobots: false, blockedBots: [] };
  const lines = robotsText.split(/\r?\n/).map(l => l.replace(/#.*$/, '').trim());
  const blocked = new Set();
  let agents = [];
  let sawRule = false;
  for (const line of lines) {
    if (!line) {
      agents = [];
      sawRule = false;
      continue;
    }
    const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === 'user-agent') {
      if (sawRule) {
        agents = [];
        sawRule = false;
      }
      agents.push(val.toLowerCase());
    } else if (key === 'disallow') {
      sawRule = true;
      if (val === '/') {
        for (const a of agents) {
          if (a === '*' || AI_BOTS.includes(a)) {
            if (a === '*') AI_BOTS.forEach(b => blocked.add(b));
            else blocked.add(a);
          }
        }
      }
    } else {
      sawRule = true;
    }
  }
  return { hasRobots: true, blockedBots: [...blocked] };
}

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch (e) {}
  let raw = (body.url || '').trim();
  if (!raw) return NextResponse.json({ error: 'Missing URL' }, { status: 400 });
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;

  let domain = '';
  try { domain = new URL(raw).hostname.replace(/^www\./, ''); }
  catch (e) { return NextResponse.json({ error: 'Invalid URL' }, { status: 400 }); }

  const headers = { 'user-agent': 'Mozilla/5.0 (compatible; ReddiReachVisibilityBot/1.0)' };

  // Fetch homepage HTML
  let html = '';
  let fetchedOk = false;
  let finalUrl = raw;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(raw, { signal: ctrl.signal, redirect: 'follow', headers });
    clearTimeout(t);
    fetchedOk = res.ok;
    if (res.url) finalUrl = res.url;
    html = await res.text();
  } catch (e) { html = ''; fetchedOk = false; }

  // Fetch robots.txt and llms.txt in parallel
  const fetchText = async (pathname, timeoutMs = 3500) => {
    try {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), timeoutMs);
      const r = await fetch(new URL(pathname, finalUrl).href, { signal: c.signal, headers });
      clearTimeout(t);
      if (!r.ok) return { ok: false, text: '' };
      return { ok: true, text: await r.text() };
    } catch (e) {
      return { ok: false, text: '' };
    }
  };

  const [robotsRes, llmsRes] = await Promise.all([
    fetchText('/robots.txt'),
    fetchText('/llms.txt'),
  ]);

  const lc = html.toLowerCase();
  const httpsOk = finalUrl.startsWith('https://');
  const { hasRobots, blockedBots } = checkRobotsBlocked(robotsRes.ok ? robotsRes.text : '');
  const aiCrawlersOpen = blockedBots.length === 0;
  const hasLlms = llmsRes.ok && llmsRes.text.trim().length > 20;
  const hasSchema = lc.includes('application/ld+json') || lc.includes('schema.org');
  const hasOg = lc.includes('property="og:') || lc.includes("property='og:");
  const hasMeta = /<meta[^>]+name=["']description["']/i.test(html);
  const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
  const hasH1 = /<h1[\s>]/i.test(html);
  const hasViewport = lc.includes('name="viewport"') || lc.includes("name='viewport'");

  // Strictly deterministic scoring from observed checks only (0 to 100)
  const crawl = clamp(
    (httpsOk ? 35 : 0) +
    (hasRobots ? 15 : 5) +
    (aiCrawlersOpen ? 30 : Math.max(0, 30 - blockedBots.length * 10)) +
    (hasLlms ? 20 : 0),
    0, 100
  );
  const structured = clamp(
    (hasSchema ? 40 : 0) +
    (hasCanonical ? 20 : 0) +
    (hasOg ? 20 : 0) +
    (hasMeta ? 20 : 0),
    0, 100
  );
  const content = clamp(
    (fetchedOk ? 40 : 0) +
    (hasH1 ? 35 : 0) +
    (hasViewport ? 25 : 0),
    0, 100
  );

  const overall = clamp(crawl * 0.40 + structured * 0.35 + content * 0.25, 0, 100);
  const grade = overall >= 80 ? 'Strong' : overall >= 55 ? 'Moderate' : overall >= 30 ? 'Limited' : 'Low';

  const gaps = [];
  if (!fetchedOk) gaps.push('homepage could not be fetched over HTTP');
  if (!httpsOk) gaps.push('no HTTPS redirect');
  if (!aiCrawlersOpen) gaps.push(`robots.txt blocks ${blockedBots.join(', ')}`);
  if (!hasLlms) gaps.push('no /llms.txt file');
  if (!hasSchema) gaps.push('no JSON-LD structured data');
  if (!hasCanonical) gaps.push('no canonical tag');
  if (!hasMeta) gaps.push('missing meta description');
  if (!hasH1) gaps.push('missing H1 heading');

  const summary = gaps.length
    ? `Measured technical signals on ${domain}: ${gaps.slice(0, 3).join(', ')}. Live ChatGPT, Perplexity, Google AI Overview, and Reddit citation checks are pulled manually in partner review.`
    : `${domain} passed every live technical AI-readiness check (HTTPS, open AI crawlers, llms.txt, JSON-LD, canonical, OG, meta, H1, viewport). Live ChatGPT, Perplexity, Google AI Overview, and Reddit citation checks are pulled manually in partner review.`;

  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
  const question = typeof body.question === 'string' ? body.question.trim().slice(0, 300) : '';

  // Persist to Sanity lead store when token is configured. Best-effort: never blocks response.
  try {
    const writeToken = process.env.SANITY_API_WRITE_TOKEN;
    if (writeToken) {
      const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'vj3ex5iz';
      const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
      const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
      await fetch(
        `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${writeToken}`,
          },
          body: JSON.stringify({
            mutations: [{
              create: {
                _type: 'lead',
                website: raw,
                domain,
                score: overall,
                grade,
                ...(email ? { email } : {}),
                ...(question ? { question } : {}),
                convertedToCall: false,
                submittedAt: new Date().toISOString(),
              },
            }],
          }),
        }
      );
    }
  } catch (e) { /* do not block the response */ }

  return NextResponse.json({
    domain,
    score: overall,
    grade,
    summary,
    checks: {
      fetchedOk,
      httpsOk,
      hasRobots,
      aiCrawlersOpen,
      blockedBots,
      hasLlms,
      hasSchema,
      hasCanonical,
      hasOg,
      hasMeta,
      hasH1,
      hasViewport,
    },
    metrics: [
      { label: 'AI crawler access', score: crawl },
      { label: 'Structured data & metadata', score: structured },
      { label: 'Page readiness', score: content },
    ],
  });
}
