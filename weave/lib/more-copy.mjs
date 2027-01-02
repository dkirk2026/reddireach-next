import {INDEX, LINKS} from './facts.mjs'
import {percent} from './parts.mjs'
import {authorFile} from './routes.mjs'
import {listWin, logo, postWin} from './weave-windows.mjs'
import {CALL_STAGES, PLAN_STAGES, REDDIT_STAGES, REPUTATION_STAGES, SUBREDDIT_STAGES} from './weave-method.mjs'

const reddit = (size = 20) => logo('reddit.svg', size, 'Reddit')
const you = '<mark>YourBrand</mark>'
const software = INDEX.industries.find(i => i.id === 'saas').by

const SAAS_THREAD = {sub: 'r/SaaS', ago: '5 hr. ago', title: 'Do we need a project management tool or a better spreadsheet?', text: 'We keep missing deadlines because nobody knows who owns each task. What would you try first?', replies: [
  {when: '2 hr. ago', text: `I’m replying on behalf of ${you}. I’d give every task in your spreadsheet an owner and a due date. If you still spend hours chasing updates, try a shared board with reminders.`}
]}
const SAAS_THREADS = () => listWin({sign: reddit(18), title: 'Software comparisons', note: 'Example', list: [
  [reddit(18), 'Can we track billable hours by client?', 'r/SaaS', 'Check rules', true],
  [reddit(18), 'YourBrand vs OtherTool for billing', 'r/SaaS', 'Check rules', true],
  [reddit(18), 'Is YourBrand still worth the price?', 'r/startups', 'Check rules', true],
  [reddit(18), 'Tools you regret paying for', 'r/smallbusiness', 'Watch']
]})

export const SAAS = {
  id: 'saas', file: 'weave-saas', kind: 'service', name: 'Reddit marketing for SaaS', mark: logo('reddit.svg', 22), hue: '#1f5a9c', tone: 'reddit',
  title: 'Reddit Marketing Agency for SaaS From $2,000 a Month',
  meta: 'When buyers compare tools on Reddit, our Reddit marketing agency for SaaS answers questions about pricing and switching. Plans start at $2,000 a month.',
  head: 'Reddit marketing agency for SaaS teams',
  lead: 'When buyers ask what it costs to switch to your software, our Reddit marketing agency for SaaS answers in the thread and tracks which AI answers cite you.',
  evidence: ['500+ companies served since 2018', 'Protoface: 975 sign-ups, 94% from ChatGPT'],
  helps: [
    ['swap', 'Find comparisons', 'See which tools buyers compare with yours in Reddit threads.'],
    ['doc', 'Answer switching questions', 'What it costs to switch and which integrations carry over.'],
    ['user', 'Reply from your profile', 'Your company’s name appears beside each reply.'],
    ['chatgpt', 'Track AI mentions', 'See which AI answers mention your software and what they cite.']
  ],
  grounds: ['tide', 'sand'],
  method: {title: 'How we run Reddit for SaaS', ground: 'tide', stages: [
    ['Talk about your product', 'On a call, we ask which tools buyers compare you with and what stops them from switching.', CALL_STAGES.saas],
    ['Find the comparisons', 'We find the threads where buyers weigh your software against others, and the ones Google ranks.', PLAN_STAGES.saas],
    ['Set up your profile', 'We set up a company profile in your name, so each answer shows clearly who wrote it.', REDDIT_STAGES.profile],
    ['Answer switching questions', 'Our writers answer questions on pricing, imports and integrations, without a sales pitch.', REDDIT_STAGES.saasReply],
    ['Track AI mentions', 'AI&nbsp;Peekaboo tracks which AI answers cite those threads and which ones name your product.', REDDIT_STAGES.saasTrack]
  ]},
  jobs: [
    ['Find the threads where buyers compare tools', `Our <a href="${LINKS.reddit}">Reddit marketing services</a> find threads where buyers compare prices or ask if your software is worth it. We read each community’s rules before your company posts.`, [], SAAS_THREADS, [
      ['Competitor names.', 'Threads that mention the tools buyers compare with yours.'],
      ['Switching questions.', '“What should I switch to?” and “Is it worth the price?” threads.'],
      ['Threads Google ranks.', 'Discussions that already show up when buyers search for your category.'],
      ['New threads.', 'Alerts when a fresh comparison appears, so you can reply early.']
    ]],
    ['Reply as your company, within the rules', 'Start by saying who you represent. If buyers can solve the problem without switching tools, tell them how, then explain when your software would help.', [], () => postWin(SAAS_THREAD), [
      ['Your company’s name.', 'Each reply comes from your brand profile, never a disguised account.'],
      ['The community’s rules.', 'We read them first, because some subreddits ban brand replies.'],
      ['A straight answer.', 'Pricing, imports and integrations, explained without a sales pitch.'],
      ['A link only when it helps.', 'To a guide or pricing page that answers the question.']
    ]]
  ],
  industry: 'saas', stripsTitle: 'How often AI answers cite Reddit', stripsLead: `For software questions, Google AI Overviews cited Reddit in ${percent(software.aio)} of answers. ChatGPT cited it in ${percent(software.chatgpt)}.`,
  order: ['stage', 'clients', 'jobs', 'method', 'strips', 'cases', 'pricing', 'kit', 'related', 'faq'],
  pricing: ['What Reddit marketing for SaaS costs', 'Reddit Growth costs $2,000 a month with a three-month minimum ($6,000 total). You get monthly posts and comments in the subreddits your buyers read, weekly live links, shared Slack access, and AI Peekaboo tracking.'],
  faq: 'Questions about Reddit marketing for SaaS',
  faqs: [
    ['Is Reddit a good fit for our software?', 'Yes, if buyers already compare your software with competitors on Reddit or ask AI tools for alternatives in your category.'],
    ['Which subreddits matter for SaaS?', 'Look for the job your buyers need help with. For billing software, that might be tracking hours by client in r/SaaS, r/agency, or r/smallbusiness.'],
    ['How do you find comparisons with competitors?', 'We monitor competitor names, category terms, and high-intent questions like “What should I switch to?”'],
    ['What if someone complains about our software?', `Correct factual errors in public and move billing or account issues to support. Need help with an active thread? Ask about <a href="${LINKS.reputation}">Reddit reputation management</a>.`],
    ['Do you track AI answers about our software?', `Yes. AI Peekaboo tracks 6+ AI platforms to show which answers mention your software and which sources they cite. Pair with our <a href="${LINKS.geo}">AI search optimization agency</a> for dedicated use-case pages like Protoface’s 975-signup campaign.`]
  ],
  finale: ['Which competitors come up on sales calls?', 'Bring a competitor’s name. We’ll look for Reddit threads comparing your tools and check what AI recommends.']
}

const COMPLAINT = {sub: 'r/SaaS', ago: '9 hr. ago', title: 'Did YourBrand charge anyone else twice this month?', text: 'I renewed my annual plan and see two charges on my statement. I’ve already contacted support.', replies: [
  {when: '3 hr. ago', text: `I’m replying on behalf of ${you}. I’m sorry you’re seeing two charges. Please use your support ticket for any billing details.`}
]}
const MENTIONS = () => listWin({sign: logo('eyes.png'), title: 'Mentions of YourBrand', note: 'Example', list: [
  [reddit(18), 'Charged twice for one renewal?', 'r/SaaS', 'Ask support', true],
  [logo('chatgpt.svg', 18, 'ChatGPT'), 'ChatGPT cites a billing complaint', 'ChatGPT', 'Check source'],
  [reddit(18), 'YourBrand refund still pending', 'r/startups', 'Contact support', true],
  [logo('perplexity.svg', 18, 'Perplexity'), 'Perplexity mentions a billing complaint', 'Perplexity', 'Check source']
]})

export const REPUTATION = {
  id: 'reputation', file: 'weave-reputation', kind: 'service', name: 'Reddit reputation management', mark: logo('reddit.svg', 22), hue: '#96242a', tone: 'reddit',
  title: 'Reddit Reputation Management for Negative Posts',
  meta: 'Reddit reputation management helps you find complaints about your company, see which threads AI answers cite and decide when to reply.',
  head: 'Reddit reputation management for complaints about you',
  lead: 'When a complaint appears in Google or AI answers, our Reddit reputation management team helps you decide whether to reply. We cannot delete someone else’s post.',
  evidence: ['500+ companies served since 2018', 'Human replies under your brand profile'],
  helps: [
    ['eye', 'Track mentions', 'Find Reddit threads about you and see which AI answers cite them.'],
    ['swap', 'Decide when to reply', 'Reply when you can help or correct a factual mistake.'],
    ['user', 'Reply as your company', 'Use your brand profile and follow the community’s rules.'],
    ['flag', 'Know when to report', 'Anyone can report a post that breaks a rule. Moderators decide.']
  ],
  grounds: ['wine', 'flare'],
  jobs: [
    ['Find Reddit posts that name your company', `Our <a href="${LINKS.reddit}">Reddit marketing services</a> flag new mentions of your company and check which of those threads AI answers cite, so you know which complaints buyers are likely to see.`, [], MENTIONS, [
      ['New mentions.', 'Posts and comments that name your company or your product.'],
      ['AI citations.', 'Whether ChatGPT, Perplexity or Google AI cite a thread about you.'],
      ['Google results.', 'Whether the thread ranks when buyers search for your brand.'],
      ['A next step.', 'Ask support, check the source or leave the thread alone.']
    ]],
    ['How to respond to a billing complaint', 'Acknowledge the problem in public. Keep payment and account details in the support ticket. A calm, short reply shows other readers that your company listens.', [], () => postWin(COMPLAINT), [
      ['Say who you are.', 'Reply from your company’s profile, so readers know who is speaking.'],
      ['Do not argue.', 'Thank the poster, state the facts and point to the next step.'],
      ['Keep details private.', 'Never ask for card numbers or account emails in a thread.'],
      ['Follow up.', 'Once support has resolved it, a short update helps the next reader.']
    ]]
  ],
  method: {title: 'How we handle a complaint about you', ground: 'wine', stages: [
    ['Talk it through', 'On a call, we ask which threads worry you and who on your team can answer them.', CALL_STAGES.reputation],
    ['Watch for mentions', 'We watch Reddit for new posts and comments that name your company or your product.', REPUTATION_STAGES.watch],
    ['Check the facts', 'We read the whole thread, then ask your support team for its latest update on the case.', REPUTATION_STAGES.facts],
    ['Reply if it helps', 'We correct a factual error or offer help in public, and keep account details in the ticket.', REPUTATION_STAGES.reply],
    ['Report rule breaks', 'We report posts that break a community rule. The moderators decide what stays up.', REPUTATION_STAGES.report],
    ['Track AI answers', 'Each month we review what AI answers say about you and which threads they cite.', REPUTATION_STAGES.track]
  ]},
  cta: 'Bring a thread that worries you. We’ll look at where it shows up in Google and AI answers.',
  order: ['stage', 'clients', 'jobs', 'method', 'cta', 'cases', 'pricing', 'kit', 'related', 'faq'],
  pricing: ['What Reddit monitoring costs each month', 'Ongoing brand monitoring, replies, and monthly AI citation reviews are included in Reddit Growth at $2,000 a month (three-month minimum). Dealing with a single urgent thread? Book a strategy call or request a free audit so we can assess a standalone response review.'],
  faq: 'Questions teams ask about Reddit reputation',
  faqs: [
    ['Can you remove a negative thread?', 'No. Only subreddit moderators can remove a post from their community, and Reddit can remove content that breaks its sitewide rules.'],
    ['Should we reply to every complaint?', 'No. Reply when you can correct a factual error or offer helpful next steps. If you have already answered with no update, leave the thread alone.'],
    ['Can I see whether an AI answer cites a complaint?', `Yes. AI Peekaboo shows the exact sources AI answers cite. Our <a href="${LINKS.geo}">AI search optimization agency</a> tracks mentions across 6+ AI platforms.`],
    ['Who leads our Reddit work?', `<a href="${authorFile('danny-kirk')}">Danny Kirk</a>, our founder, leads Reddit strategy and oversees sensitive brand responses.`]
  ],
  finale: ['Should your brand respond to that thread?', 'Bring the thread and your support team’s latest update so we can advise whether a public reply will help.']
}

const SETUP = () => listWin({sign: reddit(18), title: 'Setting up r/YourBrand', note: 'Example', list: [
  [reddit(18), 'Name and description', 'r/YourBrand, run by the YourBrand team', 'Done', true],
  [reddit(18), 'Rules for members', 'Five rules, pinned in the sidebar', 'Done', true],
  [reddit(18), 'Post flairs', 'Question, Feedback, Update', 'Draft'],
  [reddit(18), 'Welcome post', 'Pinned to the top', 'Next']
]})
const OWN_THREAD = {sub: 'r/YourBrand', ago: '4 hr. ago', title: 'Can I import tasks from a spreadsheet?', text: 'We track everything in one big spreadsheet. Is there a way to bring it over without retyping?', replies: [
  {when: '1 hr. ago', text: `I’m replying on behalf of ${you}. Yes: save the sheet as a CSV, then use Import in your project settings. I’ve pinned a short guide.`}
]}

export const SUBREDDITS = {
  id: 'subreddits', file: 'weave-subreddits', kind: 'service', name: 'Subreddit management', mark: logo('reddit.svg', 22), hue: '#d93900', tone: 'reddit',
  title: 'Subreddit Management for Your Brand’s Own Community',
  meta: 'Our subreddit management team creates your brand’s subreddit, writes rules, and moderates with you. Your company retains full top-moderator ownership.',
  head: 'Subreddit management for brands, from setup to moderation',
  lead: 'Want a place on Reddit where customers can ask your team directly? Our subreddit management team creates your community, writes its rules, and keeps it moderated while you keep full ownership.',
  evidence: ['500+ companies served since 2018', 'Full client top-moderator ownership'],
  helps: [
    ['target', 'Create the subreddit', 'Its name, description, look and a pinned welcome post.'],
    ['list', 'Write the rules', 'Rules and post flairs that tell members what belongs.'],
    ['shield', 'Moderate it', 'We review posts and reports and keep spam out.'],
    ['write', 'Post and reply', 'Updates and answers from your company’s profile.']
  ],
  grounds: ['flare', 'sand'],
  jobs: [
    ['Start a subreddit people can find', 'A brand subreddit gives customers one place to ask questions, share tips and hear from your team. We set it up so a new visitor sees who runs it and how to join in.', [], SETUP, [
      ['Name and description.', 'A name buyers would search for and a line that says who runs it.'],
      ['Rules and flairs.', 'Clear rules, plus flairs such as Question, Feedback and Update.'],
      ['Spam filters.', 'AutoModerator settings that hold back spam before members see it.'],
      ['Welcome post.', 'A pinned post that answers what new members ask first.']
    ]],
    ['Keep your subreddit active and useful', 'Members come back when their questions get answers. We reply from your company’s profile, remove spam and start discussions your customers want to join.', [], () => postWin(OWN_THREAD), [
      ['Answers.', 'Replies to how-to questions, with account details kept in your support tickets.'],
      ['Moderation.', 'We review reports and apply the rules the same way for every member.'],
      ['New discussions.', 'Product updates, tips and questions that invite members to share how they work.'],
      ['Recurring questions.', 'We note what members keep asking, so your website can answer it too.']
    ]]
  ],
  method: {title: 'How we set up and run your subreddit', ground: 'flare', stages: [
    ['Talk about your customers', 'On a call, we ask what customers ask most and who on your team can moderate with us.', CALL_STAGES.subreddits],
    ['Plan the community', 'We agree its purpose, name and rules with you before anything goes live on Reddit.', PLAN_STAGES.subreddits],
    ['Launch it', 'We create the subreddit, set its flairs and filters, and pin a welcome post for members.', SUBREDDIT_STAGES.launch],
    ['Moderate and grow', 'We review posts and reports, answer members’ questions and start new discussions.', SUBREDDIT_STAGES.moderate],
    ['Review and improve', 'Each month we review what members asked and suggest new flairs, rules and discussions.', SUBREDDIT_STAGES.review]
  ]},
  ask: 'Tell us what your customers ask most. We’ll scope setup and monthly moderation as a standalone service or add-on.',
  order: ['stage', 'clients', 'jobs', 'method', 'includes', 'who', 'cases', 'pricing', 'kit', 'related', 'faq'],
  faq: 'Questions about running a subreddit',
  faqs: [
    ['Can a company run its own subreddit?', 'Yes. A brand subreddit works best when it states clearly who runs it and answers buyer questions transparently.'],
    ['Who owns top moderator rights if we stop working together?', 'Your company owns the subreddit from day one. We set up your designated company account as the top moderator, so you retain full ownership and control if our engagement ever ends.'],
    ['Does it replace posting in other subreddits?', `No. Buyers still compare options in communities you do not run. Our <a href="${LINKS.reddit}">Reddit marketing services</a> cover those external discussions.`],
    ['Who moderates the subreddit?', 'Our team moderates it alongside your staff. You choose who on your team joins as a moderator.'],
    ['What if someone posts a complaint there?', `Reply in public if you can help, and keep account details in support. Our <a href="${LINKS.reputation}">Reddit reputation management</a> covers threads elsewhere on Reddit.`],
    ['What does subreddit management cost?', 'Subreddit setup and ongoing moderation are priced as a standalone package or add-on to Reddit Growth ($2,000 a month) or AI Search Optimization ($5,000 a month), quoted on kickoff based on expected posting and moderation volume.']
  ],
  finale: ['What would customers ask in a subreddit of your own?', 'Bring three questions your support team hears every week. We’ll plan a community around them.']
}
