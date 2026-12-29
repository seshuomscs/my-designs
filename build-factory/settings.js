/* Build Factory settings. This is the only file you normally need to change. */
window.BUILD_FACTORY_SETTINGS = {
  // First name shown in the greeting. Your app can pass the signed-in user's name instead (see README).
  userName: '',
  // 'night', 'day' or 'clock' (day from 6:00 to 18:00)
  light: 'night',
  // 'on': always moves, even if the computer has animations switched off. 'auto': follows the computer. 'off': starts still.
  // People can also use the Stop motion button on the page.
  motion: 'on',
  // Open tools in the same tab ('_self') or a new one ('_blank')
  target: '_self',

  // Web address of each tool. Leave '' until you have it: the button then shows a short message.
  links: {
    'PI Board': '',
    'Payments Design Portal': '',
    'Design Meetings': '',
    'Design Catalog': '',
    'Team Showcase': '',
    'Arceus': '',
    'Release agents': '',
    'WSR Report': '',
    'DA Reports': ''
  },

  // The six rows on the 3D PI Board. They are examples, not live data.
  // The first row is the one people follow in "Follow a requirement".
  // priority: high, medium, low.  status: Flagged, Assessed, Designed, Sized, Planned, Built, Tested, Released
  piBoardRows: [
    { name: 'Faster refunds', points: 5, priority: 'high', status: 'Flagged' },
    { name: 'Token retry', points: 3, priority: 'high', status: 'Planned' },
    { name: 'Partial capture', points: 8, priority: 'medium', status: 'Designed' },
    { name: 'Debit routing', points: 5, priority: 'medium', status: 'Tested' },
    { name: 'Fee preview', points: 2, priority: 'low', status: 'Assessed' },
    { name: 'Dispute upload', points: 3, priority: 'low', status: 'Sized' }
  ],

  // Tools and agents inside each area. To add one, add a line here and its address in links above.
  // 'soon' is the message shown when an area has no tools yet.
  areas: {
    start:    { tools: [['PI Board', 'Flag a new requirement']] },
    intake:   { tools: [['PI Board', 'Record the answer here']] },
    studio:   { tools: [['Payments Design Portal', 'Create a design and take it to sign-off'], ['Design Meetings', 'Weekly meetings and their notes']] },
    size:     { tools: [['PI Board', 'Set points and priority']] },
    plan:     { tools: [['PI Board', 'Match work to teams and sprints']] },
    dev:      { tools: [['Arceus', 'Our agent pack for developers']] },
    qe:       { tools: [], soon: 'The bays are ready. Tools and agents are on the way.' },
    release:  { tools: [['Release agents', 'Check and ship a release']] },
    prod:     { tools: [] },
    pi:       { tools: [['PI Board', 'Every requirement, its points, priority and status']] },
    catalog:  { tools: [['Design Catalog', 'Browse finished designs']] },
    showcase: { tools: [['Team Showcase', 'Watch what teams have made']] },
    reports:  { tools: [['WSR Report', 'The weekly status report'], ['DA Reports', 'Design Authority reports and the Exec WSR']] }
  },

  // The "All tools" menu
  menu: [
    ['Getting work ready', ['PI Board', 'Payments Design Portal', 'Design Meetings']],
    ['Building and shipping', ['Arceus', 'Release agents']],
    ['For everyone', ['Design Catalog', 'Team Showcase', 'WSR Report', 'DA Reports']]
  ]
};
