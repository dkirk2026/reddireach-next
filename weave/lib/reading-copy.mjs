import {LINKS} from './facts.mjs'

const M = {chatgpt: ['chatgpt.svg', 'ChatGPT'], claude: ['claude.svg', 'Claude'], perplexity: ['perplexity.svg', 'Perplexity'], google: ['google.svg', 'Google'], cloudflare: ['cloudflare.svg', 'Cloudflare'], sucuri: ['sucuri.png', 'Sucuri'], reddit: ['reddit.svg', 'Reddit'], g2: ['g2.svg', 'G2'], capterra: ['capterra.svg', 'Capterra'], trustpilot: ['trustpilot.png', 'Trustpilot'], youtube: ['youtube.svg', 'YouTube'], reddireach: ['mark.png', 'ReddiReach'], peekaboo: ['eyes.png', 'AI Peekaboo'], ahrefs: ['ahrefs.png', 'Ahrefs'], schema: ['schema.png', 'Schema.org'], ga: ['ga.svg', 'Google Analytics'], gsc: ['gsc.png', 'Google Search Console']}
const step = (text, ...marks) => ({text, marks: marks.map(m => M[m])})
export const SECTIONS = [
  {key: 'crawler', title: 'Can search crawlers reach your pages?', short: 'Search crawler access', blurb: 'Check your robots.txt rules and firewall settings.', steps: [
    step('Check whether your robots.txt rules allow the crawlers you want, including OAI-SearchBot, Claude-SearchBot, PerplexityBot and Googlebot.', 'chatgpt', 'claude', 'perplexity', 'google'),
    step('Ask your developer or hosting provider whether your site’s firewall blocks those crawlers.', 'cloudflare', 'sucuri'),
    step('Check that each product or service page has a link from another page on your site.'),
    step('If you use a sitemap, check that it lists the pages you want indexed. Ask a verified site owner to check its status in Google Search Console.', 'gsc')]},
  {key: 'foundations', title: 'Page speed and accessibility', blurb: 'Test your main pages on a phone and with a screen reader.', steps: [
    step('Open your main pages on a phone and note which images or sections load slowly.'), step('Check that headings use heading tags and lists use list markup.'), step('Use a screen reader to check whether the main text is read in the right order.'), step('On a phone, look for clipped text, cropped images and tables you can’t read.'), step('Check that every public page loads over HTTPS.')]},
  {key: 'schema', title: 'Structured data', blurb: 'Check that your structured data matches the prices and business details visitors see.', steps: [
    step('If you use Organization markup, check the business name and website address against your published details.', 'schema'), step('Check product names, prices and availability against the offers visitors can see.'), step('If you use product or service markup, remove any offers you no longer provide.', 'schema'), step('Check that breadcrumb names and links match the navigation visitors see.')]},
  {key: 'authority', title: 'Business and team information', blurb: 'Make your team names and contact details easy to find.', steps: [
    step('Name the people who run your business and deliver its services on your About or team page.'), step('Check your phone number, email address and any location customers visit.'), step('Confirm that you have permission to publish each customer quote and case study.'), step('Name the organization that issued each qualification or certification.'), step('Use the same business name throughout your site.')]},
  {key: 'content', title: 'Answers to buyer questions', blurb: 'Check that buyers can find your prices and what each offer includes.', steps: [
    step('Answer the main question in the opening paragraph.'), step('Use one main heading and group related questions under clear subheadings.'), step('Answer questions about price, availability and cancellation separately.'), step('Link statistics and research findings to their original sources.'), step('Explain what the price includes, who the product is for and when another option makes sense.'), step('Correct old prices and product details, then replace broken source links.')]},
  {key: 'offsite', title: 'Community and review sites', blurb: 'Look for unanswered complaints and outdated business details on Reddit and review sites.', steps: [
    step('Search Reddit for your business name and note unanswered questions or repeated complaints.', 'reddit'), step('Check your business details on the review sites your buyers use, such as G2, Capterra or Trustpilot.', 'g2', 'capterra', 'trustpilot'), step('Check whether comparison articles still show your current prices and features.'), step('Follow each community’s rules and disclose your connection to the business when you post.', 'reddit'), step('Check your business name and contact details in online directories.'), step('Save questions from Reddit or review sites that you could answer in a product demo.')]},
  {key: 'tracking', title: 'AI mentions and referral traffic', blurb: 'Record brand mentions, cited pages and referral visits for each AI assistant.', steps: [
    step('In Google Analytics, check which assistants sent traffic and where visitors landed.', 'ga'), step('Ask ChatGPT, Claude and Perplexity the same questions. Record which brands they mention and which sources they cite.', 'chatgpt', 'claude', 'perplexity'), step('Compare Google Search Console impressions for your business name over two periods of equal length.', 'gsc'), step('Use Google Search Console to check the indexing status of missing product and service pages.', 'gsc'), step('Ask new customers how they found you. Compare their answers with the traffic sources in your analytics.')]}
]
export const STEPS = SECTIONS.reduce((sum, s) => sum + s.steps.length, 0)

export const CHECKLIST = {
  name: 'GEO checklist', title: 'GEO Checklist for AI Search in 35 Steps',
  meta: 'Use the free GEO checklist to spot blocked pages, outdated prices and gaps in AI answers. Copy all 35 steps with your checkmarks.',
  head: 'GEO checklist for AI search',
  lead: 'Use the free GEO checklist to find blocked pages, outdated prices and incorrect details in AI answers. No sign-in required.',
  start: '',
  saved: 'This browser saves your checkmarks if it allows site storage.',
  note: 'Mark each item you’ve reviewed, including any that don’t apply. Keep a separate list of problems.',
  example: '[ ] Answer the main question in the opening paragraph.',
  faqs: [
    ['What does GEO mean?', 'GEO stands for <a href="weave-blog-generative-engine-optimization-for-brands.html">generative engine optimization</a>. It focuses on making your business information easier for AI search tools to find and understand.'],
    ['Does the checklist scan my website?', `No. You review your own site and mark each item as you go. Want an automated score first? Run our <a href="${LINKS.freeAudit}">free AI visibility audit</a>.`],
    ['Do I need an account?', 'No. You can copy all 35 steps and your checkmarks without signing in.'],
    ['Where is my progress saved?', 'This browser saves your checkmarks if it allows site storage. Clearing site data can erase your progress. Copy the checklist into a document if you want a separate record.'],
    ['Will completing every step get my brand recommended?', 'No. You can fix access problems and correct outdated information, but you can’t control which businesses an AI assistant recommends.'],
    ['When should I repeat the checks?', 'Repeat the relevant checks when you change your website, prices or product information. Use the same buyer questions when comparing AI answers over time.']
  ],
  finale: ['Did the checklist turn up a blocked page or an old price?', 'Run an instant AI visibility audit or bring the gaps to a 15-minute call so we can prioritize what to fix first.'],
  softNudge: 'Finding gaps as you go? Run our free AI visibility audit to score your domain and get prioritized fixes.',
  done: `You’ve reviewed all ${STEPS} steps. Copy the list and record what needs fixing, who will do it and when.`,
  exampleLabel: 'Example of an unchecked step',
  messages: {cleared: 'The checklist has changed since your last visit. Your previous checkmarks have been cleared.', copied: 'Copied'},
  manual: {said: 'We couldn’t copy the list automatically. The text is selected. Choose Copy on your device.', label: 'Your checklist as text', close: 'Close'}
}
export const BLOG = {
  name: 'Blog', title: 'Reddit Marketing & AI Search Blog for Brands',
  meta: 'Read practical guides on Reddit marketing, Reddit ads, YouTube SEO, and AI search optimization (GEO) from the ReddiReach team.',
  head: 'Reddit marketing & AI search blog',
  lead: 'Practical guides on Reddit marketing, paid Reddit campaigns, YouTube demos, and earning citations in Google and AI answers.',
  asks: {
    'Reddit strategy': ['Do buyers compare your software on Reddit?', 'Our <a href="weave-saas.html">Reddit marketing agency for SaaS</a> helps you answer pricing and switching threads transparently.'],
    'Reddit ads': ['Tell us your monthly ad budget and who you want to reach.', 'Recommended spend starts at $1,500 a month with flat monthly management from our <a href="weave-reddit-ads.html">Reddit ads agency</a>.'],
    'Reddit research and tracking tools': ['Did someone post incorrect information about your business on Reddit?', 'Ask our <a href="weave-reputation.html">Reddit reputation management</a> team whether and how to reply.'],
    'YouTube and video': ['Want your product demos cited by Google and AI answers?', 'See how our <a href="weave-youtube.html">YouTube marketing</a> plan ($2,000 a month) turns buyer questions into cited videos.']
  },
  finale: ['Who do buyers compare you to?', 'Tell us which competitor buyers mention most often on sales calls or run a free AI visibility audit.'],
  latest: 'Latest article',
  shown: 6
}

export const GROUPS = ['Reddit strategy', 'Reddit ads', 'Reddit research and tracking tools', 'Reddit and AI search', 'YouTube and video']
export const TOPIC_LABEL = {'Reddit research and tracking tools': 'Research tools', 'Reddit and AI search': 'AI search', 'YouTube and video': 'YouTube & video'}
export const TOPIC_ICON = {
  'Reddit strategy': 'reddit.svg',
  'Reddit ads': 'reddit.svg',
  'Reddit research and tracking tools': 'eyes.png',
  'Reddit and AI search': 'chatgpt.svg',
  'YouTube and video': 'youtube.svg'
}
export const GROUP_NOUN = {
  'Reddit strategy': ['strategy article', 'strategy articles'],
  'Reddit ads': ['ads article', 'ads articles'],
  'Reddit research and tracking tools': ['research article', 'research articles'],
  'Reddit and AI search': ['AI search article', 'AI search articles'],
  'YouTube and video': ['YouTube article', 'YouTube articles']
}
const [STRATEGY, ADS, TOOLS, AI, YT] = GROUPS
export const CARDS = {
  'can-chatgpt-watch-youtube-videos': [YT, 'Can ChatGPT watch YouTube videos?', 'See how ChatGPT reads transcripts, chapters, and video context when deciding what to cite.'],
  'reddit-google-deal': [AI, 'Reddit’s Google data deal', 'Check what Reddit’s agreement with Google covers and which searches to monitor.'],
  'reddit-ama-for-brands': [STRATEGY, 'Reddit AMA for brands', 'Pick your AMA host and decide how to follow up on questions left unanswered.'],
  'best-time-to-post-on-reddit': [STRATEGY, 'Best time to post on Reddit', 'Use hourly views from similar posts to find when your audience is active.'],
  'reddit-pro-review': [TOOLS, 'Reddit Pro review', 'Find mentions of your business in Reddit Pro and check how your posts perform.'],
  'best-reddit-ads-agencies': [ADS, 'Reddit ads agencies', 'Compare six Reddit ad agencies and learn what to ask before requesting a quote.'],
  'reddit-verified-profiles': [STRATEGY, 'Reddit verified profiles', 'Find out whether you qualify for a verified Reddit profile and how to apply.'],
  'how-to-search-reddit': [STRATEGY, 'How to search Reddit', 'Search by author or subreddit, or filter Google results by when pages were updated.'],
  'gummysearch-alternatives': [TOOLS, 'GummySearch alternatives', 'Compare five ways to find buyer questions and monitor Reddit mentions.'],
  'how-to-advertise-on-reddit': [ADS, 'How to advertise on Reddit', 'Choose an audience and set a budget for your first Reddit campaign.'],
  'reddit-answers': [AI, 'Reddit Answers', 'Open the Reddit threads behind an AI answer and check the original replies.'],
  'how-to-get-karma-on-reddit': [STRATEGY, 'How to get Reddit karma', 'Check whether your account has enough karma to post or comment in a subreddit.'],
  'reddit-statistics': [TOOLS, 'Reddit demographics', 'Compare Reddit use in the U.S. and abroad, then see how U.S. usage varies by age.'],
  'reddit-api-pricing': [TOOLS, 'Reddit API pricing', 'Check which uses qualify for free Reddit API access and which require a contract.'],
  'reddit-ads-cost': [ADS, 'Reddit ads cost', 'Compare daily and lifetime budgets and see how bidding affects your ad costs.'],
  'reddit-community-management-sop-for-brands': [STRATEGY, 'Reddit community management', 'Decide who moderates your subreddit and who answers customer questions.'],
  'best-reddit-marketing-agencies': [STRATEGY, 'Reddit marketing agencies', 'Compare nine agencies by service and see which publish prices.'],
  'reddit-lead-generation': [STRATEGY, 'Reddit lead generation', 'Find buyers asking for alternatives or describing why they want to switch.'],
  'reddit-marketing-for-saas': [STRATEGY, 'Reddit marketing for SaaS', 'Answer buyers’ questions about pricing, product limits and migration.'],
  'how-to-get-chatgpt-to-mention-your-brand-via-reddit-marketing': [AI, 'Brand mentions in ChatGPT', 'Check whether ChatGPT can reach your site and which sources it cites about you.'],
  'reddit-marketing-for-ecommerce': [STRATEGY, 'Reddit marketing for ecommerce', 'Answer shoppers’ questions, disclose free or discounted products and track ad sales.'],
  'reddit-analytics-metrics-that-matter-for-saas-and-growth-teams': [TOOLS, 'Reddit analytics', 'Track visits from Reddit, check ad conversions and calculate your return on ad spend.'],
  'ai-search-attribution-in-2026-prove-found-us-on-chatgpt': [AI, 'AI search attribution', 'Compare traffic from AI assistants with what customers say brought them to you.'],
  'how-to-set-up-reddit-keyword-monitoring-for-saas-and-ecommerce': [TOOLS, 'Reddit keyword alerts', 'Track your company name, competitors and phrases customers use to describe problems.'],
  'nicely-network-vs-reddireach': [STRATEGY, 'Nicely Network vs ReddiReach', 'Compare ReddiReach’s monthly prices with Nicely Network’s campaign budgets.'],
  'reddit-marketing-case-studies': [STRATEGY, 'Reddit campaign case studies', 'Compare eight Reddit for Business campaigns and the results each advertiser reported.'],
  'generative-engine-optimization-for-brands': [AI, 'Generative engine optimization', 'Check whether your website and review profiles agree on your business details.'],
  'how-to-optimize-reddit-posts-and-comments-for-ai-search': [AI, 'Reddit comment strategy', 'Answer the buyer’s question directly and explain your connection to the company.'],
  'subreddit-signals-vs-reddireach-for-reddit-marketing': [TOOLS, 'Subreddit Signals or ReddiReach', 'Choose between finding Reddit threads yourself and hiring a team to reply.'],
  'automated-reddit-marketing-tools-what-to-automate-and-avoid': [TOOLS, 'Reddit automation tools', 'Automate Reddit alerts and reports while your team writes the replies.'],
  'reddit-seo': [AI, 'Reddit SEO', 'Find Reddit threads in Google results where buyers still need an answer.'],
  'shadowbanned-on-reddit-2026-fixes-and-safe-posting-system': [STRATEGY, 'Reddit shadowban', 'Check whether Reddit restricted your account or a moderator removed a post.'],
  'how-to-choose-a-reddit-marketing-agency': [STRATEGY, 'Choosing a Reddit agency', 'Ask who owns your account, who writes replies and what reports you receive.'],
  'reddit-marketing-strategy': [STRATEGY, 'Reddit marketing strategy', 'Choose subreddits, plan your replies and decide what to measure.'],
  'best-reddit-marketing-tools-for-2025-2026-plus-the-exact-moments-to-hire-an-agency-instead': [TOOLS, 'Reddit marketing tools', 'Compare seven Reddit tools and decide when to hire an agency.'],
  'reddit-ai-search-optimization': [AI, 'Reddit AI search optimization', 'Find Reddit threads cited by AI assistants and check for mentions of your business.']
}

export const POST_FINALE = ['Compare ReddiReach against your shortlist in 15 minutes', 'Bring 3 buyer questions and we will pull live Reddit thread rankings and AI Peekaboo citation data before you commit ($2,000/mo starting plan).']

export const POST_CLUSTERS = {
  reddit: {
    sign: 'reddit.svg',
    label: 'Reddit Marketing',
    railTitle: 'Turn Reddit threads into pipeline',
    railLead: 'Human replies in buyer threads plus AI Peekaboo tracking from $2,000/mo.',
    serviceKey: 'reddit',
    serviceLabel: 'Reddit marketing services',
    midHeading: 'See how ReddiReach turns Reddit threads into AI citations',
    midLead: 'Retainers start at $2,000 a month with human writers, live link reports, and AI Peekaboo included.',
    proofs: [
      {client: 'Confluence Retreats', mark: 'confluence-retreats-mark.png', stat: '44% AI answers', sub: 'Up from 33%, plus 9,000 AMA views', href: LINKS.confluence},
      {client: 'Knew Health', mark: 'knew-health-mark.png', stat: '19% AI Overviews', sub: 'Up from 7% in five weeks', href: LINKS.knew}
    ],
    primaryCta: ['Get a free AI visibility audit', LINKS.freeAudit],
    secondaryCta: ['See plans from $2,000/mo', LINKS.pricing],
    relatedServices: ['reddit', 'saas', 'subreddits', 'reputation'],
    finale: ['Compare ReddiReach against your shortlist in 15 minutes', 'Bring 3 buyer questions and we will pull live Reddit thread rankings and AI Peekaboo citation data before you commit ($2,000/mo starting plan).']
  },
  ads: {
    sign: 'reddit.svg',
    label: 'Reddit Advertising',
    railTitle: 'Planning a paid Reddit Ads test?',
    railLead: 'Subreddit targeting, native creative testing, and Pixel tracking from $1,500/mo ad spend.',
    serviceKey: 'ads',
    serviceLabel: 'Reddit ads agency',
    midHeading: 'Need a Reddit Ads team to launch and track your spend?',
    midLead: 'Recommended ad spend starts at $1,500 a month paid to Reddit, with flat monthly management quoted by ad volume.',
    proofs: [
      {client: 'Confluence Retreats', mark: 'confluence-retreats-mark.png', stat: '9,000 AMA views', sub: '44% of tracked AI answers', href: LINKS.confluence},
      {client: 'Protoface', mark: 'protoface-mark.png', stat: '975 sign-ups', sub: '94% referred by ChatGPT', href: LINKS.protoface}
    ],
    primaryCta: ['Request a Reddit Ads quote', LINKS.book],
    secondaryCta: ['Explore Reddit Ads services', LINKS.ads],
    relatedServices: ['ads', 'reddit', 'saas', 'geo'],
    finale: ['Where should your first Reddit ads run?', 'Bring your target subreddits and monthly budget ($1,500/mo recommended minimum spend) for a tailored launch plan and flat management quote.']
  },
  youtube: {
    sign: 'youtube.svg',
    label: 'YouTube Marketing',
    railTitle: 'Get your product demos cited by AI',
    railLead: 'YouTube Growth ($2,000/mo): scripts, AI-indexed chapters, and production support.',
    serviceKey: 'youtube',
    serviceLabel: 'YouTube marketing',
    midHeading: 'YouTube is the #2 source cited in AI answers (11.4%)',
    midLead: 'Our $2,000/mo YouTube Growth plan pairs buyer-question scripts and AI-ready chapters with AI Peekaboo tracking.',
    proofs: [
      {client: 'Knew Health', mark: 'knew-health-mark.png', stat: '47 member videos', sub: 'Helped lift AI Overviews from 7% to 19%', href: LINKS.knew},
      {client: 'Confluence Retreats', mark: 'confluence-retreats-mark.png', stat: '44% AI answers', sub: 'Measured across 71 buyer prompts', href: LINKS.confluence}
    ],
    primaryCta: ['Get a free AI visibility audit', LINKS.freeAudit],
    secondaryCta: ['Explore YouTube Growth', LINKS.youtube],
    relatedServices: ['youtube', 'geo', 'reddit', 'seo'],
    finale: ['Which buyer questions need a product demo video?', 'Bring your channel link and top sales questions. We will map the missing videos Google and AI cite today.']
  },
  geo: {
    sign: 'chatgpt.svg',
    label: 'AI Search & GEO',
    railTitle: 'Check what ChatGPT says about you',
    railLead: 'AI Search Optimization ($5,000/mo): Reddit, 8 monthly articles, SEO, and AI Peekaboo.',
    serviceKey: 'geo',
    serviceLabel: 'AI search optimization (GEO)',
    midHeading: 'Turn AI answers into measurable sign-ups and citations',
    midLead: 'AI Search Optimization ($5,000/mo) combines Reddit Growth, 8 monthly articles, technical SEO, link outreach, and AI Peekaboo tracking across 6+ platforms.',
    proofs: [
      {client: 'Protoface', mark: 'protoface-mark.png', stat: '975 sign-ups', sub: '94% from ChatGPT in under 10 weeks', href: LINKS.protoface},
      {client: 'Confluence Retreats', mark: 'confluence-retreats-mark.png', stat: '33% to 44% AI', sub: 'Tracked in AI Peekaboo over 6 weeks', href: LINKS.confluence}
    ],
    primaryCta: ['Get a free AI visibility audit', LINKS.freeAudit],
    secondaryCta: ['See AI Search Optimization', LINKS.geo],
    relatedServices: ['geo', 'reddit', 'seo', 'links'],
    finale: ['See where ChatGPT and Google AI leave your brand out', 'Run a free AI visibility audit now or bring 3 buyer prompts to a 15-minute review with live AI Peekaboo data.']
  }
}

export const AUTHOR_PAGE = {
  'danny-kirk': {
    eyebrow: 'Founder and Reddit strategist', title: 'Danny Kirk, ReddiReach Founder and Reddit Strategist',
    meta: 'Danny Kirk leads Reddit strategy at ReddiReach. Find out how to choose a subreddit, check its rules and decide when to reply to buyers.',
    service: `Our <a href="weave-reddit.html">Reddit marketing services</a> include choosing subreddits, managing your profile and replying to buyers.`,
    nudge: 'Bring a Reddit thread you’re unsure about replying to.', helps: 'When should your company reply on Reddit?', heard: 'Danny on Reddit marketing and AI search', featured: 'Podcast interviews with Danny Kirk', articles: 'Danny’s latest articles about Reddit',
    finale: ['Which subreddits should your company reply in?', 'Bring a thread where buyers compare your product with a competitor. We can discuss where your company could reply.'],
    ask: ['Which customer questions keep coming up on Reddit?', 'Bring a recurring question about your prices or returns. We can discuss how to answer it publicly.'],
    cards: {
      'reddit-google-deal': 'Check which Reddit threads appear when buyers search Google for your product.',
      'reddit-ama-for-brands': 'Plan who will host your AMA and how to follow up on unanswered questions.',
      'best-time-to-post-on-reddit': 'Find out when people in your subreddit read posts like yours.'
    }
  },
  'john-rice': {
    eyebrow: 'Partner, product and engineering', title: 'John Rice, ReddiReach Partner for Product and Engineering',
    meta: 'John Rice is a partner at ReddiReach and co-founded AI Peekaboo. Check which products AI assistants recommend and which sources they cite.',
    service: `Our <a href="weave-ai-search.html">AI search optimization agency</a> tracks how AI answers the questions your buyers ask.`,
    nudge: 'Bring a ChatGPT recommendation that mentions a competitor and leaves your product out.', helps: 'Which products does AI recommend to your buyers?', heard: '', featured: 'John’s interviews, writing and projects', articles: '',
    finale: ['Who does AI recommend instead of you?', 'Bring an AI answer that recommends a competitor so we can review its sources.'],
    ask: ['Did two AI assistants recommend different products?', 'Bring both answers and the pages they cite.']
  },
  'filipe-lins-duarte': {
    eyebrow: 'Partner, client strategy', title: 'Filipe Lins Duarte, ReddiReach Partner for Client Strategy',
    meta: 'Filipe Lins Duarte is a partner at ReddiReach and leads client strategy. Use questions from sales calls to check how ChatGPT compares your product.',
    service: `Compare our <a href="weave-pricing.html">Reddit marketing and AI search pricing</a> to see which plan includes SEO and AI crawler tracking.`,
    nudge: 'Bring a product question you hear on sales calls.', helps: 'Check what ChatGPT tells your buyers', heard: 'Filipe on sales and AI search', featured: 'Filipe’s writing, awards and press', articles: '',
    finale: ['What does ChatGPT say about switching to your product?', 'Ask ChatGPT what it takes to switch to your product. We can compare its answer with your prices and what customers need to do.'],
    ask: ['Did ChatGPT leave out a feature buyers care about?', 'Bring the answer and your published product details.']
  }
}

export const WAYS = {'danny-kirk': 'flare', 'john-rice': 'tide', 'filipe-lins-duarte': 'wine'}

export const AUTHORS = [
  {
    "slug": "danny-kirk",
    "name": "Danny Kirk",
    "role": "Founder and Reddit strategist",
    "otherRole": "Founder of ReddiReach",
    "photo": "danny-kirk.jpeg",
    "storyTitle": "How Danny came to start ReddiReach",
    "summary": "Danny Kirk founded ReddiReach. He helps you choose which Reddit conversations to join and when to reply.",
    "highlights": [
      {
        "big": "500+",
        "label": "companies Danny has worked with"
      },
      {
        "big": "2017",
        "label": "Helped students develop business ideas"
      },
      {
        "big": "2023",
        "label": "Hosted PromptPod, a show about AI"
      }
    ],
    "story": [
      "ReddiReach grew out of Danny’s client work at Kirk & Co., his cold email agency.",
      "Danny trained as a classical trumpet player before co-founding 2shoes, a classroom question app.",
      "In 2017, Danny helped high school students develop business ideas at the University of Arizona’s McGuire Summer Academy. He later hosted PromptPod, interviewing guests about AI and prompt engineering.",
      "On eCommerceFuel, Danny discussed why Reddit account history matters when an online store joins a discussion."
    ],
    "career": [
      {
        "org": "ReddiReach",
        "role": "Founder and Reddit strategist",
        "period": "Today",
        "logo": "reddireach.com.png"
      },
      {
        "org": "PromptPod",
        "role": "Host of an AI interview show",
        "period": "2023",
        "logo": "podcasts.apple.com.png",
        "url": "https://www.listennotes.com/podcasts/promptpod-danny-kirk-QzIdn81XSFj/"
      },
      {
        "org": "Kirk & Co.",
        "role": "Founder, outbound email",
        "period": "Earlier",
        "icon": "mail",
        "url": "https://www.ecommercefuel.com/writing-powerful-cold-email/"
      },
      {
        "org": "2shoes app",
        "role": "Co-founder",
        "period": "Earlier",
        "logo": "arizona.edu.png",
        "url": "https://eller.arizona.edu/news/2017/07/mcguire-summer-academy-2017"
      },
      {
        "org": "Classical music",
        "role": "Trumpet training",
        "period": "Earlier",
        "icon": "music"
      }
    ],
    "expertise": [
      {
        "title": "Find buyer questions",
        "body": "Look for threads comparing your product with competitors."
      },
      {
        "title": "Check the rules",
        "body": "Find out whether the subreddit allows company replies."
      },
      {
        "title": "Answer the buyer",
        "body": "Get to the point and disclose your connection to the business."
      }
    ],
    "videos": [
      {
        "provider": "youtube",
        "id": "SHdKL_qsvTU",
        "show": "Found in AI",
        "title": "Comments versus posts in AI search",
        "date": "15 Sep 2026",
        "logo": "cassieclarkmarketing.com.png"
      },
      {
        "provider": "youtube",
        "id": "gxvvsXiyaTU",
        "show": "Talk Commerce",
        "title": "Brand visibility in AI search",
        "date": "4 Aug 2026",
        "logo": "talk-commerce.com.png"
      },
      {
        "provider": "youtube",
        "id": "zuOLpXLtGOA",
        "show": "Social Media CX",
        "title": "How customers shape AI answers",
        "date": "1 Jul 2026",
        "logo": "bsquared.media.png"
      },
      {
        "provider": "youtube",
        "id": "0ZerKnrze18",
        "show": "My Wife Quit Her Job",
        "title": "Getting AI to recommend your brand",
        "date": "9 Jun 2026",
        "logo": "mywifequitherjob.com.png"
      },
      {
        "provider": "youtube",
        "id": "kZOexaOhZl4",
        "show": "Previsible",
        "title": "Reddit’s role in AI search",
        "date": "12 Jan 2026",
        "logo": "previsible.io.png"
      },
      {
        "provider": "youtube",
        "id": "kzj_NTlYQvs",
        "show": "Marketing Expedition",
        "title": "What Reddit marketing can do",
        "date": "8 Jan 2026",
        "logo": "youtube.com.png"
      }
    ],
    "features": [
      {
        "kind": "Podcast",
        "outlet": "Keep Optimising",
        "title": "Reddit marketing for ecommerce",
        "date": "6 May 2026",
        "url": "https://podnod.eu/podcast/keep-optimising/growth-turn-reddit-into-a-powerful-ecommerce-growth-channel-and-win-ai-search-with-danny-kirk-reddireach?play=1",
        "logo": "keepoptimising.com.png"
      },
      {
        "kind": "Podcast",
        "outlet": "Grody & UnPrOfEsSiOnAL",
        "title": "Danny Kirk on starting businesses",
        "date": "16 Apr 2026",
        "url": "https://music.amazon.ca/podcasts/eced7049-bba0-49d8-ad4b-dbe91187bd5b/episodes/a2eb09de-4997-4c5e-b885-9c36f2baf4a0/grody-unprofessional-serial-entreprenourship-w-danny-kirk",
        "logo": "music.amazon.com.png"
      },
      {
        "kind": "Podcast",
        "outlet": "Story Power",
        "title": "Using Reddit for sales",
        "date": "28 Jan 2026",
        "url": "https://storypowermarketing.show/using-reddit-to-ramp-up-sales-with-danny-kirk/",
        "logo": "storypowermarketing.show.png"
      },
      {
        "kind": "Podcast",
        "outlet": "AI for Founders",
        "title": "Reddit SEO for AI Search",
        "date": "28 Oct 2025",
        "url": "https://podcasts.apple.com/gb/podcast/reddit-seo-for-ai-search-how-to-win-chatgpt-recommendations/id1798265052?i=1000733866865",
        "logo": "podcasts.apple.com.png"
      },
      {
        "kind": "Podcast",
        "outlet": "More than a Few Words",
        "title": "Reddit Is Having a Moment",
        "date": "5 Oct 2025",
        "url": "https://morethanafewwords.com/1169-danny-kirk/",
        "logo": "morethanafewwords.com.png"
      },
      {
        "kind": "Podcast",
        "outlet": "eCommerceFuel",
        "title": "Reddit marketing and AI content",
        "date": "Episode 594",
        "url": "https://www.ecommercefuel.com/reddit-marketing-optimizing-for-llms-amp-ai-content-backfiring/",
        "logo": "ecommercefuel.com.png"
      }
    ],
    "profiles": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/danielpkirk/",
        "logo": "linkedin.com.png"
      },
      {
        "label": "Media kit",
        "url": "https://media.kitcaster.com/danny-kirk",
        "logo": "kitcaster.com.png"
      }
    ]
  },
  {
    "slug": "john-rice",
    "name": "John Rice",
    "role": "Partner, product and engineering",
    "otherRole": "Co-founder and CTO of AI Peekaboo",
    "photo": "john.jpeg",
    "storyTitle": "How John went from web development to AI search",
    "summary": "John Rice is a partner at ReddiReach and leads its engineering. He co-founded AI&nbsp;Peekaboo to track how AI answers describe your business and which sources they cite.",
    "highlights": [
      {
        "big": "2014",
        "label": "Started his web development studio, Create LA"
      },
      {
        "big": "2023",
        "label": "Became senior software engineer at MagicLinks"
      },
      {
        "big": "2024",
        "label": "Introduced Subreddit Signals on Hacker News"
      }
    ],
    "story": [
      "After running his web studio, Create LA, John joined MagicLinks as a developer.",
      "In 2023, John told Built In LA that he learned from colleagues through code reviews and pair programming.",
      "In October 2024, John introduced Subreddit Signals on Hacker News. It scans Reddit for conversations where a product could help.",
      "John met Filipe Lins Duarte on Reddit, and they built AI&nbsp;Peekaboo together.",
      "John also plays pickleball and has a dog named Mochi."
    ],
    "career": [
      {
        "org": "AI Peekaboo",
        "role": "Co-founder and CTO",
        "period": "Today",
        "logo": "aipeekaboo.com.png",
        "url": "https://www.aipeekaboo.com/about"
      },
      {
        "org": "ReddiReach",
        "role": "Partner, product and engineering",
        "period": "Today",
        "logo": "reddireach.com.png"
      },
      {
        "org": "Subreddit Signals",
        "role": "Founder and developer",
        "period": "2024",
        "logo": "subredditsignals.com.png"
      },
      {
        "org": "MagicLinks",
        "role": "Developer, then senior software engineer",
        "period": "2021 to 2024",
        "logo": "magiclinks.com.png"
      },
      {
        "org": "Create LA",
        "role": "Owner and web developer",
        "period": "2014 to 2021",
        "icon": "code",
        "url": "https://peerlist.io/hellocode/resume"
      }
    ],
    "expertise": [
      {
        "title": "Look for your brand",
        "body": "Ask ChatGPT a question you hear from customers."
      },
      {
        "title": "Check the sources",
        "body": "Open the pages cited in the answer."
      },
      {
        "title": "Compare recommendations",
        "body": "Ask another assistant and compare the products it names."
      }
    ],
    "videos": [],
    "features": [
      {
        "kind": "Sponsored content",
        "outlet": "Forbes Portugal",
        "title": "How AI describes your business",
        "date": "9 Feb 2026",
        "url": "https://www.forbespt.com/sera-que-a-ia-sabe-que-a-minha-marca-existe/",
        "logo": "forbespt.com.png"
      },
      {
        "kind": "Founder story",
        "outlet": "Canopy",
        "title": "How AI Peekaboo started",
        "date": "24 Oct 2025",
        "url": "https://www.canopy.community/blog/Filipe%20Duarte%20wins%20Lisbon%E2%80%99s%20People%E2%80%99s%20Choice%20Award%20with%20Peekaboo",
        "logo": "canopy.community.png"
      },
      {
        "kind": "Writing",
        "outlet": "Medium",
        "title": "John on building software publicly",
        "date": "15 Oct 2025",
        "url": "https://medium.com/@rice.john.nextgenai/shipping-in-public-hi-im-john-6f1b851bb2f8",
        "logo": "medium.com.png"
      },
      {
        "kind": "Launch",
        "outlet": "Hacker News",
        "title": "Introducing Subreddit Signals",
        "date": "28 Oct 2024",
        "url": "https://news.ycombinator.com/item?id=41973541",
        "logo": "news.ycombinator.com.png"
      },
      {
        "kind": "Interview",
        "outlet": "Built In LA",
        "title": "How engineers learn new skills",
        "date": "3 Mar 2023",
        "url": "https://www.builtinla.com/articles/los-angeles-software-engineers-stay-ahead-tech-skills",
        "logo": "builtinla.com.png"
      },
      {
        "kind": "Portfolio",
        "outlet": "Peerlist",
        "title": "John Rice’s software projects",
        "date": "Ongoing",
        "url": "https://peerlist.io/hellocode",
        "logo": "peerlist.io.png"
      }
    ],
    "profiles": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/johnwilliamrice",
        "logo": "linkedin.com.png"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/ricejohn03",
        "logo": "github.com.png"
      },
      {
        "label": "Peerlist",
        "url": "https://peerlist.io/hellocode",
        "logo": "peerlist.io.png"
      },
      {
        "label": "Medium",
        "url": "https://medium.com/@rice.john.nextgenai",
        "logo": "medium.com.png"
      }
    ]
  },
  {
    "slug": "filipe-lins-duarte",
    "name": "Filipe Lins Duarte",
    "role": "Partner, client strategy",
    "otherRole": "Co-founder and CEO of AI Peekaboo",
    "photo": "filipe.jpeg",
    "storyTitle": "How Filipe moved from sales to AI search",
    "summary": "Filipe Lins Duarte is a partner at ReddiReach, where he leads client strategy, and CEO of AI&nbsp;Peekaboo. He helps you check what ChatGPT tells buyers about your product.",
    "highlights": [
      {
        "big": "2025",
        "label": "Won Canopy’s People’s Choice Award in Lisbon"
      },
      {
        "big": "2023",
        "label": "Sold his loyalty app for small business owners"
      },
      {
        "big": "120",
        "label": "people joined AI&nbsp;Peekaboo’s waitlist in a week, according to Canopy"
      }
    ],
    "story": [
      "Filipe sold software at Uber for Business and Meister. He studied at University College Dublin and WU Vienna as part of the CEMS master’s program.",
      "Filipe built a loyalty app for small businesses in 2022 and sold it in 2023.",
      "Filipe met John Rice on Reddit. Canopy reported that Filipe and John made $1,500 in presales before writing any code.",
      "Filipe won the People’s Choice Award at Canopy’s Lisbon Demo Night in October 2025. The following month, Marketer Milk linked to his guide to ChatGPT’s search process."
    ],
    "career": [
      {
        "org": "AI Peekaboo",
        "role": "Co-founder and CEO",
        "period": "Today",
        "logo": "aipeekaboo.com.png",
        "url": "https://www.aipeekaboo.com/about"
      },
      {
        "org": "ReddiReach",
        "role": "Partner, client strategy",
        "period": "Today",
        "logo": "reddireach.com.png"
      },
      {
        "org": "Loyalty app",
        "role": "Built for small businesses",
        "period": "2022 to 2023",
        "icon": "phone",
        "url": "https://www.src.club/filipelinsduarte"
      },
      {
        "org": "Meister",
        "role": "Tech sales",
        "period": "Earlier",
        "logo": "meister.co.png"
      },
      {
        "org": "Uber for Business",
        "role": "Tech sales",
        "period": "Earlier",
        "logo": "uber.com.png"
      }
    ],
    "expertise": [
      {
        "title": "Start with a sales question",
        "body": "Use the buyer’s own words."
      },
      {
        "title": "Compare the features",
        "body": "Check whether ChatGPT mentions the features buyers ask about."
      },
      {
        "title": "Verify prices and limits",
        "body": "Compare its answer with your published prices and product limits."
      }
    ],
    "videos": [
      {
        "provider": "youtube",
        "id": "qMw8JoUTxgo",
        "show": "Filipe on YouTube",
        "title": "What ChatGPT is searching for",
        "date": "4 Nov 2025",
        "logo": "youtube.com.png"
      },
      {
        "provider": "youtube",
        "id": "DNK-Bq7VEHE",
        "show": "Canopy Demo Night Stories",
        "title": "From Reddit to Revenue",
        "date": "24 Oct 2025",
        "logo": "canopy.community.png"
      },
      {
        "provider": "youtube",
        "id": "EenEOv8FIUM",
        "show": "Filipe on YouTube",
        "title": "Filipe’s B2B cold calls",
        "date": "16 Oct 2025",
        "logo": "youtube.com.png"
      }
    ],
    "features": [
      {
        "kind": "Sponsored content",
        "outlet": "Forbes Portugal",
        "title": "How AI influences buying decisions",
        "date": "9 Feb 2026",
        "url": "https://www.forbespt.com/sera-que-a-ia-sabe-que-a-minha-marca-existe/",
        "logo": "forbespt.com.png"
      },
      {
        "kind": "Press release",
        "outlet": "EIN Presswire",
        "title": "AI Peekaboo and Intellibright",
        "date": "Dec 2025",
        "url": "https://0e190a550a8c4c8c4b93-fcd009c875a5577fd4fe2f5b7e3bf4eb.ssl.cf2.rackcdn.com/EINPresswire-874956770-intellibright-partners-with-peekaboo-to-redefine-modern-search-marketing-3.pdf",
        "logo": "einpresswire.com.png"
      },
      {
        "kind": "Newsletter",
        "outlet": "Marketer Milk",
        "title": "Turning prompts into keywords",
        "date": "18 Nov 2025",
        "url": "https://www.newsletter.marketermilk.com/p/turning-prompts-into-keywords",
        "logo": "marketermilk.com.png"
      },
      {
        "kind": "Award",
        "outlet": "Canopy",
        "title": "Lisbon’s People’s Choice Award",
        "date": "24 Oct 2025",
        "url": "https://www.canopy.community/blog/Filipe%20Duarte%20wins%20Lisbon%E2%80%99s%20People%E2%80%99s%20Choice%20Award%20with%20Peekaboo",
        "logo": "canopy.community.png"
      },
      {
        "kind": "Newsletter",
        "outlet": "Poach.vc",
        "title": "Filipe’s career in software sales",
        "date": "11 Sep 2025",
        "url": "https://europe.poach.vc/p/hotel-job-training-startup-ai-agents",
        "logo": "poach.vc.png"
      },
      {
        "kind": "Writing",
        "outlet": "AI Peekaboo blog",
        "title": "AI visibility and SEO articles",
        "date": "Ongoing",
        "url": "https://www.aipeekaboo.com/blog",
        "logo": "aipeekaboo.com.png"
      }
    ],
    "profiles": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/filipelinsduarte",
        "logo": "linkedin.com.png"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@filipelinsduarte",
        "logo": "youtube.com.png"
      },
      {
        "label": "Peerlist",
        "url": "https://peerlist.io/filipe",
        "logo": "peerlist.io.png"
      },
      {
        "label": "src.club",
        "url": "https://www.src.club/filipelinsduarte",
        "logo": "src.club.png"
      }
    ]
  }
]
