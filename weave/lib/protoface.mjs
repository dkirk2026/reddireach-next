const mark = '../clients/protoface-mark.png'
const months = [['October', 380], ['November', 463], ['1 to 9 Dec', 132]]
const cumulative = []
let total = 0
for (const [label, count] of months) {
  total += count
  cumulative.push([label, total])
}
const firstGroup = 274
const completed = 173
const repeat = 81
const completionRate = Math.round(completed / firstGroup * 100)
const chatgptShare = '94%'

export const PROTOFACE = {
  id: 'protoface', styles: ['workflow-results'], file: 'weave-case-protoface', client: 'Protoface', name: 'Protoface case study',
  title: `Protoface case study | ${total} sign-ups in under 10 weeks`,
  meta: `How ReddiReach helped Protoface attract ${total} sign-ups with pages built around specific use cases. ChatGPT referred ${chatgptShare} of those new users.`,
  head: `Protoface earned ${total} sign-ups in under 10 weeks`,
  lead: 'We built landing pages around the videos people wanted to make. Those pages accounted for about one in three new Protoface accounts.',
  mark: 'protoface-mark.png', menu: `${total} sign-ups in under 10 weeks`,
  card: `Pages built around specific use cases brought in ${total} sign-ups. ChatGPT referred ${chatgptShare} of them.`,
  glance: 'From discovery to first video',
  top: [
    [['ga.svg'], '3,293', 'visits started on the new landing pages'],
    [['chatgpt.svg'], chatgptShare, 'of sign-ups on the new pages came from ChatGPT'],
    [[mark], completionRate+'%', `of the first ${firstGroup} new users completed a video in the studio`]
  ],
  snapshot: {
    client: 'An AI video studio', period: '2 Oct to 9 Dec 2026',
    measured: [[mark, 'Protoface'], ['gsc.png', 'Search Console'], ['ga.svg', 'Google Analytics'], ['eyes.png', 'AI&nbsp;Peekaboo']]
  },
  services: ['geo', 'seo', 'saas'],
  challenge: 'Almost everyone who found Protoface on Google already knew its name. Just three of 1,407 clicks with a recorded search term came from a search without the brand.',
  approach: 'We built pages around the use cases people described when asking AI for help. Each page paired a finished video with a prompt visitors could try in the studio.',
  work: [
    {title: 'A shorter path to the first video', ground: 'tide',
      lead: 'A creator arriving from an AI answer could see what the studio could do, try a prompt and open an account in the same visit.',
      points: [
        ['Show the result.', 'We made the examples in Protoface so visitors could see what they could create.'],
        ['Make the next step obvious.', 'A visitor could start with a ready-made prompt and change it before signing up.'],
        ['Follow the referrals.', 'We used the first sign-ups from ChatGPT to decide which use cases to cover next.', 'chatgpt.svg']
      ],
      win: {sign: mark, title: 'From launch to sign-up', rows: [
        ['gsc.png', 'Before launch', 'One blog sign-up in the prior 90 days', '21 Sep'],
        [mark, 'First pages went live', 'Each focused on one use case', '2 Oct'],
        ['chatgpt.svg', 'First ChatGPT referrals', 'Visitors arrived from AI answers', '15 Oct'],
        [mark, 'More use cases added', 'Based on early demand', '26 Oct'],
        [mark, `${total} new accounts`, 'Attributed to the new pages', '9 Dec']
      ]}}
  ],
  results: {
    title: 'The results',
    lead: `Protoface attributed ${total} registrations to the new pages from 2 October to 9 December 2026. November alone accounted for nearly half.`,
    breakdown: [
      {id: 'month', label: 'By month', title: 'New accounts by month', rows: months,
        note: `November brought in ${months[1][1] - months[0][1]} more sign-ups than October. Another ${months[2][1]} people signed up in the first nine days of December.`},
      {id: 'cumulative', label: 'Running total', title: 'Sign-ups since launch', rows: cumulative,
        note: `By the end of November, ${cumulative[1][1]} people had signed up. The total reached ${total} by 9 December.`}
    ],
    total,
    groups: [],
    activation: {
      title: 'Did new users make a video?',
      lead: 'Protoface checked the first group of accounts on 26 October. Nearly two in three people had finished a video, and nearly one in three had exported at least two.',
      figures: [[firstGroup, 'people signed up in the first group'], [completed, 'finished at least one video'], [repeat, 'exported two or more videos']],
      note: `Protoface is a freemium AI video studio; it recorded 6 of the ${total} new accounts as paying at the time of the 9 December export, with later upgrades outside that window. Google Analytics counted visits separately. The search baseline covers the 90 days ending 21 September.`
    },
    visibility: {
      title: 'Links in AI answers',
      lead: 'From 17 to 30 December, we used AI&nbsp;Peekaboo to ask five AI platforms 70 questions without naming Protoface. Of 4,899 answers, 169 linked to the new pages.',
      rows: [['chatgpt.svg','ChatGPT',79], ['perplexity.svg','Perplexity',90]],
      note: 'We counted each answer once, even when it linked to several pages. This follow-up took place after the sign-up period.'
    }
  },
  ask: 'Which customer questions could bring more people to your product?',
  finale: ['Where do your next users start?', 'Bring a use case to the call. We’ll look at what AI recommends today and how someone could go from that answer to trying your product.']
}
