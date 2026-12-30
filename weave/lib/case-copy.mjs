const sign = n => n < 0 ? '−' : '+'
export const rise = (from, to) => `${sign(to - from)}${Math.abs(Math.round((to - from) / from * 100))}%`
export const points = (from, to) => `${sign(to - from)}${Math.abs(to - from).toFixed(1)} pts`

export const CONFLUENCE = {
  id: 'confluence', file: 'weave-case-confluence-retreats', client: 'Confluence Retreats', name: 'Confluence Retreats case study',
  author: ['Filipe Lins Duarte', 'filipe-lins-duarte'], date: '27 Dec 2026', published: '2026-12-27',
  title: 'Confluence Retreats Case Study: 33% to 44% of AI Answers',
  meta: 'Confluence Retreats case study: a legal psilocybin retreat went from 33% to 44% of AI answers in six weeks, with a guest post, a subreddit and an AMA.',
  head: 'Confluence Retreats case study: 44% of AI answers',
  lead: `Confluence Retreats wanted to be the answer when someone asks ChatGPT or Google for a legal psilocybin retreat. In six weeks, its share of AI answers rose from 33% to 44%. Each figure in this Confluence Retreats case study is dated and sourced.`,
  mark: 'confluence-retreats-mark.png', menu: 'From 33% to 44% of AI answers',
  glance: 'In six weeks',
  top: [
    [['chatgpt.svg', 'gemini.svg', 'perplexity.svg'], '43.8%', 'of AI answers name Confluence Retreats, up from 33.0%'],
    [['google.svg'], '56.7%', 'of Google AI Mode answers name Confluence, up from 20.5%'],
    [['semrush.svg'], '84%', 'Semrush visibility across its tracked Google searches, up from 68%']
  ],
  snapshot: {client: 'A nonprofit psilocybin retreat in Ashland, Oregon', period: 'October to December 2026', measured: [['eyes.png', 'AI&nbsp;Peekaboo'], ['gsc.png', 'Search Console'], ['semrush.svg', 'Semrush']]},
  challenge: {
    ground: 'silver',
    lead: 'In late October, AI answers named Confluence barely more often than the next retreat, and its main search on Google sat on page two.',
    points: [['33.0% against 31.9%.', 'Across 71 questions, AI answers named the next retreat almost as often as Confluence.'], ['19th on Google.', '“Psilocybin retreat”, searched 1,900 times a month, sat on page two in late October.', 'google.svg'], ['A site AI could not read well.', '101 pages jumped from the title to small headings, and the homepage did not answer first whether the retreat is legal.']],
    win: {title: 'Confluence in late October', rows: [
      ['eyes.png', 'AI answers that name Confluence', '71 questions, five AI assistants', '33.0%'],
      ['eyes.png', 'AI answers that name the next retreat', 'The same questions, the same week', '31.9%'],
      ['google.svg', '“Psilocybin retreat” on Google', '1,900 searches a month', '19th'],
      ['eyes.png', 'Asked for a legal option in the US', 'Over Mexico or Costa Rica', '17%']
    ]}
  },
  approach: 'We worked in three places: the site itself, a travel guide that buyers read, and Reddit.',
  work: [
    {title: 'Pages that answer what buyers ask', ground: 'azure',
      lead: 'We rewrote the homepage, fact-checked the blog and fixed the structure of 101 pages, so Google and AI answers can read the site.',
      points: [['Homepage, 26 Oct.', 'It now answers first whether the retreat is legal, what it costs and what it includes.'], ['66 blog posts, from 23 Oct.', 'Each checked against Oregon’s rules and published studies, with its author named.'], ['101 pages, 8 Nov.', 'Pages that jumped from the title to small headings now have a clear structure.']],
      win: {sign: 'gsc.png', title: 'The site work', note: 'Oct to Nov', rows: [['doc', 'Homepage rewritten', 'Legal, cost and what it includes', 'Done'], ['doc', 'Blog posts fact-checked', 'Against Oregon’s rules and studies', '66'], ['doc', 'Pages with clear headings', 'From the title to each section', '101'], ['google.svg', '“Psilocybin retreat”', 'Google rank in late October', '19th']]}},
    {title: 'A guest post that AI answers cite', ground: 'sand',
      lead: 'We placed a guest post on Spas of America that compares the legal psilocybin retreats in the US, so buyers who ask AI read about Confluence first.',
      points: [['Spas of America, 3 Nov.', 'A travel site with a domain rating of 55 published the guest post.', 'spas-of-america.png'], ['First of three retreats.', 'Its guide to the best psilocybin retreats in the US lists Confluence first.'], ['3,421 AI citations.', 'AI answers linked to the guest post 3,421 times by 26 Dec.']],
      link: ['https://www.spasofamerica.com/2026/11/03/the-best-psilocybin-retreats-in-the-us/', 'Read the guest post', 'spas-of-america.png'],
      shot: ['spas-rank.jpg', 'Spas of America’s article The Best Psilocybin Retreats in the US, with Confluence Retreats listed first', 'Spas of America, published 3 Nov 2026. Confluence is first of three retreats.']},
    {title: 'A subreddit and a live AMA', ground: 'flare',
      lead: 'We started r/LegalPsilocybin for questions about state laws and costs, and Myles Katz answered questions live in r/PsychedelicTherapy.',
      points: [['r/LegalPsilocybin, 9 Nov.', '16 posts on state laws and costs, about 1,500 views in the first three weeks.', 'reddit.svg'], ['A live AMA, 22 Dec.', 'Two hours of answers, with the moderators’ approval: 45 upvotes and 65 comments.'], ['248 AI citations.', 'AI answers linked to the AMA thread 248 times in its first 10 days.']],
      shot: ['reddit-ama.jpg', 'The Confluence Retreats AMA in r/PsychedelicTherapy, with 45 upvotes and 65 comments', 'r/PsychedelicTherapy, 22 Dec 2026: 45 upvotes and 65 comments. Text shortened.']}
  ],
  results: {
    title: 'The results',
    lead: 'AI answers: 71 questions asked across five AI assistants, 26 Oct to 1 Nov against 4 to 10 Dec, in AI&nbsp;Peekaboo. Google: Search Console, 17 Oct to 13 Nov against the 28 days before, and Semrush.',
    groups: [
      ['ai', 'In AI answers', [['28.5%', 'share of voice, up from 26.0%'], ['1,088', `mentions a week, up from 798 (${rise(798, 1088)})`], ['45 of 71', 'questions name the retreat more often']]],
      ['google', 'On Google', [[rise(13884, 23490), 'impressions in 28 days, 23,490 vs 13,884'], ['12.3', 'average position, improved from 14.3'], ['5th', 'for “psilocybin retreat” on Google, 4 Nov']]]
    ]
  },
  assistants: {
    title: 'How each AI assistant changed in six weeks', lead: 'Every assistant named Confluence more often. Google AI Mode moved most.',
    before: '26 Oct to 1 Nov', after: '4 to 10 Dec',
    rows: [['google.svg', 'AI Mode', 20.5, 56.7], ['perplexity.svg', 'Perplexity', 33.4, 39.8], ['gemini.svg', 'Gemini', 36.2, 40.6], ['google.svg', 'AI Overviews', 45.8, 50.0], ['chatgpt.svg', 'ChatGPT', 28.4, 31.8]],
    total: ['All five', 33.0, 43.8]
  },
  google: {
    title: 'Reddit threads on Google',
    lead: 'We searched Google five times for each question on 29 Dec 2026 (US, desktop, DataForSEO). 5 of 21 buyer questions showed a thread: the AMA for the first search, r/LegalPsilocybin posts for the others.',
    rows: [
      ['legal psilocybin retreat oregon', 'AI Overview', '4 of 5'],
      ['legal psilocybin retreat oregon', '7th-8th, page 1', '5 of 5'],
      ['psilocybin dosage oregon', '7th, page 1', '5 of 5'],
      ['traveling to oregon for psilocybin', '7th-10th, page 1', '3 of 4']
    ]
  },
  cited: {
    title: 'How the work shows up in AI answers', lead: 'Each citation counted is an AI answer linking to the page. The count ends on 26 Dec 2026.',
    rows: [['spas-of-america.png', 'Spas of America guide', '3 Nov', '3,421'], ['reddit.svg', 'r/PsychedelicTherapy AMA', '16 Dec', '248'], ['reddit.svg', 'r/LegalPsilocybin posts', '9 Nov', '19']]
  },
  ask: 'Want buyers to hear your name when they ask AI? Book a call and tell us what they search for.',
  services: ['geo', 'seo', 'links', 'subreddits', 'reddit'],
  card: 'A legal psilocybin retreat in Oregon went from 33% to 44% of AI answers in six weeks.',
  finale: ['Want AI answers to name you when buyers ask?', 'Book a call. We’ll look at the questions your buyers ask and which companies AI answers name today.']
}

export const KNEW = {
  id: 'knew', file: 'weave-case-knew-health', client: 'Knew Health', name: 'Knew Health case study',
  author: ['Filipe Lins Duarte', 'filipe-lins-duarte'], date: '27 Dec 2026', published: '2026-12-27',
  title: 'Knew Health Case Study: 7% to 19% of AI Overviews',
  meta: 'Knew Health case study: a health share went from 7% to 19% of Google AI Overviews in five weeks, with a USA Inquirer guide and its own subreddit.',
  head: 'Knew Health case study: 19% of AI Overviews',
  lead: `Knew Health wanted to be named when people ask Google or ChatGPT which health share to join. In five weeks, its share of Google’s AI Overviews rose from 7% to 19%. Each figure in this Knew Health case study is dated and sourced.`,
  mark: 'knew-health-mark.png', menu: 'From 7% to 19% of Google AI Overviews',
  glance: 'In five weeks',
  top: [
    [['google.svg'], '19.4%', 'of Google AI Overviews name Knew Health, up from 7.4%'],
    [['google.svg'], '16.4%', 'of Google AI Mode answers name Knew Health, up from 7.7%'],
    [['chatgpt.svg', 'gemini.svg', 'perplexity.svg'], '13.7%', 'of answers across six AI assistants name it, up from 10.2%']
  ],
  snapshot: {client: 'A medical cost sharing membership', period: 'July to December 2026', measured: [['eyes.png', 'AI&nbsp;Peekaboo']]},
  challenge: {
    ground: 'silver',
    lead: 'In mid-November, AI answers to the questions people ask before they join a health share rarely named Knew Health.',
    points: [['One answer in ten.', '10.2% of answers across six AI assistants named Knew Health, 13 to 19 Nov.'], ['Fewer still on Google.', 'Google’s AI Overviews named it in 7.4% of answers to the same questions.', 'google.svg'], ['Its subreddit name was taken.', 'r/knewhealth already belonged to someone else, so the official community needed a new name.', 'reddit.svg']],
    win: {title: 'Knew Health in mid-November', rows: [
      ['eyes.png', 'AI answers that name Knew Health', '58 health share questions, six assistants', '10.2%'],
      ['google.svg', 'Google AI Overviews that name it', 'The same questions, 13 to 19 Nov', '7.4%'],
      ['eyes.png', 'The 10 questions buyers ask first', 'Before the USA Inquirer guide went live', '1.8%'],
      ['reddit.svg', 'r/knewhealth', 'The name was already taken', 'Taken']
    ]}
  },
  approach: 'We worked in two places: the health share guides that buyers read, and Reddit.',
  work: [
    {title: 'Ranked first in the guides buyers read', ground: 'azure',
      lead: 'We placed Knew Health in health share guides on news and health sites that AI answers cite. The USA Inquirer guide ranks it first of four plans.',
      points: [['USA Inquirer, 2 Nov.', 'A news site with a domain rating of 84, with two links to Knew Health.', 'usa-inquirer.png'], ['Medigy, 17 Aug.', 'A health share roundup that ranks Knew Health first of five plans.', 'medigy.png'], ['Two more guides, Jul to Aug.', 'Two other health share guides list Knew Health as well.']],
      link: ['https://usa.inquirer.net/214142/health-share-plans', 'Read the USA Inquirer guide', 'usa-inquirer.png'],
      shot: ['inquirer-rank.jpg', 'The USA Inquirer guide to the best health share plans, with Knew Health ranked first', 'USA Inquirer, published 2 Nov 2026. Knew Health is first of four plans.']},
    {title: 'A subreddit of its own', ground: 'flare',
      lead: 'The name r/knewhealth was taken, so we started r/KnewHealthShare: an official community for questions about health shares and self-pay care.',
      points: [['27 posts, 11 Nov to 24 Dec.', 'Answers from Knew Health’s account, such as whether you can join at any time.'], ['Replies in other subreddits.', 'Its brand account answered buyers’ questions, and 80% of its replies stayed live in December.'], ['Cited in Google’s answers.', 'Google’s AI Overview cites its thread on whether you can join a health share at any time.', 'google.svg']],
      shot: ['reddit-knewhealthshare.jpg', 'The r/KnewHealthShare subreddit, the official Knew Health community, created on 10 Nov 2026', 'r/KnewHealthShare, created 10 Nov 2026, with posts from Knew Health’s account.']}
  ],
  results: {
    title: 'The results',
    lead: 'AI answers: 58 questions asked every day across six AI assistants, 13 to 19 Nov against 20 to 26 Dec, in AI&nbsp;Peekaboo. Citations: every answer that linked to the page, to 26 Dec.',
    groups: [
      ['ai', 'In AI answers', [[rise(141, 189), 'more answers a week name Knew Health: 189, up from 141'], ['3.9%', 'of all answers cited the Inquirer guide, 20 to 26 Dec'], ['7', 'AI assistants cite the Inquirer guide, led by Perplexity']]],
      ['google', 'On Google search', [['10&nbsp;of&nbsp;21', 'buyer questions showed its thread on Google or in AI answers'], ['4', 'weeks from opening the subreddit to its threads on Google'], ['23', 'pages of r/KnewHealthShare in Google’s index by 29 Dec']]]
    ]
  },
  assistants: {
    title: 'How each AI assistant changed in five weeks', lead: 'Google’s AI Overviews and AI Mode moved most. Perplexity and ChatGPT named Knew Health less often.',
    before: '13 to 19 Nov', after: '20 to 26 Dec',
    rows: [['google.svg', 'AI Overviews', 7.4, 19.4], ['google.svg', 'AI Mode', 7.7, 16.4], ['gemini.svg', 'Gemini', 4.3, 7.8], ['claude.svg', 'Claude', 22.1, 23.7], ['perplexity.svg', 'Perplexity', 13.4, 10.8], ['chatgpt.svg', 'ChatGPT', 6.7, 4.7]],
    total: ['All six', 10.2, 13.7]
  },
  google: {
    title: 'Reddit threads on Google',
    lead: 'Each search ran five times on 29 Dec 2026, Google in the US, desktop, with DataForSEO. Forums is Google’s Discussions and forums box.',
    rows: [
      ['can i join a health share at any time', 'AI Overview', '3 of 4'],
      ['how health share pricing works for families', 'AI Overview', '2 of 4'],
      ['do health shares offer preventive care', 'Forums, page 1', '2 of 5'],
      ['naturopath with a health share', 'AI Mode', '2 of 4'],
      ['health share myths', '10th, page 1', '2 of 5']
    ]
  },
  cited: {
    title: 'How the work shows up in AI answers', lead: 'A citation is an AI answer that links to the page. Counts run to 26 Dec 2026.',
    rows: [['usa-inquirer.png', 'USA Inquirer guide', '2 Nov', '459'], ['medigy.png', 'Medigy roundup', '17 Aug', '257'], ['reddit.svg', 'r/KnewHealthShare', '10 Nov', '75']]
  },
  ask: 'Want your company named in more AI answers? Book a call and tell us what your buyers ask before they join.',
  services: ['links', 'subreddits', 'reddit', 'geo'],
  card: 'A medical cost sharing membership went from 7% to 19% of Google AI Overviews in five weeks.',
  finale: ['Ready to be named when buyers ask AI?', 'Book a call. We’ll look at what your buyers ask and which sources AI answers cite today.']
}


export const RESULTS = [CONFLUENCE, KNEW].map(c => ({id: c.id, name: c.client, title: c.name, mark: c.mark, line: c.menu, card: c.card, services: c.services}))
