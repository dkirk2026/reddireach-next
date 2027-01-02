import {LINKS, MODELS, YOUTUBE} from './facts.mjs'
import {percent} from './parts.mjs'
import {COMPETITOR_REPORT, adWin, citedWin, draftWin, icon, listWin, logo, pageWin, reportWin, videoWin} from './weave-windows.mjs'
import {authorFile} from './routes.mjs'
import {ADS_STAGES, AI_STAGES, CALL_STAGES, LINK_STAGES, PLAN_STAGES, REDDIT_STAGES, SEO_STAGES, YOUTUBE_STAGES} from './weave-method.mjs'

const find = icon('search', 17)
const retail = YOUTUBE.industries.find(i => i.id === 'retail')
const INDEX_REDDIT = ['17.3%', 'of 113,802 AI answers cited Reddit, more than any other site']

export const SERVICES = [
  {
    id: 'reddit', file: 'weave-reddit', name: 'Reddit marketing', mark: logo('reddit.svg', 22), hue: '#d93900', tone: 'reddit',
    title: 'Reddit Marketing Services From $2,000 a Month',
    meta: 'Our Reddit marketing services include monthly posts and comments in relevant subreddits, a managed brand profile, weekly live links, and AI Peekaboo tracking.',
    head: 'Reddit marketing services for the threads buyers trust',
    lead: 'Our Reddit marketing services put your brand in the subreddits where buyers compare options. People on our team write ongoing monthly posts and comments, manage your brand profile, and send every published link.',
    evidence: ['500+ companies served since 2018', 'AI Peekaboo included'],
    helps: [
      ['target', 'Find the threads', 'Questions about pricing, alternatives and switching tools.'],
      ['write', 'Post and comment', 'Ongoing monthly posts and replies sized to active threads.'],
      ['user', 'Run your profile', 'We set up your company’s Reddit profile and manage it.'],
      ['list', 'Keep every link', 'Weekly reports with a live link to every post and comment.']
    ],
    method: {title: 'How our Reddit marketing works, step by step', ground: 'flare', stages: [
      ['Talk about your buyers', 'We ask who your buyers are and what they post on Reddit before choosing a tool.', CALL_STAGES.reddit],
      ['Pick the subreddits', 'We choose the communities where buyers compare options and learn the rules of each one.', PLAN_STAGES.reddit],
      ['Set up your profile', 'We set up your company’s Reddit profile and manage it, so your name sits beside each reply.', REDDIT_STAGES.profile],
      ['Write posts and comments', 'Each month our writers publish discussions, comments and replies in the subreddits you target.', () => draftWin()],
      ['Report and review', 'Each week you get a live link to each post, and each month we review what worked.', REDDIT_STAGES.report]
    ]},
    life: 'Where a Reddit reply can appear',
    figures: {title: 'Why Reddit, and what you get each month', index: true, list: [INDEX_REDDIT, ['Every', 'post and comment written by people on our team, with no bots'], ['Weekly', 'live-link reports on your Reddit activity and a monthly progress review']]},
    pricing: ['What Reddit marketing costs each month', 'Reddit Growth costs $2,000 a month with a three-month minimum ($6,000 total). Every plan includes monthly posts and replies, brand profile management, weekly live-link logs, shared Slack access, and AI Peekaboo tracking.'],
    faq: 'Questions teams ask about Reddit marketing',
    faqs: [
      ['Is Reddit marketing worth it?', `Yes, if buyers already ask for comparisons or alternatives in your category on Reddit. Selling software? See our <a href="${LINKS.saas}">Reddit marketing agency for SaaS</a>.`],
      ['Do you use bots or fake accounts?', `No. Our writers follow each community’s rules when they post or reply. <a href="${authorFile('danny-kirk')}">Danny Kirk</a> founded ReddiReach and leads its Reddit strategy.`],
      ['Do you buy upvotes?', 'No. We do not buy votes or ask anyone to coordinate them.'],
      ['Can you help with a negative thread?', `Yes. Our <a href="${LINKS.reputation}">Reddit reputation management</a> service helps you monitor complaints and decide when to reply or correct a fact.`],
      ['Do you run Reddit ads too?', `Yes. As your <a href="${LINKS.ads}">Reddit ads agency</a>, we set up subreddit targeting, test creative, and track conversions against a separate ad budget.`],
      ['Can you run a subreddit for our brand?', `Yes. Our <a href="${LINKS.subreddits}">subreddit management</a> service creates your own community, writes its rules, and keeps it moderated while you retain full ownership.`]
    ],
    finale: ['Which threads should your brand be in?', 'Bring a question your buyers ask. We’ll show you where it comes up on Reddit.']
  },
  {
    id: 'ads', file: 'weave-reddit-ads', name: 'Reddit advertising', mark: logo('reddit.svg', 22), hue: '#d93900', tone: 'reddit',
    title: 'Reddit Ads Agency for Campaign Setup and Tracking',
    meta: 'Our Reddit ads agency targets communities, tests ads and tracks conversions. Recommended ad spend starts at $1,500 a month with flat monthly management.',
    head: 'Reddit ads agency for your target subreddits',
    lead: 'Our Reddit ads agency targets relevant communities, tests native ad creative, and tracks conversions after the click. Recommended ad spend starts at $1,500 a month.',
    evidence: ['500+ companies served since 2018', 'Flat monthly management fee'],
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
    jobs: [['What a promoted Reddit post looks like', 'A promoted post sits in the feed beside members’ own posts, so it has to read like one. If buyers are comparing tools, an ad can take them straight to your pricing or comparison page.', [], adWin, [
      ['Targeting.', 'By subreddit, interest and keyword, so your budget reaches people already comparing tools.'],
      ['Creative that fits the feed.', 'Headlines and images written for Reddit and tested in several versions.'],
      ['Tracking.', 'The Reddit Pixel and conversion tracking, so you can see your cost per result.'],
      ['Optimization.', 'Bids, budgets and ads adjusted as the results come in.']
    ]]],
    ask: 'Tell us your monthly ad spend and conversion goal so we can quote a flat monthly management fee.',
    faq: 'Questions teams ask about Reddit ads',
    faqs: [
      ['What does Reddit advertising cost?', 'Recommended ad spend starts at $1,500 a month paid directly to Reddit, with campaign setup, creative testing, and conversion tracking managed for a flat monthly fee quoted by ad volume.'],
      ['What can you track?', 'We set up the Reddit Pixel and conversion tracking. Reports cover spend, clicks, recorded conversions, and cost per result.'],
      ['Should we start with ads or organic posts?', `Use <a href="${LINKS.reddit}">Reddit marketing services</a> to answer existing buyer discussions. Choose ads when you want immediate reach in specific subreddits. Our <a href="${LINKS.home}">Reddit and AI search agency</a> helps you decide where to start.`],
      ['Can you run ads alongside organic posts?', 'Yes. We can manage paid campaigns alongside your organic Reddit posts and replies.'],
      ['Who manages the campaign?', `Our partners <a href="${authorFile('danny-kirk')}">Danny Kirk</a> and <a href="${authorFile('filipe-lins-duarte')}">Filipe Lins Duarte</a> oversee campaign strategy alongside dedicated Reddit Ads specialists who manage setup, testing, and weekly optimization.`]
    ],
    finale: ['Where should your first Reddit ads run?', 'Bring your category and monthly budget. We’ll suggest the subreddits and creative angles to test first.']
  },
  {
    id: 'youtube', file: 'weave-youtube', name: 'YouTube marketing', mark: logo('youtube.svg', 22), hue: '#c4001f', tone: 'youtube',
    title: 'YouTube Marketing for Google and AI Search',
    meta: 'Show buyers how your product works before they switch. YouTube Growth is $2,000 a month for buyer-question scripts, AI-indexed chapters, and production support.',
    head: 'YouTube marketing for Google and AI search',
    lead: 'Show buyers how your product works before they switch. YouTube Growth costs $2,000 a month with clear monthly scripts, chapters, and production support.',
    evidence: ['500+ companies served since 2018', '11.4% of AI answers cite YouTube'],
    helps: [
      ['youtube', 'Find demo topics', 'Pinpoint buyer questions missing clear video answers.'],
      ['eye', 'Optimize for AI indexing', 'Titles, transcripts, and chapters Google and AI can quote.'],
      ['chat', 'Clear monthly scope', 'Clear monthly scope: buyer-question scripts, title and chapter optimization for AI indexing, and editing or filming support sized to your team.']
    ],
    grounds: ['wine', 'flare'],
    method: {title: 'How we help your videos get cited', ground: 'ruby', stages: [
      ['Talk about your buyers', 'On a call, we ask what buyers want to see before they choose and which videos you have.', CALL_STAGES.youtube],
      ['Find the missing topics', 'We find the buyer questions in your category that no video answers clearly yet.', PLAN_STAGES.youtube],
      ['Plan the videos', 'We plan each video around one buyer question, from the first scene to the answer.', YOUTUBE_STAGES.plan],
      ['Help make each video', 'We handle scripting, editing, or filming support matched to your internal team capacity.', YOUTUBE_STAGES.make],
      ['Write titles and chapters', 'We write titles, chapters and descriptions that name the question, so AI can read each video.', YOUTUBE_STAGES.titles],
      ['Track which videos AI cites', 'We track which videos AI answers cite in AI Peekaboo, and plan the next videos around remaining gaps.', YOUTUBE_STAGES.track]
    ]},
    jobs: [
      ['What should a switching demo show?', 'Buyers who are thinking of switching want to see the move before they make it. Show them what they can import, what they will need to enter again, and how to check the result.', [], () => videoWin(), [
        ['Start with their data.', 'Open a real spreadsheet and bring it in, so viewers recognize their own situation.'],
        ['Show what does not carry over.', 'Name the fields buyers will need to enter again.'],
        ['Check the result.', 'End on the imported project, with tasks, owners and due dates in place.'],
        ['Add chapters.', 'Label each step, so viewers and AI search can jump straight to the answer.']
      ]]
    ],
    figures: {title: 'How often AI answers cite YouTube as a source', index: true, list: [[percent(YOUTUBE.overall.all), 'of 113,802 AI answers cited YouTube, second only to Reddit'], [percent(retail.by.aio), 'of Google AI Overviews about retail products cited YouTube'], [percent(retail.by.aimode), 'of Google AI Mode answers about retail products cited YouTube']]},
    ask: 'Bring your channel link and a question buyers keep asking.',
    strips: true, stripsTitle: 'Which AI answers cite YouTube and Reddit', stripsLead: '',
    faq: 'Questions teams ask about YouTube videos',
    faqs: [
      ['How often do AI answers cite YouTube?', `For retail questions, ${percent(retail.by.aio)} of Google AI Overviews cited YouTube, compared with ${percent(retail.by.chatgpt)} of ChatGPT answers.`],
      ['Which plans include YouTube?', `YouTube Growth is $2,000 a month as a standalone plan (contract term agreed on kickoff). AI Search Optimization ($5,000 a month) and Custom also offer optional YouTube scope set on kickoff.`],
      ['What does the $2,000 a month plan cover?', 'Clear monthly scope: buyer-question scripts, title and chapter optimization for AI indexing, editing or filming support sized to your team, and AI Peekaboo video citation tracking.'],
      ['Who leads the YouTube strategy?', `<a href="${authorFile('filipe-lins-duarte')}">Filipe Lins Duarte</a> leads client video strategy alongside our production editors, backed by citation tracking from AI Peekaboo.`]
    ],
    finale: ['What do buyers need to see?', 'Bring a video or product workflow buyers ask about before they switch.']
  },
  {
    id: 'geo', file: 'weave-ai-search', name: 'AI search', mark: [['chatgpt.svg', 'ChatGPT'], ['gemini.svg', 'Gemini'], ['perplexity.svg', 'Perplexity'], ['google.svg', 'Google']].map(([f, n]) => logo(f, 22, n)).join(''), hue: '#55534e', tone: 'chatgpt',
    title: 'AI Search Optimization & GEO Agency for Brands',
    meta: 'Our GEO and AI search optimization agency tracks citations in AI Peekaboo, fixes technical blockers, and builds Reddit threads, articles, and videos AI cites.',
    head: 'Get recommended by ChatGPT, Perplexity, and Google AI',
    lead: 'Our GEO and AI search optimization agency tracks citations in AI Peekaboo, fixes technical blockers, and builds the Reddit threads, articles, and videos AI answers cite.',
    evidence: ['500+ companies served since 2018', '6+ AI platforms tracked in AI Peekaboo'],
    helps: [
      ['reddit', 'Reddit threads', 'Full Reddit Growth included every month in buyer subreddits.'],
      ['doc', 'Fact-checked articles', '8 articles a month, written in your voice for your buyers.'],
      ['gear', 'Technical GEO &amp; SEO', 'Crawlability fixes, schema markup, and AI crawler tracking.'],
      ['chatgpt', 'AI Peekaboo tracking', 'Citation tracking across ChatGPT, Claude, Gemini, Perplexity, and Google AI.']
    ],
    grounds: ['silver'],
    method: {title: 'How our GEO agency helps AI answers mention you', ground: 'silver', stages: [
      ['Talk and map the prompts', 'After a call about your buyers, we list the prompts they type into ChatGPT, Claude, Gemini, and Perplexity.', AI_STAGES.prompts],
      ['Plan the sources', 'We find the threads, videos, and sites AI answers cite for those prompts, and pick where to start.', PLAN_STAGES.geo],
      ['Open the site to AI', 'We check that AI crawlers can read your pages and add the structured data assistants rely on.', SEO_STAGES.audit],
      ['Build the cited sources', 'We add Reddit replies, 8 monthly articles, editorial mentions, and optional YouTube videos where AI looks for answers.', AI_STAGES.sources],
      ['Track and grow', 'We track which buyer questions lead AI answers to mention your brand, and close the gaps each month.', () => citedWin()]
    ]},
    jobs: [
      ['Did the buying guide leave you out?', 'An AI answer is only as complete as the pages it cites. Open the guide Perplexity cites, check whether it lists your product, and see how it describes your competitors.', [], () => reportWin(COMPETITOR_REPORT, MODELS.perplexity), [
        ['Visibility audit.', 'Where ChatGPT, Claude, Gemini, Perplexity, and Google AI name you today versus competitors.'],
        ['Answer-ready pages.', 'Pages that put the answer first, so assistants can quote them cleanly.'],
        ['Structured data.', 'Organization, FAQ, and Offer schema that state who you are and what you sell.'],
        ['Citation tracking.', 'AI&nbsp;Peekaboo shows which prompts mention you and which exact sources they cite.']
      ]]
    ],
    strips: true, stripsTitle: 'How often each AI cites Reddit and YouTube', stripsLead: '',
    cta: 'Bring a sales question and the name of a competitor. We’ll inspect live AI citations with you.',
    order: ['stage', 'clients', 'jobs', 'method', 'cta', 'includes', 'who', 'strips', 'cases', 'pricing', 'kit', 'related', 'faq'],
    planFirst: 'search',
    pricing: ['What AI search optimization (GEO) costs each month', `AI Search Optimization costs $5,000 a month with a three-month minimum ($15,000 total). It bundles full Reddit Growth, 8 monthly articles, technical SEO, AI crawler tracking, optional YouTube scope set on kickoff, and editorial outreach through our <a href="${LINKS.links}">link building agency</a> (placement fees extra).`],
    faq: 'What teams ask about GEO and AI search optimization',
    faqs: [
      ['What is a GEO or AI search optimization agency?', `Generative Engine Optimization (GEO), also called AEO or AI SEO, helps buyers find your brand inside ChatGPT, Claude, Gemini, Perplexity, and Google AI answers. Our <a href="${LINKS.home}">Reddit and AI search agency</a> combines Reddit Growth, technical SEO, 8 monthly articles, link outreach, and optional <a href="${LINKS.youtube}">YouTube marketing</a> scoped on kickoff.`],
      ['Can you make ChatGPT recommend us?', 'No agency controls AI models directly. We build and optimize the cited pages, Reddit threads, guides, and videos that AI assistants pull from, and measure citation lift in AI Peekaboo.'],
      ['Who builds the tracking?', `<a href="${authorFile('john-rice')}">John Rice</a>, our engineering partner, co-founded AI&nbsp;Peekaboo, which tracks 6+ AI platforms (ChatGPT, Claude, Gemini, Perplexity, Google AI Mode, and Google AI Overviews).`],
      ['How long does GEO take to show results?', `We estimate 3 to 6 months for meaningful AI answer gains, though client campaigns like Confluence Retreats (33% to 44% AI answers) and Protoface (975 sign-ups, 94% from ChatGPT) showed measurable movement within 6 to 10 weeks. Start today with our free <a href="${LINKS.checklist}">GEO checklist</a> or <a href="${LINKS.freeAudit}">AI visibility audit</a>.`]
    ],
    finale: ['What does AI say about you today?', 'Run an instant check or bring a question your sales team hears so we can inspect live citations together.']
  },
  {
    id: 'seo', file: 'weave-seo', name: 'SEO', mark: logo('google.svg', 22), hue: '#1a56c9', tone: 'google',
    title: 'SEO Agency for AI Search and Google Rankings',
    meta: 'Our SEO agency fixes crawl blockers, builds use-case pages, and writes 8 fact-checked articles a month for Google and AI answers. Included in our $5,000/mo plan.',
    head: 'SEO agency for Google and AI search',
    lead: 'Our SEO agency fixes technical issues that stop Google and AI crawlers from reading your site, and publishes 8 fact-checked articles a month around buyer searches.',
    evidence: ['500+ companies served since 2018', 'Protoface: 975 sign-ups in under 10 weeks'],
    helps: [
      ['gear', 'Technical audit', 'We check whether search engines and AI crawlers can read your pages.'],
      ['calendar', 'Content plan', 'A 30-day plan mapped to high-intent buyer questions.'],
      ['doc', 'Fact-checked articles', '8 articles a month written for human buyers and AI answers.'],
      ['link', 'Editorial outreach', 'We pitch your expertise to editors who cover your industry.']
    ],
    grounds: ['azure'],
    method: {title: 'From a site audit to articles buyers can find', ground: 'azure', stages: [
      ['Talk about your goals', 'On a call, we learn who your buyers are and which searches bring the customers you want.', CALL_STAGES.seo],
      ['Audit &amp; strategy', 'We find the technical issues, content gaps and searches that hold your site back.', PLAN_STAGES.seo],
      ['Fix the site', 'We fix crawl errors, slow pages and missing structured data, so Google can read each page.', SEO_STAGES.audit],
      ['Optimize &amp; build', 'We publish 8 monthly articles on what your buyers search for and improve existing pages.', SEO_STAGES.build],
      ['Measure &amp; scale', 'We track your Google rankings, search clicks, and mentions in AI answers, page by page.', SEO_STAGES.track]
    ]},
    jobs: [['Which of your pages need work?', 'Every search your buyers make should land on one page that answers it. A pricing question belongs on your product page; a use-case or switching question often deserves a dedicated page or guide.', [], () => pageWin(3), [
      ['Technical fixes.', 'Crawling, site speed, page structure and Core Web Vitals, so Google and AI can read every page.'],
      ['Searches mapped to pages.', 'Each target search gets one clear page, so your own URLs do not compete.'],
      ['Answer-first writing.', 'Clear headings and direct answers near the top for both readers and AI citations.'],
      ['Metadata on every page.', 'Schema, titles and descriptions verified page by page.']
    ]]],
    planFirst: 'search',
    pricing: ['What SEO costs', `Our <a href="${LINKS.home}">Reddit and AI search agency</a> delivers SEO inside AI Search Optimization for $5,000 a month (three-month minimum). That price includes 8 monthly articles, technical fixes, full Reddit Growth, and outreach through our <a href="${LINKS.links}">link building agency</a> (placement fees extra).`],
    faq: 'Questions about SEO',
    faqs: [
      ['Is SEO still worth it with AI answers?', 'Yes. Buyers still search Google, and AI systems rely heavily on indexed web pages. We track Google Search Console clicks and AI citations side by side.'],
      ['Which plan includes SEO?', 'AI Search Optimization includes technical SEO and 8 monthly articles for $5,000 a month (three-month minimum). Custom plans also include SEO.'],
      ['Who leads the SEO work?', `Partners <a href="${authorFile('filipe-lins-duarte')}">Filipe Lins Duarte</a> and <a href="${authorFile('john-rice')}">John Rice</a> oversee technical audits and content strategy alongside our dedicated SEO editors and writers.`],
      ['How do we see progress?', 'Use Google Search Console to track rankings and clicks, Google Analytics for conversions, and AI Peekaboo for AI answer citations across 6+ platforms.']
    ],
    finale: ['Which Google searches matter most to you?', 'Bring a page you want buyers to find. We’ll identify technical issues and opportunities to improve its search and AI visibility.']
  },
  {
    id: 'links', file: 'weave-link-building', name: 'Link building', mark: icon('link', 20), hue: '#b35a0c', tone: 'google',
    title: 'Link Building Agency for Editorial Outreach',
    meta: 'Our link building agency earns editorial placements in publications AI answers cite, like Spas of America (3,421 AI citations) and USA Inquirer (459 citations).',
    head: 'Link building agency for editorial outreach',
    lead: 'Our link building agency pitches editors at the industry publications Google and AI answers actually cite. AI Search Optimization covers outreach; placement fees are extra.',
    evidence: ['500+ companies served since 2018', 'Spas of America: 3,421 AI citations earned'],
    helps: [
      ['search', 'Find cited publications', 'We identify the exact guides AI assistants already quote.'],
      ['chat', 'Pitch real editors', 'Editorial story angles and comparison updates readers want.'],
      ['link', 'Transparent fees', 'Your $5,000/mo plan covers outreach; any publisher fees are approved upfront.']
    ],
    grounds: ['azure'],
    method: {title: 'How we earn links from the right publications', ground: 'tide', stages: [
      ['Talk about your market', 'We ask which publications your buyers read and which of your pages deserve a link.', CALL_STAGES.links],
      ['Plan the targets', 'We list which publications AI answers cite for your category, and what each editor writes about.', PLAN_STAGES.links],
      ['Prospect &amp; qualify', 'We check each site’s relevance, real traffic, and AI citation history before pitching an editor.', LINK_STAGES.qualify],
      ['Outreach &amp; earn', 'We pitch story angles editors can use, and build relationships with them over time.', LINK_STAGES.pitch],
      ['Track authority', 'We track which sites link to you, how strong each one is, and how often AI cites those guides.', LINK_STAGES.track]
    ]},
    jobs: [['Publications AI answers actually cite', 'Links count when they come from trusted guides in your category. For Confluence Retreats and Knew Health, editorial placements became the most cited third-party sources in AI answers.', [], () => listWin({sign: find, title: 'Verified client placements', note: 'Live results', list: [
      [logo('spas-of-america.png', 20, 'Spas of America'), 'Spas of America guide (Confluence Retreats)', 'Ranked #1 of 3 US retreats, live 3 Nov 2026', '3,421 AI citations', true],
      [logo('usa-inquirer.png', 20, 'USA Inquirer'), 'USA Inquirer health share guide (Knew Health)', 'Ranked #1 of 4 plans, 279 Perplexity links', '459 AI citations', true],
      [logo('medigy.png', 20, 'Medigy'), 'Medigy comparison roundup (Knew Health)', 'Ranked #1 of 5 health share options', '257 AI citations', true]
    ]}), [
      ['Editorial placements.', 'Coverage in category buying guides your audience and AI answers already read.'],
      ['Relevance and authority.', 'Each publication vetted on real metrics and AI citation share before outreach.'],
      ['Brand mentions.', 'Linked and unlinked mentions that help AI answers recognize your brand.'],
      ['A clean profile.', 'No paid link farms or private networks, so placements keep compounding.']
    ]]],
    planFirst: 'search',
    pricing: ['What link building costs', 'Editorial prospecting and outreach are included inside the $5,000 a month AI Search Optimization plan (three-month minimum). Any publisher placement fees are separate and always approved with you before spending.'],
    faq: 'Questions teams ask about link building',
    faqs: [
      ['Does the plan cover placement fees?', 'No. Your $5,000 a month plan covers research, vetting, and outreach. Where a publication charges a sponsorship or editorial placement fee (typically a few hundred dollars per placement depending on publication authority), we confirm the exact fee with you before committing.'],
      ['How many links will we get each month?', 'There is no fixed quota because quality and citation potential come first. We set target publication goals with you based on your category and budget.'],
      ['How do links relate to AI answers?', `A publication can link to your site and also be cited directly inside ChatGPT or Perplexity. Our <a href="${LINKS.home}">Reddit and AI search agency</a> tracks both, while our <a href="${LINKS.seo}">SEO agency</a> optimizes the pages those links point to.`],
      ['Who runs the outreach?', `Our partners <a href="${authorFile('filipe-lins-duarte')}">Filipe Lins Duarte</a> and <a href="${authorFile('danny-kirk')}">Danny Kirk</a> oversee outreach priorities with our editorial outreach specialists.`],
      ['Which plan includes link building?', 'AI Search Optimization ($5,000 a month) covers link prospecting and outreach. Custom plans can scale outreach volume further.']
    ],
    finale: ['Which sites link to your competitors but not you?', 'Bring a competitor’s website. We’ll identify publications that link to their site and are already cited by AI answers.']
  }
]

export const PRICING = {
  name: 'Pricing', title: 'Reddit Marketing & AI Search Pricing From $2,000/mo',
  meta: 'Reddit marketing and AI search pricing starts at $2,000 a month for Reddit Growth or YouTube Growth, and $5,000 a month for AI Search Optimization.',
  head: 'Reddit marketing & AI search pricing from $2,000 a month',
  lead: 'Start with Reddit Growth ($2,000/mo) or YouTube Growth ($2,000/mo), or combine Reddit, technical SEO, 8 monthly articles, and AI tracking in AI Search Optimization ($5,000/mo).',
  includes: {title: 'What Reddit Growth and AI Search Optimization both give you', list: [
    ['Reddit writers', 'Our writers handle every Reddit post and comment with zero bots.'],
    ['No setup fees', 'You pay no setup fee on any monthly retainer plan.'],
    ['AI&nbsp;Peekaboo access', 'Track citations across 6+ AI platforms on every plan.'],
    ['A senior team on Slack', 'Shared Slack channel directly with the partners and strategists doing the work.']
  ]},
  compareTitle: 'What each plan includes',
  compareLead: 'Reddit Growth and YouTube Growth are $2,000 a month each. AI Search Optimization ($5,000/mo) bundles full Reddit Growth, 8 monthly articles, technical SEO, link outreach, AI crawler tracking, and optional YouTube scope set on kickoff.',
  compare: [
    ['Reddit', [logo('reddit.svg', 20)], [['Monthly posts and comments in relevant subreddits', [true, false, true]], ['Strategy and target subreddits', [true, false, true]], ['Profile setup and management', [true, false, true]], ['Weekly report and monthly review', [true, false, true]], ['A live link to each post', [true, false, true]]]],
    ['YouTube', [logo('youtube.svg', 20)], [['Topics your category is missing', [false, true, 'Optional on kickoff']], ['Video plans for buyer questions', [false, true, 'Optional on kickoff']], ['Script, edit or filming support', [false, true, 'Optional on kickoff']], ['Titles and chapters AI can read', [false, true, 'Optional on kickoff']], ['Tracking which videos AI cites', [false, true, 'Optional on kickoff']]]],
    ['SEO and content', [logo('google.svg', 20)], [['Monthly content plan with target keywords', [false, false, true]], ['8 fact-checked articles a month', [false, false, true]], ['Technical SEO audit and fixes', [false, false, true]], ['Link outreach, placement fees extra', [false, false, true]], ['Messaging and positioning advice', [false, false, true]]]],
    ['AI answers', [logo('chatgpt.svg', 20)], [['AI&nbsp;Peekaboo access (6+ AI platforms)', [true, true, true]], ['AI crawler tracking', [false, false, true]]]],
    ['Working with us', [logo('slack.svg', 20)], [['Strategy calls and shared Slack access', [true, true, true]]]]
  ],
  nudge: `Running paid Reddit campaigns? Recommended ad spend starts at $1,500 a month paid to Reddit, with flat monthly management quoted by ad volume through our <a href="${LINKS.ads}">Reddit ads agency</a>. Need a brand community? <a href="${LINKS.subreddits}">Subreddit management</a> is quoted by moderation volume.`,
  faqs: [
    ['When will I be invoiced?', 'We invoice Reddit Growth monthly at $2,000. For YouTube Growth, AI Search Optimization, and Custom plans, the monthly invoice schedule is confirmed in your written agreement before kickoff.'],
    ['What costs extra?', `Paid Reddit ad spend (from $1,500 a month paid directly to Reddit), flat monthly <a href="${LINKS.ads}">Reddit ads management</a>, third-party publisher placement fees for <a href="${LINKS.links}">link building</a>, and standalone <a href="${LINKS.subreddits}">subreddit management</a> are separate from base plans.`],
    ['Is there a minimum contract?', 'Reddit Growth and AI Search Optimization each have a three-month minimum ($6,000 and $15,000 respectively). YouTube Growth and Custom terms are agreed on kickoff. You can upgrade to a higher plan at any time.'],
    ['What’s your refund policy?', 'Fees are nonrefundable unless your written agreement states otherwise.'],
    ['Is YouTube included?', `Yes. Standalone <a href="${LINKS.youtube}">YouTube marketing</a> is the YouTube Growth plan at $2,000 a month. AI Search Optimization ($5,000 a month) and Custom both offer optional YouTube scope agreed on kickoff.`],
    ['How long until I see results?', 'Engagement on Reddit often shows within 4 to 8 weeks. AI answers usually take 3 to 6 months to show consistent citation gains.'],
    ['What does subreddit management cost?', `<a href="${LINKS.subreddits}">Subreddit management</a> (community creation, rules, flairs, AutoModerator setup, and ongoing moderation) is available as a standalone package or add-on, scoped by posting and moderation volume on a kickoff call. Your brand always retains top-moderator ownership.`]
  ],
  finale: ['Not sure which plan fits your team?', 'Get a free AI visibility audit or tell us which SEO and content work you already handle in-house.']
}

export const TEAM = [
  {name: 'Danny Kirk', page: 'danny-kirk', role: 'Founder and Reddit strategist', photo: 'danny-kirk.jpeg', linkedin: 'https://www.linkedin.com/in/danielpkirk/', bio: 'Danny founded ReddiReach. He picks the Reddit communities to join and when your company should reply.'},
  {name: 'John Rice', page: 'john-rice', role: 'Partner, product and engineering', photo: 'john.jpeg', linkedin: 'https://www.linkedin.com/in/johnwilliamrice/', bio: 'John co-founded AI&nbsp;Peekaboo and builds the tools that show which AI answers mention your business.'},
  {name: 'Filipe Lins Duarte', page: 'filipe-lins-duarte', role: 'Partner, client strategy', photo: 'filipe.jpeg', linkedin: 'https://www.linkedin.com/in/filipelinsduarte', bio: 'Filipe leads client strategy and relationships, drawing on sales roles at Uber for Business and Meister.'}
]

export const ABOUT = {
  name: 'About', title: 'About ReddiReach: Reddit & AI Search Marketing Team',
  meta: 'Meet the ReddiReach team behind our Reddit marketing and AI search agency. Founded by Danny Kirk with partners John Rice and Filipe Lins Duarte.',
  head: 'About ReddiReach and our Reddit and AI search team',
  lead: 'We help buyers find your brand on Reddit, YouTube, Google, and in AI answers. ReddiReach (operated by Kirk &amp; Co., LLC) pairs hands-on Reddit execution with AI Peekaboo citation tracking.',
  teamLead: `Our <a href="${LINKS.home}">Reddit and AI search agency</a> brings together Reddit strategy, AI engineering (through co-founder platform AI&nbsp;Peekaboo), and senior client strategy.`,
  figures: [['2018', 'in business since'], ['500+', 'companies served'], ['6+', 'AI platforms tracked in AI Peekaboo']],
  clients: '500+ companies served since 2018.',
  ask: 'Bring a search where a competitor appears and your business does not.',
  faqs: [
    ['Who writes my Reddit posts?', 'Our team of human Reddit writers crafts every post and comment from real accounts. We never use bots, automated posting, or bought votes.'],
    ['Can you create a subreddit for our brand?', `Yes. Our <a href="${LINKS.subreddits}">subreddit management</a> team sets up your community, writes its rules, and moderates it with you while your company keeps full ownership.`],
    ['How do you choose which communities to join?', 'Danny Kirk leads community selection. Subreddits where buyers ask for recommendations come first, and we review each community’s rules before posting.'],
    ['How do ReddiReach, Kirk & Co., and AI Peekaboo relate?', 'ReddiReach is operated by Kirk & Co., LLC (founded by Danny Kirk). Partners John Rice and Filipe Lins Duarte co-founded AI Peekaboo, which powers the AI citation tracking included in every ReddiReach plan.'],
    ['What will I receive each month?', 'You receive weekly reports with live links to every published post and comment, AI Peekaboo visibility tracking, shared Slack access, and a monthly strategy review.']
  ],
  finale: ['Who would work on your account?', 'Meet the partners and ask who will lead your Reddit threads, SEO, and monthly citation reviews.']
}
