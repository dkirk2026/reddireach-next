const sign = n => n < 0 ? '−' : '+'
export const rise = (from, to) => `${sign(to - from)}${Math.abs(Math.round((to - from) / from * 100))}%`
export const points = (from, to) => `${sign(to - from)}${Math.abs(to - from).toFixed(1)} pts`

export const CONFLUENCE = {
  id: 'confluence', file: 'weave-case-confluence-retreats', client: 'Confluence Retreats', name: 'Confluence Retreats case study',
  title: 'Confluence Retreats case study | 44% of AI answers',
  meta: 'How Confluence Retreats grew from 33% to 44% of tracked AI answers in six weeks, then reached about 9,000 views with a Reddit AMA.',
  head: 'Confluence Retreats appeared in 44% of AI answers',
  lead: 'In six weeks, the share of AI answers naming Confluence Retreats rose from 33% to 44%. We also built a Reddit community where people could ask about cost, travel and state rules.',
  mark: 'confluence-retreats-mark.png', menu: 'From 33% to 44% of AI answers',
  glance: 'Search and community results',
  top: [
    [['eyes.png'], '43.8%', 'of tracked AI answers named Confluence, up from 33.0%'],
    [['reddit.svg'], '9,000', 'estimated views of the live Q&A thread on Reddit'],
    [['chatgpt.svg', 'gemini.svg', 'perplexity.svg'], '248', 'AI answers linked to the AMA thread']
  ],
  snapshot: {client: 'A nonprofit retreat in Ashland, Oregon', period: 'Oct to Dec 2026', measured: [['eyes.png', 'AI&nbsp;Peekaboo'], ['gsc.png', 'Search Console'], ['semrush.svg', 'Semrush'], ['reddit.svg','Reddit']]},
  challenge: 'People weighing a trip to Oregon wanted to know what a retreat costs, what happens during a session and how the rules differ by state. Confluence ranked 19th on Google for “psilocybin retreat”.',
  approach: 'We used those questions to plan Reddit discussions, improve the retreat’s website and write a travel guide. We tracked which sources Google and AI assistants showed to prospective guests.',
  work: [
    {title: 'What people asked on Reddit', ground: 'flare',
      lead: 'We published 20 community posts in r/LegalPsilocybin, a subreddit we started for prospective guests. The first 15 drew about 1,500 views in three weeks.',
      points: [
        ['Start with the laws.', 'Our post on where psilocybin is legal in the US drew over 400 views.'],
        ['Compare locations.', 'Our Oregon and Colorado comparison drew about 160 views.'],
        ['Join existing conversations.', 'From October through December, we posted 23 replies from the retreat’s account. Of those, 19 were still live when we checked.', 'reddit.svg']
      ],
      win: {sign:'reddit.svg', title:'Reddit threads on Google', note:'29 Dec', rows:[
        ['google.svg','“psilocybin dosage oregon”','Page one in all five checks','7th'],
        ['google.svg','“traveling to oregon for psilocybin”','Page one in three of four checks','7th to 10th'],
        ['reddit.svg','Community posts','In r/LegalPsilocybin by December','20'],
        ['eyes.png','AI citations','Links to community posts by 26 Dec','19']
      ]}},
    {title: 'A live Q&A with the retreat team', ground: 'sand',
      lead: 'We worked with the moderators of r/PsychedelicTherapy on an Ask Me Anything (AMA). Myles Katz spent two hours answering questions live.',
      points: [
        ['Invite questions early.', 'We opened the thread on 16 December, six days before the event, and shared it in three related communities.'],
        ['Let potential guests ask directly.', 'The discussion drew 65 comments and 45 upvotes.'],
        ['Reach people searching later.', 'For “legal psilocybin retreat oregon”, the AMA ranked on page one in all five Google checks.', 'google.svg']
      ],
      link: ['https://www.reddit.com/r/PsychedelicTherapy/comments/1ymddot/i_run_a_legal_psilocybin_retreat_in_oregon_ama_on/', 'Read the Reddit AMA', 'reddit.svg'],
      shot: ['reddit-ama.jpg', 'The public Confluence Retreats Q&A in r/PsychedelicTherapy', 'The live Q&A on 22 December drew 65 comments.']},
    {title: 'A clearer comparison for prospective guests', ground: 'azure',
      lead: 'We rewrote the homepage around cost, eligibility and what a stay includes. We also wrote a comparison for readers still deciding where to go.',
      points: [
        ['Check the facts.', 'We reviewed 66 blog posts against public sources and published research.'],
        ['Make answers easy to find.', 'We fixed the heading structure on 101 pages.'],
        ['Reach travel readers.', 'Spas of America published our guide on 3 November. AI answers linked to it 3,421 times by 26 December.', 'spas-of-america.png']
      ],
      link: ['https://www.spasofamerica.com/2026/11/03/the-best-psilocybin-retreats-in-the-us/', 'Read the Spas of America guide', 'spas-of-america.png'],
      shot: ['spas-rank.jpg', 'Spas of America’s guide lists Confluence Retreats first among three retreats', 'Confluence appears first in a guide to three US retreats.']}
  ],
  results: {
    title: 'The results',
    searchNote: 'Search Console compares 17 Oct to 13 Nov against the previous 28 days. Semrush visibility climbed from 68% to 84% over two weeks in November.',
    lead: 'Across 71 questions that didn’t name Confluence, all five AI platforms mentioned it more often. That six-week comparison ended on 10 December, before the AMA.',
    groups: [
      ['ai', 'AI search visibility', [['28.5%', 'share of brand mentions, up from 26.0%'], ['1,088', `weekly mentions, up from 798 (${rise(798, 1088)})`], ['45 of 71', 'questions prompted more mentions of the retreat']]],
      ['google', 'Google Search', [[rise(13884, 23490), 'impressions in 28 days, 23,490 vs 13,884'], ['12.3', 'average position in search results, up from 14.3'], ['5th', 'in Google search results for “psilocybin retreat” on 4 Nov']]]
    ]
  },
  assistants: {
    title: 'Mentions by AI platform', lead: 'AI Peekaboo compared the same questions in both weeks. Google AI Mode rose by 36.2 percentage points.',
    before: '26 Oct to 1 Nov', after: '4 to 10 Dec',
    rows: [['google.svg', 'AI Mode', 20.5, 56.7], ['perplexity.svg', 'Perplexity', 33.4, 39.8], ['gemini.svg', 'Gemini', 36.2, 40.6], ['google.svg', 'AI Overviews', 45.8, 50.0], ['chatgpt.svg', 'ChatGPT', 28.4, 31.8]],
    total: ['All five', 33.0, 43.8]
  },
  google: {
    title: 'Reddit in Google Search',
    lead: 'For 5 of 21 buyer questions, Google showed the AMA or a community thread on page one or in an AI Overview. These searches surfaced a thread at least twice.',
    rows: [
      ['legal psilocybin retreat oregon', 'AI Overview', '4 of 5'],
      ['legal psilocybin retreat oregon', '7th-8th, page 1', '5 of 5'],
      ['psilocybin dosage oregon', '7th, page 1', '5 of 5'],
      ['traveling to oregon for psilocybin', '7th-10th, page 1', '3 of 4']
    ]
  },
  cited: {
    title: 'Sources linked in AI answers', lead: 'AI Peekaboo counted links through 26 December. The AMA thread opened on 16 December, ahead of the live session.',
    rows: [['spas-of-america.png', 'Spas of America guide', '3 Nov', '3,421'], ['reddit.svg', 'r/PsychedelicTherapy AMA', '16 Dec', '248'], ['reddit.svg', 'r/LegalPsilocybin posts', '9 Nov', '19']]
  },
  ask: 'Which Reddit discussions do your prospective customers find on Google?',
  services: ['reddit', 'subreddits', 'seo', 'links', 'geo'],
  card: 'AI mentions rose from 33% to 44%. A Reddit AMA later reached about 9,000 views.',
  finale: ['Want AI answers to name you when buyers ask?', 'Book a call. We’ll look at the questions your buyers ask and which companies AI answers name today.']
}

export const KNEW = {
  id: 'knew', file: 'weave-case-knew-health', client: 'Knew Health', name: 'Knew Health case study',
  title: 'Knew Health case study | 19% of Google AI Overviews',
  meta: 'Knew Health went from 7% to 19% of tracked Google AI Overviews. See how Reddit discussions and YouTube member stories answered questions about joining.',
  head: 'Knew Health appeared in 19% of AI Overviews',
  lead: 'Google named Knew Health in 7% of the AI Overviews we tracked. Five weeks later, it was 19%. We paired answers on Reddit with members’ own stories on YouTube.',
  mark: 'knew-health-mark.png', menu: 'From 7% to 19% of Google AI Overviews',
  glance: 'Search and community results',
  top: [
    [['google.svg'], '19.4%', 'of tracked Google AI Overviews named Knew Health'],
    [['reddit.svg'], '30', 'discussions started in the official subreddit'],
    [['eyes.png'], '75', 'AI answers linked to Knew Health’s Reddit posts']
  ],
  snapshot: {client: 'A medical cost sharing membership', period: 'Jul to Dec 2026', measured: [['eyes.png','AI&nbsp;Peekaboo'],['reddit.svg','Reddit'],['google.svg','Google']]},
  challenge: 'Families comparing health shares wanted to know when they could join, how much they would pay and what other members had experienced. Only one in ten AI answers mentioned Knew Health.',
  approach: 'We answered questions on Reddit, organized member stories by topic and secured spots in the guides families read when comparing health shares.',
  work: [
    {title: 'Answering questions before people join', ground: 'flare',
      lead: 'We launched r/KnewHealthShare and wrote 30 public posts by 27 December. Each addressed a question families ask before choosing a health share.',
      points: [
        ['When can I join?', 'Google cited the enrollment thread in three of four AI Overviews we checked.', 'google.svg'],
        ['How does family pricing work?', 'The pricing discussion appeared in two of four AI Overviews. We also covered preventive care and self-pay visits.'],
        ['Where else do people ask?', 'We answered questions in r/Fire and r/leanfire. From 12 October through 27 December we posted 55 replies across Reddit. Of those, 41 were still live when we checked.', 'reddit.svg']
      ],
      link: ['https://www.reddit.com/r/KnewHealthShare/comments/1ylor5d/do_health_shares_offer_preventive_care/', 'Read the preventive care discussion', 'reddit.svg'],
      shot: ['reddit-knewhealthshare.jpg', 'Knew Health’s official community on Reddit with questions from the brand account', 'The team opened r/KnewHealthShare on 10 November.']},
    {title: 'Member stories on YouTube',
      lead: 'Our Reddit posts covered family pricing and when to join before a pregnancy. We grouped 47 recordings by topic. On YouTube, Knew Health published members’ own accounts of those decisions.',
      link: ['https://www.youtube.com/channel/UCyrhV-GwWRc_aHV2TouldMw', 'Visit Knew Health on YouTube', 'youtube.svg'],
      videos: [
        {title: 'Monica on paying for care as a family', duration:'2:45', file:'CFVSAznnR7g.webp', url:'https://www.youtube.com/watch?v=CFVSAznnR7g'},
        {title: 'Katie on her experience during pregnancy', duration:'1:34', file:'7Zwd5RKHSIc.webp', url:'https://www.youtube.com/watch?v=7Zwd5RKHSIc'},
        {title: 'Kristin on the cost of her daughter’s surgery', duration:'2:43', file:'_FjHgDtuGYw.webp', url:'https://www.youtube.com/watch?v=_FjHgDtuGYw'}
      ]},
    {title: 'Health share guides', ground: 'azure',
      lead: 'We secured coverage in four health share guides. Two of them became regular sources for AI answers about which membership to choose.',
      points: [
        ['USA Inquirer.', 'Its guide put Knew Health first among four options and linked to the company twice.', 'usa-inquirer.png'],
        ['Medigy.', 'Its comparison put Knew Health first among five options.', 'medigy.png'],
        ['Across AI platforms.', 'Perplexity linked to the guide in 279 answers, more than any other assistant.', 'perplexity.svg']
      ],
      link: ['https://usa.inquirer.net/214142/health-share-plans', 'Read the USA Inquirer guide', 'usa-inquirer.png'],
      shot: ['inquirer-rank.jpg', 'The USA Inquirer guide to health shares lists Knew Health first', 'Knew Health appears first among four health shares.']}
  ],
  results: {
    title: 'The results',
    lead: 'We tracked 58 questions that didn’t name Knew Health. Google AI Overviews mentioned it more than twice as often after five weeks. Mentions also rose in Google AI Mode, from 7.7% to 16.4%.',
    groups: [
      ['google', 'Reddit on Google', [['10&nbsp;of&nbsp;21', 'buyer questions brought up a community post'], ['4', 'weeks from opening the subreddit to the first Google citations'], ['23', 'pages from the subreddit in Google’s index']]],
      ['ai', 'Across AI answers', [[rise(141, 189), 'more weekly mentions, up from 141 to 189'], ['3.9%', 'of answers cited the guide, 20 to 26 Dec'], ['7', 'AI assistants cited the Inquirer guide']]]
    ]
  },
  assistants: {
    title: 'Mentions by AI platform', lead: 'AI Peekaboo tracked the same questions across six platforms. Mentions rose sharply on four, while Perplexity and ChatGPT dipped slightly and became the priority targets for the next round of third-party comparisons and Reddit answers.',
    before: '13 to 19 Nov', after: '20 to 26 Dec',
    rows: [['google.svg', 'AI Overviews', 7.4, 19.4], ['google.svg', 'AI Mode', 7.7, 16.4], ['gemini.svg', 'Gemini', 4.3, 7.8], ['claude.svg', 'Claude', 22.1, 23.7], ['perplexity.svg', 'Perplexity', 13.4, 10.8], ['chatgpt.svg', 'ChatGPT', 6.7, 4.7]],
    total: ['All six', 10.2, 13.7]
  },
  google: {
    title: 'Reddit in Google Search',
    lead: 'Google showed the community’s posts in AI answers, forum listings and regular search results. Each of these five questions brought up a thread in multiple checks.',
    rows: [
      ['can i join a health share at any time', 'AI Overview', '3 of 4'],
      ['how health share pricing works for families', 'AI Overview', '2 of 4'],
      ['do health shares offer preventive care', 'Forums, page 1', '2 of 5'],
      ['naturopath with a health share', 'AI Mode', '2 of 4'],
      ['health share myths', '10th, page 1', '2 of 5']
    ]
  },
  cited: {
    title: 'Sources linked in AI answers', lead: 'AI Peekaboo counted answers linking to each source through 26 December. An answer can cite more than one source.',
    rows: [['usa-inquirer.png', 'USA Inquirer guide', '2 Nov', '459'], ['medigy.png', 'Medigy roundup', '17 Aug', '257'], ['reddit.svg', 'r/KnewHealthShare', '10 Nov', '75']]
  },
  ask: 'What do people ask about your business before they join?',
  services: ['reddit', 'subreddits', 'youtube', 'links', 'geo'],
  card: 'Mentions in Google AI Overviews rose from 7% to 19%. Reddit threads appeared for 10 of 21 searches.',
  finale: ['Ready to be named when buyers ask AI?', 'Book a call. We’ll look at what your buyers ask and which sources AI answers cite today.']
}


import {PROTOFACE} from './protoface.mjs'
export const STUDIES = [CONFLUENCE, KNEW, PROTOFACE]
export const RESULTS = STUDIES.map(c => ({id: c.id, name: c.client, title: c.name, mark: c.mark, line: c.menu, card: c.card, services: c.services}))
