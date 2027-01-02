import {LINKS} from './facts.mjs'

export const SHADOWBAN = {
  title: 'Reddit Shadowban Checker: Free Instant Account Test',
  meta: 'Run an instant Reddit shadowban check on any public username, then follow our 4-step manual guide to verify removed posts, inbox notices, and appeals.',
  name: 'Shadowban checker',
  head: 'Free Reddit shadowban checker',
  lead: 'Enter any public Reddit username for an instant profile visibility check via our live checker, then follow the 4-step inbox and post verification guide below.',
  checksTitle: 'Verify removed posts and inbox notices in four steps',
  checksLead: 'The instant check inspects Reddit’s public profile endpoint. Follow these four steps to confirm whether a single post was filtered or a ban notice sits in your inbox.',
  appeals: 'https://www.reddit.com/appeals',
  guide: 'shadowbanned-on-reddit-2026-fixes-and-safe-posting-system',
  guideLabel: 'Read the full shadowban guide',
  checks: [
    ['Public profile check while logged out', 'Open reddit.com/user/YOUR_USERNAME in a private browser window where you are signed out. If the profile loads normally, your account is publicly visible. A missing profile alone does not prove a shadowban: double-check the spelling and your inbox too.'],
    ['Direct link to a recent post or comment', 'Open one recent post or comment by its direct URL while signed out. If your profile loads but the post shows "[Removed by moderator]" or disappears, AutoModerator or a community filter hid that specific contribution.'],
    ['Reddit inbox and ban banners', 'Sign back into Reddit and check your inbox messages plus any red banner at the top of the page. Temporary suspensions and subreddit bans appear here even when your public profile still loads.'],
    ['File a single appeal if flagged by mistake', 'If your account appears restricted and you believe it was flagged by mistake, sign in and <a href="https://www.reddit.com/appeals" target="_blank" rel="noopener noreferrer">submit an appeal at reddit.com/appeals</a>. Submit once; repeat appeals can slow review.']
  ],
  faqTitle: 'Shadowban questions',
  faqs: [
    ['What is a Reddit shadowban?', 'When an account is shadowbanned, you can still post and comment while logged in, but other Reddit users cannot see your profile, posts, or votes. Reddit’s help center notes accounts can be flagged for spam or inauthentic activity.'],
    ['How does this instant checker work?', 'When you enter a public Reddit username, our server queries Reddit’s public profile endpoint as a logged-out visitor and classifies the response as visible, not found, suspended, or temporarily unavailable if Reddit rate-limits the lookup. We do not store your username.'],
    ['Can my posts be hidden even if my profile is visible?', 'Yes. Individual subreddits can ban your account, or AutoModerator, spam filters, and Crowd Control can remove a single post while your profile stays public. Check the direct post link while logged out to confirm.'],
    ['How do I avoid getting our brand account flagged?', `Follow each subreddit’s rules, disclose your affiliation honestly, avoid automated tools or bought votes, and keep brand links helpful rather than promotional. Explore our <a href="${LINKS.reddit}">Reddit marketing services</a> or <a href="${LINKS.reputation}">Reddit reputation management</a> if you want our team to handle replies safely.`]
  ],
  finale: ['Want a human team running your brand’s Reddit presence safely?', 'We write rule-compliant posts and replies from your verified company profile, log every live link weekly, and track AI citations in AI Peekaboo. Plans start at $2,000 a month.']
}

export const FREE_AUDIT = {
  title: 'Free AI Visibility & Reddit Audit | ReddiReach',
  meta: 'Check how ready your website is for AI search crawlers in seconds. Score live HTTPS, robots.txt AI crawler access, llms.txt, structured data, and page readiness for free.',
  name: 'Free AI visibility audit',
  head: 'Free Reddit & AI visibility audit',
  lead: 'Enter your website URL for an instant technical AI-search readiness score measured live across HTTPS, robots.txt AI crawlers, llms.txt, structured data, and page metadata. Add your email if you want our partners to run live Reddit thread and AI Peekaboo citation checks too.',
  faqTitle: 'Questions about the free audit',
  faqs: [
    ['What does the instant audit check?', 'Our live scorer inspects your site over HTTPS, parses robots.txt for AI crawler blocks, checks llms.txt availability, and verifies Schema.org structured data, canonical tags, Open Graph tags, meta descriptions, heading structure, and mobile viewport tags. Live ChatGPT, Perplexity, Google AI Overview, and Reddit citations are checked manually during partner review.'],
    ['Do I have to book a call to see my score?', 'No. Your technical readiness score and three measured category breakdowns appear immediately on this page as soon as the check completes.'],
    ['What happens if I include my email and a buyer question?', 'Our partners review your domain in AI Peekaboo and Reddit Search, then follow up with real buyer threads and cited competitor sources for your category.'],
    ['How much do ReddiReach retainers cost?', `Reddit Growth and YouTube Growth start at $2,000 a month, and AI Search Optimization (combining Reddit, 8 monthly articles, technical SEO, link outreach, and AI tracking) is $5,000 a month. Compare full scope on our <a href="${LINKS.pricing}">pricing page</a>.`]
  ],
  finale: ['Want us to walk through live AI Peekaboo citations for your brand?', 'Book a 15-minute strategy call with Danny, John, or Filipe and bring 3 buyer questions from recent sales calls.']
}
