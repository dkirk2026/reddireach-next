import {LINKS, MODELS, YOUTUBE} from './facts.mjs'
import {percent} from './parts.mjs'
import {COMPETITOR_REPORT, adWin, citedWin, draftWin, icon, listWin, logo, pageWin, reportWin, videoWin} from './weave-windows.mjs'
import {authorFile} from './routes.mjs'
import {ADS_STAGES, AI_STAGES, CALL_STAGES, LINK_STAGES, PLAN_STAGES, REDDIT_STAGES, SEO_STAGES, YOUTUBE_STAGES} from './weave-method.mjs'

const find = icon('search', 17), say = icon('chat', 17)
const named = (file, name) => `<span class="with inline">${logo(file, 18)}${name}</span>`
const retail = YOUTUBE.industries.find(i => i.id === 'retail')
const BOTH = [0, 1]
const INDEX_REDDIT = ['17.3%', 'of 113,802 AI answers cited Reddit, more than any other site']

export const SERVICES = [
  {
    id: 'reddit', file: 'weave-reddit', name: 'Reddit marketing', mark: logo('reddit.svg', 22), hue: '#d93900', tone: 'reddit',
    title: 'Reddit Marketing Services From $2,000 a Month',
    meta: /* Filipe, 30 Dec 2026: no number of posts and comments, and no split between kinds (test/review-30dec.test.mjs) */ 'Our Reddit marketing services include monthly posts and comments in relevant subreddits, a managed brand profile and a link to each contribution.',
    head: 'Reddit marketing services for the threads buyers trust',
    lead: 'Our Reddit marketing services cover posts and comments every month in the subreddits your buyers read. We manage your company profile and send you every published link.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['target', 'Find the threads', 'Questions about pricing, alternatives and switching tools.'],
      ['write', 'Post and comment', 'Posts, comments and replies in relevant subreddits.'],
      ['user', 'Run your profile', 'We set up your company’s Reddit profile and manage it.'],
      ['list', 'Keep every link', 'A live link to each post and comment we publish.']
    ],
    method: {title: /* ends on four words at 390 (measured) */ 'How our Reddit marketing works, step by step', ground: 'flare', stages: [
      ['Talk about your buyers', 'We ask who your buyers are and what they post on Reddit before choosing a tool.', CALL_STAGES.reddit],
      ['Pick the subreddits', 'We choose the communities where buyers compare options and learn the rules of each one.', PLAN_STAGES.reddit],
      ['Set up your profile', 'We set up your company’s Reddit profile and manage it, so your name sits beside each reply.', REDDIT_STAGES.profile],
      ['Write posts and comments', 'Each month our writers post discussions, comments and replies in the subreddits you target.', () => draftWin()],
      ['Report and review', 'Each week you get a live link to each post, and each month we review what worked.', REDDIT_STAGES.report]
    ]},
    life: /* round 3 A should-fix 3: where it can appear, not a promise that it will */ 'Where a Reddit reply can appear',
    figures: {title: 'Why Reddit, and what you get each month', index: true, list: [INDEX_REDDIT, ['Every', 'post and comment written by people on our team, with no bots'], ['Weekly', /* OQ42: the review's format is open (round 3 A must-fix 2) */ 'reports on your Reddit activity and a monthly review of progress']]},
    pricing: ['What Reddit marketing costs each month', 'Reddit Growth costs $2,000 a month, with a three-month minimum.'],
    faq: 'Questions teams ask about Reddit marketing',
    faqs: [
      ['Is Reddit marketing worth it?', `Yes, if you can find recent Reddit discussions comparing your product with competitors. Selling software? See our <a href="${LINKS.saas}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/reddit.svg" alt="" width="16" height="16">Reddit</span> marketing agency for SaaS</a>.`],
      ['Do you use bots or fake accounts?', `No. Our writers follow each community’s rules when they post or reply. <a href="${authorFile('danny-kirk')}">Danny Kirk</a> founded ReddiReach and leads its Reddit strategy.`],
      ['Do you buy upvotes?', 'No. We don’t buy votes or ask anyone to coordinate them.'],
      ['Can you help with a negative thread?', `Yes. Our <a href="${LINKS.reputation}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/reddit.svg" alt="" width="16" height="16">Reddit</span> reputation management</a> helps you decide whether to reply, correct a fact or leave it.`],
      ['Do you run Reddit ads too?', `Yes. As your <a href="${LINKS.ads}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/reddit.svg" alt="" width="16" height="16">Reddit</span> ads agency</a>, we track spend, clicks and conversions against a separate ad budget.`],
      ['Can you run a subreddit for our brand?', `Yes. Our <a href="${LINKS.subreddits}">subreddit management</a> service creates your own community and keeps it moderated, beside your replies elsewhere.`]
    ],
    finale: ['Which threads should your brand be in?', 'Bring a question your buyers ask. We’ll show you where it comes up on Reddit.']
  },
  {
    id: 'ads', file: 'weave-reddit-ads', name: 'Reddit advertising', mark: logo('reddit.svg', 22), hue: '#d93900', tone: 'reddit',
    title: 'Reddit Ads Agency for Campaign Setup and Tracking',
    meta: 'Our Reddit ads agency targets communities, tests ads and tracks conversions. Ad budgets start at $1,500 a month. Ask for a management quote.',
    head: /* positioning round 5 A M2: the targeting, without saying who picks the subreddits; seven words, ends on three at every width (measured) */ 'Reddit ads agency for your target subreddits',
    lead: 'Our Reddit ads agency targets relevant communities, tests ads and tracks conversions after the click. Ad budgets start at $1,500 a month.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['target', 'Target communities', 'Reach people by subreddit, interest or keyword.'],
      ['write', 'Write ads for Reddit', 'We test headlines and ad formats with your target audience.'],
      ['report', 'Track conversions', 'Spend, clicks, recorded conversions and cost per result.'],
      ['gear', 'Set up campaigns', 'From reach in relevant subreddits to retargeting visitors.']
    ],
    grounds: ['sand'],
    method: {title: 'How we run your Reddit ads', ground: 'flare', stages: [
      ['Talk about your goals', 'On a call, we agree your budget, the result you want and who your ads should reach.', CALL_STAGES.ads],
      ['Audience &amp; subreddit mapping', 'We map the subreddits and interests your buyers follow before your budget goes live.', ADS_STAGES.audience],
      ['Launch &amp; creative testing', 'We launch several ad versions and test which ones earn clicks in each community.', ADS_STAGES.test],
      ['Optimize &amp; scale', 'We pause what underperforms, move budget to what works and report the results.', ADS_STAGES.report]
    ]},
    jobs: [['What a promoted Reddit post looks like', /* round 3 A should-fix 4 */ 'A promoted post sits in the feed beside members’ own posts, so it has to read like one. If buyers are comparing tools, an ad can take them straight to your pricing or comparison page.', [], adWin, [
      ['Targeting.', 'By subreddit, interest and keyword, so your budget reaches people already comparing tools.'],
      ['Creative that fits the feed.', 'Headlines and images written for Reddit and tested in several versions.'],
      ['Tracking.', 'The Reddit Pixel and conversion tracking, so you can see your cost per result.'],
      ['Optimization.', 'Bids, budgets and ads adjusted as the results come in.']
    ]]],
    ask: 'Tell us your budget and campaign goal so we can quote our management fee.',
    faq: 'Questions teams ask about Reddit ads',
    faqs: [
      ['What does Reddit advertising cost?', 'Ad budgets start at $1,500 a month. Ask us what managing your campaign would cost.'],
      ['What can you track?', /* round 6 A must-fix 1: the live source names the tracking, not who picks the events */ 'We set up the Reddit Pixel and conversion tracking. Reports cover spend, clicks, recorded conversions and cost per result.'],
      ['Should we start with ads or organic posts?', `Use <a href="${LINKS.reddit}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/reddit.svg" alt="" width="16" height="16">Reddit</span> marketing services</a> to answer existing questions. Choose ads when you want to reach people in specific subreddits. Our <a href="${LINKS.home}">organic search agency</a> can help you decide whether to start with replies or paid ads.`],
      ['Can you run ads alongside organic posts?', 'Yes. We can manage paid campaigns alongside your Reddit posts and replies.'],
      ['Who manages the campaign?', 'A senior team works on every account. Ask who would set up the campaign and manage your budget.']
    ],
    finale: ['Where should your first Reddit ads run?', 'Bring your category and budget. We’ll suggest the communities to start with.']
  },
  {
    id: 'youtube', file: 'weave-youtube', proposed: true, name: 'YouTube marketing', mark: logo('youtube.svg', 22), hue: '#c4001f', tone: 'youtube',
    title: 'YouTube Marketing for Google and AI Search',
    meta: 'Which buyer questions would a video answer best? Talk to ReddiReach about YouTube marketing for your channel. YouTube Growth is $2,000 a month.',
    head: 'YouTube marketing for Google and AI search',
    lead: /* round 3 A line edit 1; the plan's price since 29 Dec 2026 */ 'Show buyers how your product works before they switch. Our YouTube marketing plan costs $2,000 a month.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['youtube', 'Find a demo topic', 'What do buyers want to see before they commit?'],
      ['eye', 'Check your videos', 'Is the answer already in one of your videos?'],
      ['chat', 'Ask what it covers', /* round 6 A should-fix 1, "whether" made "if" so it keeps two lines beside its siblings at 768 (measured); a plan since 29 Dec 2026 */ 'Ask if the plan covers new videos, edits or both.']
    ],
    grounds: ['wine', 'flare'],
    method: {title: 'How we help your videos get cited', ground: 'ruby', stages: [
      ['Talk about your buyers', 'On a call, we ask what buyers want to see before they choose and which videos you have.', CALL_STAGES.youtube],
      ['Find the missing topics', 'We find the buyer questions in your category that no video answers clearly yet.', PLAN_STAGES.youtube],
      ['Plan the videos', 'We plan each video around one buyer question, from the first scene to the answer.', YOUTUBE_STAGES.plan],
      ['Help make each video', 'We help you script, record and edit, with how much we make agreed on the call.', YOUTUBE_STAGES.make],
      ['Write titles and chapters', 'We write titles, chapters and descriptions that name the question, so AI can read each video.', YOUTUBE_STAGES.titles],
      ['Track which videos AI cites', 'We track which videos AI answers cite, and the next plan covers the questions still missing.', YOUTUBE_STAGES.track]
    ]},
    jobs: [
      [/* round 3 A line edits 2 and 4 */ /* ends on five words at every width (measured) */ /* round 4 A should-fix 5 */ 'What should a switching demo show?', /* depth (27 Dec 2026): advice for the video, still promising no work (OQ2) */ 'Buyers who are thinking of switching want to see the move before they make it. Show them what they can import, what they’ll need to enter again and how to check the result.', [], () => videoWin(), [
        ['Start with their data.', 'Open a real spreadsheet and bring it in, so viewers recognise their own situation.'],
        ['Show what doesn’t carry over.', 'Name the fields buyers will need to enter again.'],
        ['Check the result.', 'End on the imported project, with tasks, owners and due dates in place.'],
        ['Add chapters.', 'Label each step, so viewers can jump straight to the part they need.']
      ]]
    ],
    figures: {title: /* the review's wording, ending on five words at 390 */ 'How often AI answers cite YouTube as a source', index: true, list: [[percent(YOUTUBE.overall.all), 'of 113,802 AI answers cited YouTube, second only to Reddit'], [percent(retail.by.aio), 'of Google AI Overviews about retail products cited YouTube'], [percent(retail.by.aimode), 'of Google AI Mode answers about retail products cited YouTube']]},
    ask: /* round 3 A line edit 3 */ 'Bring your channel link and a question buyers keep asking.',
    strips: true, stripsTitle: 'Which AI answers cite YouTube and Reddit', stripsLead: '',
    faq: 'Questions teams ask about YouTube videos',
    faqs: [
      ['How often do AI answers cite YouTube?', `For retail questions, ${percent(retail.by.aio)} of Google AI Overviews cited YouTube, compared with ${percent(retail.by.chatgpt)} of ChatGPT answers.`],
      ['Which plans include YouTube?', `YouTube Growth, AI Search Optimization and Custom. Our <a href="${LINKS.home}">organic search agency</a> agrees the YouTube scope on a call.`],
      ['Who would work on our channel?', 'A senior team works on every ReddiReach account. Ask who would work on your channel when you discuss the plan.'],
      ['What should I ask about reporting?', `Ask which video metrics the plan covers. As an <a href="${LINKS.geo}">AI search optimization agency</a>, we use AI&nbsp;Peekaboo to check which sources assistants cite.`]
    ],
    finale: /* round 3 A line edits 9 and 10 */ ['What do buyers need to see?', 'Bring a video that buyers still have questions about, if you have one.']
  },
  {
    id: 'geo', file: 'weave-ai-search', name: 'AI search', mark: [['chatgpt.svg', 'ChatGPT'], ['gemini.svg', 'Gemini'], ['perplexity.svg', 'Perplexity'], ['google.svg', 'Google']].map(([f, n]) => logo(f, 22, n)).join(''), hue: '#55534e', tone: 'chatgpt',
    title: 'AI Search Optimization Agency for ChatGPT and Google AI',
    meta: 'Our AI search optimization agency tracks which brands AI answers name and which sites they cite. Get SEO, Reddit posts and articles for $5,000 a month.',
    head: 'AI search optimization agency for brands',
    lead: 'Do AI answers name your competitors? Our AI search optimization agency checks which brands ChatGPT, Gemini, Perplexity and Google AI mention. We improve your pages and write Reddit posts and articles.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['reddit', 'Reddit threads', 'Posts and comments every month in relevant communities.'],
      ['doc', 'Fact-checked articles', '8 articles a month, written in your voice for your buyers.'],
      ['gear', 'Technical fixes', 'We check your site for technical issues and track AI crawlers.'],
      ['chatgpt', 'Answer tracking', 'AI visibility reports for ChatGPT, Gemini, Perplexity and Google AI.']
    ],
    grounds: ['silver'],
    method: {title: 'How we help AI answers mention you', ground: 'silver', stages: [
      ['Talk and map the prompts', 'After a call about your buyers, we list the prompts they type into ChatGPT, Gemini and Perplexity.', AI_STAGES.prompts],
      ['Plan the sources', 'We find the threads, videos and sites AI answers cite for those prompts, and pick where to start.', PLAN_STAGES.geo],
      ['Open the site to AI', 'We check that AI crawlers can read your pages and add the structured data assistants rely on.', SEO_STAGES.audit],
      ['Build the cited sources', 'We add Reddit replies, articles, videos and editorial mentions where AI looks for answers.', AI_STAGES.sources],
      ['Track and grow', /* review 7: ends on what is tracked, never a stock line */ 'We track which buyer questions lead AI answers to mention your brand, and where they still don’t.', () => citedWin()]
    ]},
    jobs: [
      [/* round 3 A should-fix 6 */ /* ends on three words at every width (measured) */ /* round 4 A should-fix 6: what the answer shows, then the next step */ 'Did the buying guide leave you out?', /* depth (27 Dec 2026): the live "What's included" cards (data/services.js geo.features) as points */ 'An AI answer is only as complete as the pages it cites. Open the guide Perplexity cites, check whether it lists your product and see how it describes your competitors.', [], () => reportWin(COMPETITOR_REPORT, MODELS.perplexity), [
        ['Visibility audit.', 'Where ChatGPT, Gemini, Perplexity and Google AI name you today, and where they name competitors.'],
        ['Answer-ready pages.', 'Pages that put the answer first, so assistants can quote them.'],
        ['Structured data.', 'Organization, FAQ and product schema that say who you are and what you sell.'],
        ['Citation tracking.', 'AI&nbsp;Peekaboo shows which prompts mention you and which sources they cite.']
      ]]
    ],
    strips: true, stripsTitle: 'How often each AI cites Reddit and YouTube', /* substance pass: the lead only restated the heading */ stripsLead: '',
    cta: 'Bring a sales question and the name of a competitor.',
    order: ['stage', 'clients', 'jobs', 'method', 'cta', 'includes', 'who', 'strips', 'cases', 'pricing', 'kit', 'related', 'faq'],
    planFirst: 'search',
    pricing: ['What AI search optimization costs each month', /* round 3 A line edit 8: our own team, not another company */ `AI Search Optimization costs $5,000 a month for at least three months. As your <a href="${LINKS.links}">link building agency</a>, we pitch editors who cover your industry. Placement fees are extra.`],
    faq: 'What teams ask about AI search optimization',
    faqs: [
      ['What is AI search optimization?', /* round 3 A must-fix 5: links home */ `AI search optimization helps buyers find your brand in AI answers. Our <a href="${LINKS.home}">organic search agency</a> improves your pages and tracks which sources assistants cite. The plan includes <a href="${LINKS.youtube}" class="named"><span class="named-start">${logo('youtube.svg', 16)}YouTube</span> marketing</a> too, scoped on a call.`], /* YouTube's mark beside its name (rule 7, ux-audit, 29 Dec 2026) */
      ['Can you make ChatGPT recommend us?', 'No. ChatGPT decides which brands it names. We improve your pages, write Reddit replies and track which answers mention you.'],
      ['Who builds the tracking?', `<a href="${authorFile('john-rice')}">John Rice</a>, our engineering lead, co-founded AI&nbsp;Peekaboo, the software we use to track AI answers.`],
      ['How long does it take?', `We estimate 3 to 6 months before AI answers start mentioning your brand. Our <a href="${LINKS.checklist}">GEO checklist</a> covers what you can do meanwhile.`]
    ],
    finale: ['What does AI say about you today?', 'Bring a question your sales team hears. We’ll look at which brands AI names in its answers.']
  },
  {
    id: 'seo', file: 'weave-seo', name: 'SEO', mark: logo('google.svg', 22), hue: '#1a56c9', tone: 'google',
    title: 'SEO Agency for Google Search and AI Answers',
    meta: 'Our SEO agency fixes site issues and writes 8 fact-checked articles a month. The $5,000 monthly plan runs for at least three months.',
    head: 'SEO agency for Google and AI search',
    lead: 'Our SEO agency fixes problems that keep Google from reading your pages and writes articles that answer your buyers’ questions.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['gear', 'Technical audit', 'We check whether search engines can reach and read your pages.'],
      ['calendar', 'Content plan', 'A 30-day plan based on what buyers search for.'],
      ['doc', 'Fact-checked articles', '8 articles a month that answer buyer questions.'],
      ['link', 'Editorial outreach', /* positioning round 5 A S2: card text hides on a phone, so the link moved to the pricing paragraph */ /* two lines beside its sibling at 768 (measured) */ 'We pitch your expertise to editors who cover your industry.']
    ],
    grounds: ['azure'],
    method: {title: /* ends on four words at every width (measured) */ 'From a site audit to articles buyers can find', ground: 'azure', stages: [
      ['Talk about your goals', 'On a call, we learn who your buyers are and which searches bring the customers you want.', CALL_STAGES.seo],
      ['Audit &amp; strategy', 'We find the technical issues, content gaps and searches that hold your site back.', PLAN_STAGES.seo],
      ['Fix the site', 'We fix crawl errors, slow pages and missing structured data, so Google can read each page.', SEO_STAGES.audit],
      ['Optimize &amp; build', 'We publish articles on what your buyers search for and improve the pages you already have.', SEO_STAGES.build],
      ['Measure &amp; scale', /* review 7 */ 'We track your Google rankings, search visits and mentions in AI answers, page by page.', SEO_STAGES.track]
    ]},
    jobs: [['Which of your pages need work?', /* round 4 A should-fix 7 */ 'Every search your buyers make should land on one page that answers it. A pricing question may belong on your product page. A question about switching tools may need an article of its own.', [], () => pageWin(3), [
      ['Technical fixes.', 'Crawling, site speed, page structure and Core Web Vitals, so Google can read every page.'],
      ['Searches mapped to pages.', 'Each target search gets one page, so your own pages don’t compete.'],
      ['Answer-first writing.', 'Clear headings and the answer near the top, for readers and AI answers.'],
      ['Metadata on every page.', 'Schema, titles and descriptions, checked page by page.']
    ]]],
    planFirst: 'search',
    pricing: ['What SEO costs', /* placement fees added to the review's wording, so the outreach line promises no placements */ `Our <a href="${LINKS.home}">organic search agency</a> offers SEO through AI Search Optimization for $5,000 a month. The minimum term is three months. If you also need a <a href="${LINKS.links}">link building agency</a>, that price covers outreach. Placement fees are extra.`],
    faq: 'Questions about SEO',
    faqs: [
      ['Is SEO still worth it with AI answers?', 'Yes. Buyers still search for your product, and Google needs access to your pages. We track search clicks and AI citations separately.'],
      ['Which plan includes SEO?', /* round 3 A should-fix 7 */ 'AI Search Optimization includes SEO for $5,000 a month. Custom also includes SEO. Ask for a quote if you need SEO alone.'],
      ['Who leads the SEO work?', 'Every account has a senior team. Ask on the call who would lead your audit and articles.'],
      ['How do we see progress?', /* round 3 A must-fix 4: the evidence names Search Console and analytics, not one analytics product */ 'Use Google Search Console to check rankings and clicks, your analytics to check visits and AI&nbsp;Peekaboo to check AI mentions.']
    ],
    finale: ['Which Google searches matter most to you?', /* round 4 A must-fix 2: the consultation the live page describes (data/services.js 90, 107) */ 'Bring a page you want buyers to find. We’ll identify technical issues and opportunities to improve its search visibility.']
  },
  {
    id: 'links', file: 'weave-link-building', name: 'Link building', mark: icon('link', 20), hue: '#b35a0c', tone: 'google',
    title: 'Link Building Agency for Editorial Outreach',
    meta: 'Our link building agency pitches editors in your industry. AI Search Optimization covers outreach for $5,000 a month. Placement fees are extra.',
    head: 'Link building agency for editorial outreach',
    lead: 'Our link building agency pitches your expertise to editors in your industry. AI Search Optimization covers outreach. Placement fees are extra.',
    evidence: ['500+ companies served since 2018'],
    helps: [
      ['search', 'Find publications', 'We find editors who cover your product category.'],
      ['chat', 'Pitch editors', 'Pitches on subjects their readers already follow.'],
      ['link', 'Placement fees', /* positioning round 5 A M1: placement fees are extra; who charges them is not recorded (OQ15) */ 'Your plan covers outreach. Placement fees are extra.']
    ],
    grounds: ['azure'],
    method: {title: /* ends on three words at every width (measured) */ 'How we earn links from the right publications', ground: 'tide', stages: [
      ['Talk about your market', 'We ask which publications your buyers read and which of your pages deserve a link.', CALL_STAGES.links],
      ['Plan the targets', 'We list which publications AI answers cite for your category, and what each editor writes about.', PLAN_STAGES.links],
      ['Prospect &amp; qualify', /* round 7 A must-fix 1: the live step vets sites on real metrics, nothing about readers */ 'We check each site’s relevance and authority on real metrics before pitching an editor.', LINK_STAGES.qualify],
      ['Outreach &amp; earn', 'We pitch story angles editors can use, and build relationships with them over time.', LINK_STAGES.pitch],
      ['Track authority', 'We track which sites link to you, how strong each one is, and whether AI cites those pages.', LINK_STAGES.track]
    ]},
    jobs: [['Publications worth a pitch', /* round 4 A must-fix 3: the live exclusions (data/services.js 194, 207, 222) */ /* depth (27 Dec 2026): the live "What's included" cards (data/services.js linkBuilding.features) as points */ 'Links count when they come from sites in your space. We look for publications your buyers read, pitch editors something useful for their readers and stay away from link farms and spam.', [], () => listWin({sign: find, title: 'Sites worth a pitch', note: 'Example', list: [[find, 'A small business magazine', 'Guide to project tools', 'Pitched'], [find, 'An agency operations blog', 'Expert comment', 'In talks'], [find, 'A software review site', 'Comparison update', 'Researching'], [say, 'A startup newsletter', 'Tool roundup', 'Pitched']]}), [
      ['Editorial placements.', 'Coverage in publications your audience and AI answers already read.'],
      ['Relevance and authority.', 'Each site checked on both before we contact an editor.'],
      ['Brand mentions.', 'Linked and unlinked mentions that help AI answers recognise your brand.'],
      ['A clean profile.', 'No paid link farms or private networks, so the links keep working for you.']
    ]]],
    planFirst: 'search',
    pricing: ['What link building costs', 'The $5,000 monthly AI Search Optimization plan includes outreach. Placement fees are extra.'],
    faq: 'Questions teams ask about link building',
    faqs: [
      ['Does the plan cover placement fees?', /* round 3 A should-fix 8; prospecting and outreach are the live steps */ /* round 4 A should-fix 8 */ 'No. The plan covers research and outreach. Ask what a placement would cost before you commit.'],
      ['How many links will we get each month?', 'There’s no fixed count. We agree a target with you based on your goals, budget and scope.'],
      ['How do links relate to AI answers?', /* round 3 A must-fix 5 */ `A publication can link to your site, and an AI answer can cite that publication. Our <a href="${LINKS.home}">organic search agency</a> tracks both. As your <a href="${LINKS.seo}">SEO agency</a>, we also improve the pages those links point to.`],
      ['Who runs the outreach?', 'A senior team handles every account. Ask on the call who would pitch editors for you.'],
      ['Which plan includes link building?', 'The $5,000 monthly AI Search Optimization plan covers outreach. Ask us about a custom plan.']
    ],
    finale: ['Which sites link to your competitors but not you?', 'Bring a competitor’s website. We’ll identify publications that link to their site and could be worth approaching.']
  }
]

export const PRICING = {
  name: 'Pricing', title: 'Organic Search Pricing From $2,000 a Month',
  meta: 'Organic search pricing starts at $2,000 a month. Compare Reddit marketing pricing, YouTube Growth and the $5,000 AI Search Optimization plan.',
  head: 'Organic search pricing from $2,000 a month',
  lead: /* four plans: each one named, its price beside it (round 4 B should-fix 1 kept: what the higher plan adds) */ 'Organic search pricing starts at $2,000 a month for Reddit Growth or YouTube Growth. AI Search Optimization is $5,000 a month and adds SEO, articles and AI crawler tracking. Custom is priced on a call.',
  includes: {title: /* the two plans compared in the table just above it, named now there are four */ /* three short last lines measured at 390 for the others tried */ 'What Reddit Growth and AI Search Optimization both give you', list: [
    ['Reddit writers', 'Our writers handle every Reddit post and comment.'],
    ['No setup fees', /* round 3 B should-fix 2: placement fees and ad spend are extra */ 'You pay no setup fee for either of them.'],
    ['AI&nbsp;Peekaboo access', /* two lines beside its siblings (measured) */ 'See where AI mentions you and what it cites.'],
    ['A senior team', 'The people who plan your strategy do the work.']
  ]},
  compareTitle: 'What each plan includes',
  compareLead: 'Reddit Growth and YouTube Growth are $2,000 a month each. AI Search Optimization, at $5,000, is the full Reddit Growth plan plus SEO, articles, link outreach and AI crawler tracking.',
  compare: [
    ['Reddit', [logo('reddit.svg', 20)], [['Monthly posts and comments in relevant subreddits', [true, false, true]], ['Strategy and target subreddits', [true, false, true]], ['Profile setup and management', [true, false, true]], ['Weekly report and monthly review', [true, false, true]], ['A live link to each post', [true, false, true]]]],
    ['YouTube', [logo('youtube.svg', 20)], [['Topics your category is missing', [false, true, 'On a call']], ['Video plans for buyer questions', [false, true, 'On a call']], ['Help making each video', [false, true, 'On a call']], ['Titles and chapters AI can read', [false, true, 'On a call']], ['Tracking which videos AI cites', [false, true, 'On a call']]]],
    ['SEO and content', [logo('google.svg', 20)], [['Monthly content plan with target keywords', [false, false, true]], ['8 fact-checked articles a month', [false, false, true]], ['Technical SEO audit and fixes', [false, false, true]], ['Link outreach, placement fees extra', [false, false, true]], [/* the live plan's "Messaging and positioning consulting" */ 'Messaging and positioning advice', [false, false, true]]]],
    ['AI answers', [logo('chatgpt.svg', 20)], [['AI&nbsp;Peekaboo access', [true, true, true]], ['AI crawler tracking', [false, false, true]]]],
    ['Working with us', [logo('slack.svg', 20)], [['Strategy calls and Slack access', [true, true, true]]]]
  ],
  nudge: /* the review's "Reddit ad budgets start at $1,500 a month" repeats eight words of the Ads lead */ `Reddit ads have their own budget, from $1,500 a month. Ask our <a href="${LINKS.ads}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/reddit.svg" alt="" width="16" height="16">Reddit</span> ads agency</a> for a separate management quote.`,
  faqs: [
    ['When will I be invoiced?', 'We invoice Reddit Growth monthly at $2,000. For the other plans, confirm the payment schedule in your agreement before you sign.'],
    ['What costs extra?', /* round 4 B must-fix 1: the plan says placement fees are extra, not who charges them (OQ15) */ `Reddit ad spend and link placement fees are extra. Ask our <a href="${LINKS.links}">link building agency</a> about placement costs and request a quote for managing Reddit ads.`],
    ['Is there a minimum contract?', 'Reddit Growth and AI Search Optimization each have a three-month minimum. We agree YouTube Growth’s and Custom’s terms on a call. You can move to a higher plan at any time.'],
    ['What’s your refund policy?', 'Fees are nonrefundable unless your written agreement says otherwise.'],
    ['Is YouTube included?', `Yes. On its own, <a href="${LINKS.youtube}" class="named"><span class="named-start"><img class="logo" src="../assets/logos/youtube.svg" alt="" width="16" height="16">YouTube</span> marketing</a> is the YouTube Growth plan at $2,000 a month. AI Search Optimization and Custom include YouTube work, with the scope agreed on a call.`],
    ['How long until I see results?', 'Engagement on Reddit often shows within 4 to 8 weeks. AI answers take longer, usually 3 to 6 months, before they mention your brand.'],
    ['Can we add subreddit management?', `Yes. No plan includes it, so we quote <a href="${LINKS.subreddits}">subreddit management</a> on its own once we know how active your community will be.`]
  ],
  finale: [/* ends on three words at 390 (measured) */ 'Is your team already handling SEO and articles?', /* round 7 B voice */ 'Tell us which SEO tasks you want to keep in-house.']
}

export const TEAM = [
  {name: 'Danny Kirk', page: 'danny-kirk', role: 'Founder and Reddit strategist', photo: 'danny-kirk.jpeg', linkedin: 'https://www.linkedin.com/in/danielpkirk/', bio: /* Filipe, 30 Dec 2026: "make sure that our captions and descriptions look good and solid"; the three run alike in the hero (measured) */ 'Danny founded ReddiReach. He picks the Reddit communities to join and when your company should reply.'},
  {name: 'John Rice', page: 'john-rice', role: /* Filipe, 30 Dec 2026: partners at ReddiReach (live: "Product and engineering") */ 'Partner, product and engineering', photo: 'john.jpeg', linkedin: 'https://www.linkedin.com/in/johnwilliamrice/', bio: /* round 10: the review's 'which tracks brand mentions and' repeated the Reddit page's team card for 8 words */ 'John co-founded AI&nbsp;Peekaboo and builds the tools that show which AI answers mention your business.'},
  {name: 'Filipe Lins Duarte', page: 'filipe-lins-duarte', role: /* Filipe, 30 Dec 2026: partners at ReddiReach (live: "Go-to-market strategy and client relationships") */ 'Partner, client strategy', photo: 'filipe.jpeg', linkedin: 'https://www.linkedin.com/in/filipelinsduarte', bio: /* round 4 B line edit, reworded: his story's first sentence is the review's (eight-word overlap) */ /* his page says "Filipe sold software at Uber for Business and Meister": eight-word overlap with the review's wording */ 'Filipe leads client strategy and relationships, drawing on sales roles at Uber for Business and Meister.'}
]

export const ABOUT = {
  name: 'About', title: 'About ReddiReach and Its Organic Search Team',
  meta: 'Learn about ReddiReach, an organic search agency for Reddit, YouTube, Google and AI answers. See who leads strategy, engineering and client work.',
  head: 'About ReddiReach and its organic search team',
  lead: 'We help buyers find your brand on Reddit, YouTube, Google and in AI answers. Ask about ReddiReach’s work on searches where competitors appear and you don’t.',
  teamLead: /* round 8 B must-fix 1: the live records name the roles, not co-founders */ `Our <a href="${LINKS.home}">organic search agency</a> brings together Reddit strategy, engineering and client relationships.`,
  figures: [['2018', 'in business since'], ['500+', 'companies served'], ['5', 'AI tools tracked']],
  clients: '',
  ask: 'Bring a search where a competitor appears and your business doesn’t.',
  faqs: [
    ['Who writes my Reddit posts?', 'Our Reddit writers include freelancers. We use real accounts and never buy votes or automate replies.'],
    ['Can you create a subreddit for our brand?', `Yes. Our <a href="${LINKS.subreddits}">subreddit management</a> team sets up your community, writes its rules and moderates it with you.`],
    ['How do you choose which communities to join?', 'Danny Kirk leads that choice. Communities where buyers ask for recommendations come first, and we learn each one’s rules before anyone posts.'],
    ['Is ReddiReach fully remote?', 'Yes. Our team works remotely across several time zones.'],
    ['What will I receive each month?', 'You get weekly reports, links to your published posts and comments, and a monthly review.']
  ],
  finale: ['Who would work on your account?', 'Ask who would write your posts, handle SEO and review your results.']
}
