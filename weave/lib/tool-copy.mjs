export const SHADOWBAN = {
  title: 'Reddit Shadowban Checker: Free Manual Check',
  meta: 'Check your Reddit profile, posts and inbox with a free manual guide. Learn what each check shows, what it cannot prove, and when to appeal.',
  name: 'Shadowban test',
  head: 'Free Reddit shadowban checker, step by step',
  lead: 'Getting zero replies and no upvotes? Follow these manual checks to separate a hidden profile, a ban notice and a removed post.',
  checksTitle: 'Check your account in five steps',
  checksLead: 'This guide walks you through the checks yourself. It does not return an automated account status.',
  appeals: 'https://www.reddit.com/appeals',
  guide: 'shadowbanned-on-reddit-2026-fixes-and-safe-posting-system',
  guideLabel: 'Read the full shadowban guide',
  checks: [
    ['Exact username', 'Copy your profile link from Reddit while signed in. Check the username spelling before opening it elsewhere.'],
    ['Public profile', 'Open that link in a private browser window where you are logged out. A visible profile means your profile is public. A missing profile alone does not prove a shadowban; check your spelling and inbox too. A blocked request gives no account-status result.'],
    ['Recent post', 'Open a recent post by its direct link while logged out. A single removed or filtered post can be a community issue even when your profile is public.'],
    ['Reddit inbox', 'Sign in and check your inbox and any ban banner. A temporary sitewide ban can leave your public profile unchanged, so follow the instructions in any notice you find.'],
    ['Appeal if needed', 'If you believe your account was flagged by mistake, log in and <a href="https://www.reddit.com/appeals" target="_blank" rel="noopener noreferrer">file an appeal with Reddit</a>. File once; Reddit may limit repeat appeals.']
  ],
  faqTitle: 'Shadowban questions',
  faqs: [
    ['What is a Reddit shadowban?', 'You keep posting, but other people see nothing. Reddit’s Reddiquette page describes it as “you can see your posts and votes, but no one else can”. Reddit’s help center says your account might have been “flagged for spam or inauthentic activity” when your posts, comments and profile page are not showing up the way you expect.'],
    ['How does this checker work?', 'This is a manual checking guide. Copy your profile link, open it in a private browser window while logged out, check a recent post by direct link, then read your Reddit inbox for notices. It does not fetch an account status or collect your username. A missing profile alone does not prove a shadowban, and a temporary ban can leave a profile unchanged.'],
    ['Can my posts be hidden even if I am not shadowbanned?', 'Yes. A community can ban you, and AutoModerator, the spam filter, Crowd Control or a moderator can remove or filter a single post or comment while your profile stays public. This checker cannot see those. Open the post’s link in a private browser window: if it is missing or shows “[Removed by moderator]”, other people cannot see it.'],
    ['How do I fix a Reddit shadowban?', 'If you think your account was flagged by mistake, log in to it and file an appeal at reddit.com/appeals. File once, as Reddit may limit repeat appeals, and for a ban, file within six months of the notice in your inbox. Our shadowban guide covers what to change in how you post.']
  ],
  finale: ['Should we run Reddit for you?', 'We plan your brand’s Reddit discussions and comments, log every contribution with its live link, and review the results with you each month.']
}
