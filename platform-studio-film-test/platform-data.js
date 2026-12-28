// Everything the studio says about the platform lives here: change names and words in this file only.
// Sample content. shape = how the diagram is laid out, kind = which small machine stands for a part.
(() => {
const P = (name, kind, say, given, back, has) => ({ name, kind, say, given, back, has });
const tour = (s = 'Walk through it, part by part') => ({ kind: 'tour', title: 'How it works', sub: s });
const card = (kind, title, sub, o) => ({ kind, title, sub, ...o });
const path = (...n) => ({ path: n }), bars = (...r) => ({ bars: r }), list = (...r) => ({ list: r });
const usd = n => '$' + n.toFixed(2);

// ---- inside each system: [column, row, kind, part number or name, technology, what it does]
const A = {
auth: { in: [['The merchant', 1]], out: [['stream', 0], ['risk', 1], ['decision', 2]], n: {
  a: [1, 1, 'door', 0, 'API gateway'], l: [1, 2, 'cache', 'Speed limits', 'Cache', 'Counts how fast each merchant is sending, and slows down anyone who sends too much.'],
  b: [2, 1, 'service', 1, 'Container service'], r: [2, 2, 'cache', 'Repeat check', 'Cache, 24 hours', 'Remembers every payment number, so pressing Pay twice never charges twice.'],
  c: [3, 1, 'service', 2, 'Container service'], j: [3, 2, 'db', 3, 'Database, two regions'], o: [3, 0, 'queue', 'Outbox', 'Queue', 'Holds the news until the event stream has it, so nothing gets lost.'] },
  e: ['0>a:Pay', 'a>l', 'a>b', 'b>r:Seen it?', 'b>c', 'c>j:Save', 'c~o', 'o~stream', 'c>risk:Is it safe?', 'c>decision'], go: ['a', 'l', 'b', 'r', 'c', 'j', 'o'] },
merchants: { in: [['Sales team', 0], ['auth', 1]], out: [['stream', 0], ['notify', 1]], n: {
  a: [1, 0, 'door', 0, 'Web app and API'], b: [2, 0, 'service', 1, 'Container service'], q: [1, 1, 'service', 2, 'Container service'], k: [2, 1, 'cache', 'Quick copy', 'Cache', 'Keeps the busiest merchants close at hand, so an answer takes a blink.'], d: [2, 2, 'db', 3, 'Database'],
  c: [3, 0, 'stream', 'Change feed', 'Database stream', 'Notices every edit and tells the rest of the platform.'] },
  e: ['0>a:New shop', 'a>b', 'b~c', 'c~stream', 'auth>q:Who is it?', 'q>k', 'k>d:If missing'], go: ['a', 'b', 'c', 'q', 'k', 'd'] },
bin: { in: [['Card networks', 0], ['auth', 2]], out: [['risk', 0], ['data', 2]], n: {
  a: [1, 0, 'store', 0, 'File storage'], b: [2, 0, 'fn', 1, 'Batch function'], c: [3, 0, 'db', 2, 'Database'], t: [2, 1, 'clock', 'Go-live clock', 'Scheduler', 'Switches to the new list at the exact hour the network asks for.'],
  m: [3, 1, 'cache', 'In memory', 'Cache', 'The whole list, held in memory. That is why the answer is instant.'], q: [2, 2, 'service', 3, 'Container service'], d: [1, 2, 'door', 'Lookup door', 'Internal API', 'Every system asks its card questions here.'] },
  e: ['0>a:Card lists', 'a>b', 'b>c:Clean list', 't>b', 'c>m', 'auth>d:First digits', 'd>q', 'q>m', 'c~risk', 'm>data'], go: ['a', 'b', 'c', 'm', 'd', 'q'] },
tokens: { in: [['auth', 0], ['Card networks', 2]], out: [['crypto', 0], ['decision', 1]], n: {
  a: [1, 0, 'door', 'Vault door', 'Private API', 'Only a few systems may knock, and each one has to prove who it is.'], b: [2, 0, 'service', 1, 'Isolated service'], v: [3, 0, 'db', 0, 'Encrypted database'], k: [3, 1, 'key', 4, 'Hardware key module'],
  w: [2, 1, 'db', 2, 'Database'], f: [2, 2, 'fn', 3, 'Function'], q: [1, 2, 'queue', 'Card updates', 'Queue', 'Collects news of replaced and expired cards from the networks.'] },
  e: ['auth>a:Card', 'a>b', 'b>v:Lock away', 'v>k:Keys', 'b>w', 'net~q:New cards', 'q~f', 'f>w:Swap', 'v>crypto'], go: ['a', 'b', 'v', 'k', 'w'] },
risk: { in: [['auth', 1]], out: [['stream', 0], ['data', 1]], n: {
  a: [1, 1, 'service', 0, 'Container service'], h: [1, 0, 'cache', 'Live counters', 'Cache', 'How often this card was used in the last minute, hour and day.'], p: [2, 0, 'db', 1, 'Feature store'], m: [2, 1, 'model', 2, 'Model service'], r: [2, 2, 'fn', 3, 'Rules engine'],
  v: [3, 1, 'service', 4, 'Container service'], s: [3, 0, 'stream', 'Score feed', 'Event stream', 'Shares every score and its reasons, so the model keeps learning.'] },
  e: ['auth>a:Is it safe?', 'a>h', 'a>m', 'a>r', 'p>m:History', 'm>v:Score', 'r>v', 'v~s', 's~stream', 'v>data:Pass'], go: ['a', 'h', 'm', 'p', 'r', 'v', 's'] },
data: { in: [['risk', 1], ['Route owners', 0]], out: [['decision', 1], ['gateway', 2]], n: {
  e: [1, 0, 'door', 'Blueprint editor', 'Web app', 'Where a route is drawn, checked by a second person, and approved.'], b: [2, 0, 'db', 0, 'Versioned database', '', 'data/shelf'], g: [3, 0, 'fn', 'Rehearsal', 'Test runner', 'Runs yesterday’s payments through a new route before anyone relies on it.'],
  m: [1, 1, 'service', 1, 'Container service'], c: [2, 1, 'service', 2, 'Container service'], x: [2, 2, 'cache', 'Route health', 'Cache', 'Which routes are open and quick right now.'], h: [3, 1, 'service', 3, 'Container service'] },
  e: ['1>e:Draw', 'e>b:Approve', 'b>g', 'risk>m:Safe', 'm>c:Short list', 'b>c', 'c>x:Open now?', 'c>h', 'h>decision:Route', 'h>gateway'], go: ['m', 'c', 'b', 'x', 'h'] },
decision: { in: [['data', 1]], out: [['stream', 0], ['crypto', 1]], n: {
  a: [1, 1, 'service', 0, 'Container service'], x: [1, 0, 'service', 'Experiment desk', 'Feature flags', 'Gives a small share of payments a new idea, and compares the results.'], b: [2, 0, 'model', 2, 'Model and database'], c: [2, 1, 'service', 1, 'Container service'], t: [2, 2, 'fn', 3, 'Function'],
  s: [3, 2, 'fn', 4, 'Function'], p: [3, 1, 'service', 'The plan', 'Container service', 'Puts the final version together: what to send, in which order.'], l: [3, 0, 'stream', 'Learning feed', 'Event stream', 'Reports what worked, so tomorrow’s choice is better.'] },
  e: ['data>a:Route', 'x>a', 'a>b', 'a>c', 'a>t', 'b>c:Odds', 'c>p', 't>p', 's>p:Try again', 'p~l', 'l~stream', 'p>crypto:Send this'], go: ['a', 'b', 'c', 't', 'p', 'l'] },
crypto: { in: [['decision', 1]], out: [['gateway', 1], ['Audit team', 2]], n: {
  a: [1, 1, 'service', 0, 'Shared library'], k: [2, 0, 'key', 1, 'Hardware key module'], b: [2, 1, 'service', 2, 'Container service'], r: [1, 0, 'clock', 'Key schedule', 'Scheduler', 'Changes the keys on time, every time, with nobody touching them.'], c: [3, 1, 'service', 3, 'Container service'], g: [3, 2, 'store', 'Proof book', 'Locked storage', 'A record nobody can edit: which key, when, and for what.'], h: [3, 0, 'cache', 'Partner keys', 'Cache', 'The public keys of every network and bank we write to.'] },
  e: ['decision>a:Message', 'a>b', 'r>k', 'k>b:Key', 'b>c', 'h>c', 'c>gateway:Sealed', 'c>g', 'g>Audit team'], go: ['a', 'k', 'b', 'h', 'c', 'g'] },
gateway: { in: [['crypto', 1]], out: [['Visa', 0], ['Mastercard', 1], ['Other networks', 2]], n: {
  t: [1, 1, 'service', 0, 'Container service'], h: [1, 0, 'clock', 'Heartbeat', 'Health check', 'Taps every line once a second. One missed beat raises a flag.'], a: [3, 2, 'service', 4, 'Container service'],
  v: [2, 0, 'service', 1, 'Its own system', '', 'gateway/visa'], m: [2, 1, 'service', 2, 'Its own system', '', 'gateway/mc'], o: [2, 2, 'service', 3, 'Its own system', '', 'gateway/other'], b: [3, 1, 'door', 'Private lines', 'Dedicated network', 'Two separate cables out of two buildings. If one is cut, the other carries on.'] },
  e: ['crypto>t:Sealed', 'h>t', 't>v', 't>m', 't>o', 'v>b', 'm>b', 'o>b', 'b>a:Reply', 'b>Visa', 'b>Mastercard', 'b>Other networks'], go: ['t', 'v', 'b', 'a'] },
stream: { in: [['gateway', 1], ['auth', 0], ['capture', 2]], out: [['notify', 1], ['risk', 0], ['Reporting', 2]], n: {
  a: [1, 1, 'door', 0, 'Producer API'], s: [2, 1, 'stream', 1, 'Event stream, 48 lanes'], g: [1, 2, 'fn', 'Shape check', 'Schema registry', 'Makes sure every headline is written the same way.'], m: [2, 2, 'store', 2, 'Storage, seven days'], b: [3, 1, 'service', 3, 'Consumer groups'], c: [2, 0, 'stream', 'Second home', 'Copy in another region', 'A live copy far away, ready if this region has a bad day.'], d: [3, 2, 'queue', 'Lost and found', 'Dead-letter queue', 'Anything a reader could not understand waits here for a person.'] },
  e: ['auth~a', 'gateway~a:News', 'capture~a', 'a>g', 'a~s', 's~c:Copy', 's>m', 's~b', 'b~d', 'b~risk', 'b~notify:Approved', 'b~Reporting'], go: ['a', 'g', 's', 'm', 'c', 'b', 'd'] },
notify: { in: [['stream', 1], ['merchants', 0]], out: [['The merchant', 1], ['Email', 0], ['Daily file', 2]], n: {
  l: [1, 1, 'fn', 0, 'Function'], p: [1, 0, 'db', 'Wish list', 'Database', 'What each merchant asked to hear, and where to send it.'], w: [2, 1, 'service', 1, 'Container service'], t: [2, 0, 'store', 'Templates', 'File storage', 'The words for every message, in every language.'], s: [3, 1, 'service', 2, 'Container service'], r: [3, 2, 'clock', 3, 'Delay queue'], g: [2, 2, 'db', 4, 'Database'] },
  e: ['stream~l:Approved', 'merchants>p', 'p>l', 'l>w', 't>w', 'w>s', 's~r:No reply', 's>The merchant:Knock', 's>Email', 's>Daily file', 'g>r'], go: ['l', 'p', 'w', 't', 's', 'r'] },
capture: { in: [['The merchant', 1], ['stream', 0]], out: [['clearing', 1], ['stream', 2]], n: {
  a: [1, 1, 'door', 0, 'API gateway'], m: [2, 1, 'service', 1, 'Container service'], d: [2, 0, 'db', 'Approvals', 'Database', 'Every approval still waiting for its sale.'], n: [1, 0, 'fn', 'Listener', 'Function', 'Hears each approval and files it, ready to be matched.'], q: [2, 2, 'queue', 'Waiting room', 'Queue', 'Holds the sales until the day closes.'], b: [3, 1, 'fn', 2, 'Batch job'], t: [3, 0, 'db', 3, 'Database'], c: [3, 2, 'clock', 'Closing time', 'Scheduler', 'Closes the day for each merchant, in their own time zone.'] },
  e: ['1~n:Approved', 'n>d', '0>a:Shipped', 'a>m', 'd>m:Match', 'm~q', 'm>b', 'c>b', 'b>t', 'b>clearing:Batch', 'c~out1:Day closed'], go: ['a', 'm', 'd', 'q', 'b', 't'] },
clearing: { in: [['capture', 0], ['Card networks', 2]], out: [['Card networks', 0], ['fees', 1], ['Finance', 2]], n: {
  f: [1, 0, 'fn', 0, 'Batch job'], c: [2, 0, 'clock', 1, 'Scheduler'], s: [3, 0, 'door', 'File courier', 'Secure transfer', 'Delivers the file and waits for a receipt.'], i: [1, 2, 'store', 'In tray', 'File storage', 'Where the networks leave their answers overnight.'], b: [2, 2, 'service', 2, 'Batch job'], x: [2, 1, 'db', 'Expected money', 'Database', 'What we think each network owes us.'], l: [3, 2, 'db', 3, 'Database'], d: [3, 1, 'service', 'Difference desk', 'Case tool', 'A person looks at anything that does not match.'] },
  e: ['capture>f:Batch', 'f>c', 'c>s:On time', 's>out0', 'in1>i:Results', 'i>b', 'x>b', 'b>l:Match', 'l>d', 'd>fees', 'l>Finance'], go: ['f', 'c', 's', 'i', 'b', 'x', 'l'] },
fees: { in: [['clearing', 1], ['Card networks', 0]], out: [['The merchant', 1], ['Finance', 2]], n: {
  r: [1, 1, 'fn', 0, 'Function'], t: [1, 0, 'store', 'Price lists', 'File storage', 'Twice a year each network publishes new prices. They land here first.'], i: [2, 0, 'service', 1, 'Rate engine'], n: [2, 1, 'service', 2, 'Rate engine'], o: [2, 2, 'service', 3, 'Rate engine'], b: [3, 1, 'service', 4, 'Container service'], d: [3, 2, 'db', 'Fee ledger', 'Database', 'Every fee on every payment, kept so anyone can ask why.'] },
  e: ['clearing>r:Settled', '1>t:New prices', 't>i', 'r>i', 'r>n', 'r>o', 'i>b', 'n>b:Add up', 'o>b', 'b>d', 'b>The merchant:Payout', 'd>Finance'], go: ['r', 'i', 'n', 'o', 'b', 'd'] },
refunds: { in: [['The merchant', 1]], out: [['clearing', 1], ['stream', 2]], n: {
  a: [1, 1, 'door', 0, 'API gateway'], o: [1, 0, 'db', 'Past payments', 'Database, read only', 'Finds the original payment, even a year later.'], l: [2, 1, 'service', 1, 'Container service'], g: [2, 0, 'cache', 'One at a time', 'Lock', 'Two refunds for the same payment can never run together.'], p: [3, 1, 'service', 2, 'Container service'], t: [3, 2, 'fn', 3, 'Function'], h: [2, 2, 'db', 'Refund history', 'Database', 'What was given back, when, and who asked.'] },
  e: ['0>a:Money back', 'a>o:Find it', 'a>l', 'l>g', 'l>h', 'l>p:Safe', 'p~t', 'p>clearing:Give back', 't~stream'], go: ['a', 'o', 'l', 'g', 'h', 'p', 't'] }
};
// some boxes are systems of their own, and open one level deeper
const line = (nm, x) => ({ name: nm, line: x[0], in: [['Translator', 1]], out: [[x[1], 1], ['Answer desk', 2]], n: {
  f: [1, 1, 'service', 'Formatter', 'Container service', x[2]], c: [1, 2, 'store', 'Rule book', 'File storage', 'The network’s rules, one version ahead of the next change.'], p: [2, 1, 'service', 'Line keeper', 'Always-on service', 'Keeps a fixed set of connections open, day and night.'], h: [2, 0, 'clock', 'Heartbeat', 'Health check', 'Says hello every second, and listens for the hello back.'], k: [2, 2, 'key', 'Line key', 'Hardware key module', 'Signs each message so the network knows it is ours.'], a: [3, 1, 'door', 'Main line', 'Private connection', 'The first way out.'], b: [3, 0, 'door', 'Backup line', 'Private connection', 'The second way out, from another building.'], r: [3, 2, 'fn', 'Reply reader', 'Function', 'Matches each reply to the payment that asked.'] },
  e: ['0>f', 'c>f', 'f>p', 'h>p', 'p>k', 'p>a', 'p>b', 'a>' + x[1] + ':Ask', 'a>r', 'r>Answer desk:Reply'], go: ['f', 'c', 'p', 'k', 'a', 'r'] });
const SUB = {
  'gateway/visa': line('Visa line', ['A private line to Visa that is always open.', 'Visa', 'Writes the message the way Visa wants to read it.']),
  'gateway/mc': line('Mastercard line', ['A second private line, with its own rules.', 'Mastercard', 'Writes the message the way Mastercard wants to read it.']),
  'gateway/other': line('Other networks', ['Amex, Discover, JCB and the debit networks.', 'Amex, JCB and more', 'Picks the right dialect for each smaller network.']),
  'data/shelf': { name: 'Blueprint shelf', line: 'Every route a payment may take, written down once.', in: [['Blueprint editor', 1]], out: [['Chooser', 1], ['Rehearsal', 2]], n: {
    i: [1, 1, 'service', 'Intake', 'Container service', 'Receives an approved drawing and gives it a version number.'], c: [2, 0, 'fn', 'Clash check', 'Rules engine', 'Two blueprints may never claim the same payment.'], v: [2, 1, 'db', 'Versions', 'Database', 'Every blueprint there ever was, so we can always go back.'], l: [3, 1, 'cache', 'Live set', 'Cache', 'The seven routes in use right now.'], h: [2, 2, 'store', 'Drawings', 'File storage', 'The picture and the reasons behind each route.'], u: [3, 0, 'clock', 'Undo', 'One-press rollback', 'Puts yesterday’s set back in seconds.'] },
    e: ['0>i:Approved', 'i>c', 'i>v', 'i>h', 'v>l:Go live', 'u>l', 'l>Chooser:Routes', 'l>Rehearsal'], go: ['i', 'c', 'v', 'h', 'l'] }
};

window.SKY = {
functions: [
  { id: 'rec', name: 'Receive', big: 'It takes off', say: 'The merchant’s terminal sends us your payment.', does: 'Welcome the payment and make sure it comes from a merchant we know.' },
  { id: 'id', name: 'Identify the card', say: 'A Visa credit card, from the United States. The first digits gave it away.', does: 'Work out what kind of card this is, and keep its number safe.' },
  { id: 'risk', name: 'Check the risk', say: 'We look for signs of fraud. This one looks safe.', does: 'Look for signs of fraud before the payment goes any further.' },
  { id: 'plan', name: 'Select the blueprint', say: 'One route out of many, picked for this card, this country and this merchant.', does: 'Pick the one route this payment will follow.' },
  { id: 'prep', name: 'Prepare the payment', say: 'We choose what to send, so the bank finds it easy to say yes.', does: 'Choose what to send to the bank, and seal it.' },
  { id: 'net', name: 'Get approval', say: 'The bank says yes, and sets the money aside.', does: 'Ask the customer’s bank, through the card network.' },
  { id: 'note', name: 'Notify the merchant', say: 'The answer reaches the terminal. The coffee is yours.', does: 'Tell the merchant, and every system that needs to know.' },
  { id: 'pay', name: 'Pay the merchant', say: 'Your bank pays, the merchant is paid, and the fees are settled.', does: 'Collect the money, pay it out, and work out the cost.' }
],
route: ['auth', 'bin', 'tokens', 'risk', 'data', 'decision', 'crypto', 'gateway', 'stream', 'notify', 'capture', 'clearing', 'fees'],
links: [['merchants', 'auth'], ['merchants', 'bin'], ['refunds', 'fees'], ['refunds', 'clearing'], ['tokens', 'crypto'], ['stream', 'capture'], ['risk', 'decision']],
systems: [
{ id: 'auth', fn: 'rec', nick: 'Front Door', mark: 'rec', shape: 'line', name: 'Authorization API', line: 'The front door for every payment.',
  follow: ['Seshu taps a card', 'The payment arrives at the front door.'],
  parts: [
    P('Front desk', 'gate', 'Greets every request and makes sure it comes from a merchant we know.', 'A payment request', 'A known merchant', ['Sign-in', 'Merchant list', 'Limits']),
    P('Checker', 'scan', 'Reads the request and catches missing or wrong details before they cost time.', 'A known merchant’s request', 'A clean request', ['Format', 'Amount', 'Currency']),
    P('Conductor', 'core', 'Calls each system in the right order and keeps the clock running.', 'A clean request', 'One final answer', ['Order of steps', 'Time limits', 'Backup plan']),
    P('Journal', 'book', 'Writes down what happened, so the same payment is never taken twice.', 'The final answer', 'A lasting record', ['Payment record', 'Repeat check', 'History'])
  ],
  cards: [tour(),
    card('try', 'Pay twice by accident', 'Press the button too many times', { opts: [['How many times did they press Pay?', 'n', [[1, 'Once'], [2, 'Twice'], [5, 'Five times']]], ['Is the repeat check on?', 'c', [[1, 'On'], [0, 'Off']]]], start: { n: 2, c: 1 }, out: s => { const k = s.c ? 1 : s.n; return { big: k === 1 ? 'Charged once' : 'Charged ' + (k === 2 ? 'twice' : 'five times'), say: k === 1 && s.n > 1 ? 'The Journal has seen this payment before, so it gives back the first answer.' : k === 1 ? 'One press, one payment.' : 'Without the check, every press becomes a new payment.', tone: k === 1 ? 'good' : 'bad', view: list(...Array.from({ length: s.n }, (_, i) => ['Press ' + (i + 1), i && s.c ? 'Same answer as before' : 'New payment, $4.50', i && s.c ? 'calm' : i ? 'bad' : 'good'])) }; } }),
    card('api', 'Talk to it', 'What a merchant asks, and what we answer', { calls: [
      { name: 'Can I take this payment?', send: [['How much', 'amount', '4.50 USD'], ['Which card', 'card', '4111 •••• 1111'], ['Where', 'channel', 'in store'], ['Payment number', 'reference', 'CAFE-1042']], back: [['The answer', 'status', 'approved'], ['Approval code', 'authCode', '05731A'], ['Set aside until', 'validUntil', '1 January']] },
      { name: 'Never mind, let it go', send: [['Payment number', 'reference', 'CAFE-1042'], ['Reason', 'reason', 'order cancelled']], back: [['The answer', 'status', 'released'], ['Money freed', 'amount', '4.50 USD']] }] }),
    card('what', 'What if it breaks?', 'Three bad days, and what happens', { rows: [['The bank does not answer', 'We wait a moment, ask once more, then tell the merchant so nobody stands there guessing.'], ['One of our data centers goes down', 'The other one is already running, and takes over the traffic.'], ['A merchant sends far too much at once', 'We slow that merchant down, so everyone else is not affected.']] })
  ] },
{ id: 'merchants', fn: 'rec', nick: 'Shop Book', name: 'Merchant Profile', line: 'Knows every shop, and what each one is allowed to do.',
  parts: [
    P('Welcome desk', 'gate', 'Where a new shop signs up and tells us who it is.', 'A new shop', 'An open account', ['Sign-up', 'Papers', 'Agreement']),
    P('Background check', 'scan', 'Makes sure the business is real before it takes a single payment.', 'An open account', 'A trusted shop', ['Identity', 'Sanctions lists', 'Approval']),
    P('Quick answer', 'core', 'Tells the other systems what a shop may do, thousands of times a second.', 'A shop number', 'What it may do', ['Limits', 'Countries', 'Card types']),
    P('Profile store', 'book', 'The one place where every shop’s details are kept.', 'A trusted shop', 'One true record', ['Details', 'Settings', 'Past changes'])
  ],
  cards: [tour(),
    card('try', 'Open a new shop', 'What it takes to say yes', { opts: [['What kind of shop?', 'k', [['cafe', 'A café'], ['jewel', 'Online jewelry']]], ['Papers complete?', 'p', [[1, 'Yes'], [0, 'One is missing']]]], start: { k: 'cafe', p: 1 }, out: s => ({ big: !s.p ? 'Almost there' : s.k === 'cafe' ? 'Open today' : 'A closer look first', say: !s.p ? 'We ask for the missing paper and keep the place in line.' : s.k === 'cafe' ? 'Low risk and complete papers, so the shop can start right away.' : 'High-value goods sold online get a second pair of eyes.', tone: !s.p ? 'warn' : s.k === 'cafe' ? 'good' : 'warn', view: path('Sign up', 'Check papers', !s.p ? 'Ask for one more' : s.k === 'cafe' ? 'Open' : 'Second look') }) }),
    card('api', 'Talk to it', 'One question, asked on every payment', { calls: [{ name: 'May this shop take this payment?', send: [['Shop number', 'merchantId', 'CAFE-88'], ['Card type', 'funding', 'credit'], ['Country', 'country', 'US']], back: [['The answer', 'allowed', 'yes'], ['Daily limit left', 'remaining', '18,400.00 USD']] }] }),
    card('what', 'When a shop changes', 'Three changes, and who hears', { rows: [['A new bank account', 'Checked twice by two people before a cent goes there.'], ['A new country', 'New rules apply from the next payment.'], ['The shop closes', 'New payments stop. Refunds keep working for months.']] })
  ] },
{ id: 'crypto', fn: 'prep', nick: 'Sealed Envelope', name: 'Message Encryption', line: 'Seals every message so only the right reader can open it.',
  parts: [
    P('Envelope maker', 'press', 'Wraps the message so nobody on the way can read it.', 'A plain message', 'A wrapped message', ['Wrap', 'Address', 'Expiry']),
    P('Key keeper', 'vault', 'Guards the keys inside special hardware. They never leave it.', 'A request to sign', 'A signature', ['Our keys', 'Spare keys', 'Who may use them']),
    P('Signer', 'book', 'Signs the envelope, so the reader knows it is really from us.', 'A wrapped message', 'A signed message', ['Sign', 'Stamp', 'Version']),
    P('Second seal', 'core', 'Adds the reader’s own lock. Only they hold the key that opens it.', 'A signed message', 'A sealed message', ['Their key', 'Lock', 'Label'])
  ],
  cards: [tour(),
    card('try', 'Open the envelope', 'Who can read it, and who cannot', { opts: [['Who is trying?', 'w', [['bank', 'The right bank'], ['thief', 'Someone listening in'], ['old', 'The bank, with an old key']]]], start: { w: 'thief' }, out: s => ({ big: { bank: 'It opens', thief: 'Only scrambled letters', old: 'Not with that key' }[s.w], say: { bank: 'The bank’s key fits the outer lock, and our signature proves who wrote it.', thief: 'Without the bank’s key there is nothing to read.', old: 'We ask them for the new key and send it again.' }[s.w], tone: { bank: 'good', thief: 'good', old: 'warn' }[s.w], view: list(['Outer lock', s.w === 'bank' ? 'Opens' : 'Stays shut', s.w === 'bank' ? 'good' : 'bad'], ['Our signature', s.w === 'bank' ? 'Checks out' : 'Not seen', s.w === 'bank' ? 'good' : 'calm'], ['The payment inside', s.w === 'bank' ? 'Readable' : 'Hidden', s.w === 'bank' ? 'good' : 'calm']) }) }),
    card('what', 'Changing the locks', 'How a new key goes live', { rows: [['Both keys work', 'For a while the old and the new key are both accepted.'], ['Everyone moves over', 'Each partner switches when they are ready.'], ['The old key is retired', 'Once nobody uses it, it is destroyed for good.']] }),
    card('events', 'News it shares', 'What the watchers hear', { items: [['Key changed', 'A new key took over on schedule.', ['Audit team', 'Bank Line']], ['Seal refused', 'Someone sent a message we could not trust.', ['Security team']], ['Key due soon', 'A partner’s key expires this month.', ['Partner team']]] })
  ] },
{ id: 'bin', fn: 'id', nick: 'Card Checker', mark: 'id', shape: 'loop', name: 'BIN Management', line: 'Knows every card from its first digits.',
  follow: ['It’s a Visa credit card', 'The first digits give it away.'],
  parts: [
    P('Collector', 'plug', 'Picks up fresh card lists from each network.', 'Network files', 'Raw card lists', ['Visa', 'Mastercard', 'Others']),
    P('Cleaner', 'press', 'Checks the lists, settles differences and puts them in one format.', 'Raw card lists', 'One clean list', ['Compare', 'Correct', 'Approve']),
    P('Card library', 'shelf', 'Keeps every card range, today’s and tomorrow’s, ready to read.', 'One clean list', 'Every card range', ['Today', 'Next change', 'Past versions']),
    P('Quick look', 'scan', 'Answers in an instant: brand, type, country and bank.', 'First digits', 'Brand, type, country', ['Memory', 'Lookup', 'Answer'])
  ],
  cards: [tour(),
    card('try', 'Read a card', 'Pick the first digits, see what they say', { opts: [['First digits', 'd', [['v', '4111 11'], ['m', '5555 55'], ['a', '3782 82'], ['j', '3530 11']]]], start: { d: 'v' }, out: s => { const c = { v: ['Visa credit', 'United States', 'Yes', 'Yes'], m: ['Mastercard debit', 'United States', 'Yes', 'Yes'], a: ['Amex credit', 'United States', 'No', 'Yes'], j: ['JCB credit', 'Japan', 'No', 'Yes'] }[s.d]; return { big: c[0], say: 'Issued in ' + (c[1] === 'Japan' ? 'Japan' : 'the United States') + '.', view: list(['Brand and type', c[0], 'good'], ['Country', c[1], 'calm'], ['Can go to a debit network', c[0].includes('debit') ? 'Yes' : 'No', c[0].includes('debit') ? 'good' : 'calm'], ['Can become a token', c[3], 'good']) }; } }),
    card('api', 'Talk to it', 'One question, asked millions of times', { calls: [{ name: 'What is this card?', send: [['First digits', 'bin', '411111']], back: [['Brand', 'brand', 'Visa'], ['Type', 'funding', 'credit'], ['Country', 'country', 'US'], ['Bank', 'issuer', 'Example Bank']] }, { name: 'What changed this week?', send: [['Since', 'from', '19 December']], back: [['New ranges', 'added', '214'], ['Closed ranges', 'removed', '38'], ['Goes live', 'effective', '28 December']] }] }),
    card('events', 'News it shares', 'Who hears when the lists change', { items: [['Card list updated', 'A new clean list is ready.', ['Risk & Fraud', 'Platform Data']], ['Range closed', 'A bank stopped using a set of cards.', ['Token Vault']], ['Update held back', 'The new list looked wrong, so we kept the old one.', ['Support team']]] })
  ] },
{ id: 'tokens', fn: 'id', nick: 'Card Safe', mark: 'vault', shape: 'hub', name: 'Token Vault', line: 'Swaps card numbers for safe stand-ins.',
  follow: ['The card number is locked away', 'A token takes its place from here on.'],
  parts: [
    P('Vault', 'vault', 'The one place where real card numbers live, under lock and key.', 'A card number', 'A locked record', ['Locked numbers', 'Keys', 'Who may enter']),
    P('Token maker', 'press', 'Creates a stand-in that is useless to anyone who steals it.', 'A locked record', 'A new token', ['Our tokens', 'Network tokens', 'One-time codes']),
    P('Wallet shelf', 'shelf', 'Remembers which token belongs to which merchant and customer.', 'A new token', 'A saved card', ['Merchant', 'Customer', 'Card']),
    P('Card refresher', 'clock', 'Swaps in the new card when an old one expires, so subscriptions keep working.', 'An expired card', 'An up-to-date card', ['Expiry watch', 'Network updates', 'Swap']),
    P('Key service', 'plug', 'Changes the locks on a schedule and proves that it did.', 'A key that is due', 'A fresh key', ['Key store', 'Schedule', 'Proof'])
  ],
  cards: [tour(),
    card('try', 'Steal this card', 'See what a thief really gets', { opts: [['What did they take?', 'w', [['card', 'The card number'], ['token', 'The token']]], ['Where do they use it?', 'u', [['same', 'The same shop'], ['other', 'Another shop']]]], start: { w: 'token', u: 'other' }, out: s => s.w === 'card' ? { big: 'It works. That’s bad.', say: 'A card number works almost anywhere, until someone notices.', tone: 'bad', view: path('4111 •••• 1111', s.u === 'same' ? 'Same shop' : 'Any shop', 'Goes through') } : s.u === 'other' ? { big: 'Useless', say: 'The token only works for the shop it was made for.', tone: 'good', view: path('4895 •••• 7720', 'Another shop', 'Refused') } : { big: 'Still no luck', say: 'Even at the same shop, it needs a one-time code that the thief does not have.', tone: 'good', view: path('4895 •••• 7720', 'No one-time code', 'Refused') } }),
    card('api', 'Talk to it', 'Save a card without ever keeping it', { calls: [{ name: 'Save this card for next time', send: [['The card', 'card', '4111 •••• 1111'], ['The customer', 'customer', 'maria-88']], back: [['The token', 'token', 'tok_7Q2f'], ['Ends in', 'last4', '1111'], ['Good until', 'expiry', '09/29']] }, { name: 'Forget this card', send: [['The token', 'token', 'tok_7Q2f']], back: [['The answer', 'status', 'forgotten']] }] }),
    card('what', 'Who can see what', 'Three people, three views', { rows: [['The merchant', 'Sees the token and the last four digits. Never the full number.'], ['Our support team', 'Sees the last four digits and the brand. Nothing else.'], ['The card network', 'Sees the token, and is the only one who can turn it back into the card.']] })
  ] },
{ id: 'risk', fn: 'risk', nick: 'Fraud Watch', mark: 'risk', shape: 'fork', name: 'Risk & Fraud', line: 'Scores every payment before it goes any further.',
  follow: ['It looks safe', 'Nothing unusual about this one.'],
  parts: [
    P('Intake', 'gate', 'Gathers what we know about the payment in one place.', 'The payment', 'A full picture', ['Card', 'Device', 'Merchant']),
    P('Past behavior', 'shelf', 'Compares it with how this card and this shop normally act.', 'A full picture', 'What is normal', ['Card history', 'Shop history', 'Speed']),
    P('Scoring model', 'dial', 'Turns hundreds of small clues into one score.', 'A full picture', 'A score', ['Clues', 'Model', 'Reasons']),
    P('House rules', 'scan', 'Applies the clear-cut rules, such as blocked cards.', 'A full picture', 'Yes, no or look closer', ['Block list', 'Merchant rules', 'Limits']),
    P('Verdict', 'scale', 'Weighs it all: let it pass, ask for proof, or stop it.', 'Score and rules', 'Pass, prove or stop', ['Weigh', 'Decide', 'Explain'])
  ],
  cards: [tour(),
    card('try', 'Be the fraud model', 'Change the clues, watch the score', { opts: [['How much?', 'a', [[0, 'A $4.50 coffee'], [28, 'A $900 phone']]], ['Where?', 'w', [[0, 'Their usual shop'], [30, 'Online, abroad']]], ['When?', 't', [[0, '9 in the morning'], [14, '3 at night']]], ['How many tries?', 'n', [[0, 'First try'], [24, 'Ninth try']]]], start: { a: 28, w: 0, t: 0, n: 0 }, out: s => { const k = 4 + s.a + s.w + s.t + s.n, m = k < 35 ? 0 : k < 65 ? 1 : 2; return { big: ['Let it pass', 'Ask for proof', 'Stop it'][m], say: ['Nothing here that this card has not done before.', 'Odd, but possible. The customer confirms with their bank first.', 'Too many warning signs at once.'][m], tone: ['good', 'warn', 'bad'][m], view: { meter: k, marks: ['Pass', 'Prove', 'Stop'] } }; } }),
    card('events', 'News it shares', 'What others learn from a score', { items: [['Payment scored', 'Every payment, with its score and the reasons.', ['Decision Engine', 'Reporting']], ['Payment stopped', 'Too risky, so it never reached the bank.', ['Notification Platform', 'Merchant']], ['Pattern spotted', 'Many cards tried at one shop in a minute.', ['Fraud team']]] }),
    card('what', 'Too strict or too soft?', 'The balance every business has to strike', { rows: [['Too strict', 'Good customers get turned away, and some never come back.'], ['Too soft', 'Fraud gets through, and the merchant pays for it later.'], ['Where we aim', 'Each merchant sets its own comfort level, and the model learns from every outcome.']] })
  ] },
{ id: 'data', fn: 'plan', nick: 'Route Planner', mark: 'plan', shape: 'climb', name: 'Platform Data', line: 'Holds the blueprints and picks the route.',
  follow: ['One route is chosen', 'Out of many ways to reach the bank.'],
  parts: [
    P('Blueprint shelf', 'book', 'Every route a payment may take, written down once.', 'Agreed routes', 'All blueprints', ['Networks', 'Regions', 'Merchants']),
    P('Matcher', 'sort', 'Narrows the list to the blueprints that fit this payment.', 'Card, country, merchant', 'A short list', ['Card', 'Country', 'Setup']),
    P('Chooser', 'core', 'Picks the best one that is open right now.', 'A short list', 'One blueprint', ['Cost', 'Health', 'Preference']),
    P('Hand-off', 'plug', 'Passes the chosen route on, with everything needed to follow it.', 'One blueprint', 'Route instructions', ['Adapter', 'Backend', 'Network'])
  ],
  cards: [tour(),
    card('try', 'Plan a route', 'Pick a card and a place', { opts: [['Which card?', 'c', [['v', 'Visa credit'], ['m', 'Mastercard debit'], ['j', 'JCB credit']]], ['Where?', 'r', [['us', 'United States'], ['eu', 'Europe']]], ['Paid how?', 'h', [['s', 'In store'], ['o', 'Online']]]], start: { c: 'j', r: 'us', h: 's' }, out: s => { const direct = s.c === 'j' && s.r === 'eu', ad = direct && s.h === 'o' ? 'Adapter C' : s.h === 's' ? 'Adapter B' : 'Adapter A', net = s.c === 'v' ? 'Visa' : s.c === 'm' ? 'Mastercard' : direct ? 'JCB' : 'Discover'; return { big: direct ? 'Straight to JCB' : s.c === 'j' ? 'JCB, through Discover' : 'Through ' + (s.c === 'm' ? 'Core Two' : 'Core One'), say: direct ? 'We connect to JCB directly here, so no core system sits in between.' : s.c === 'j' ? 'In the US, JCB cards travel on the Discover network.' : s.c === 'm' ? 'Core Two handles most debit cards.' : 'Core One handles most credit cards.', view: direct ? path('Main API', ad, net) : path('Main API', ad, s.c === 'm' ? 'Core Two' : 'Core One', net) }; } }),
    card('link', 'Routing blueprints', 'All nine combinations, seven in use', { href: 'routing.html' }),
    card('what', 'Change a route safely', 'How a new blueprint goes live', { rows: [['Draw it', 'Someone who owns the route writes the new blueprint.'], ['Rehearse it', 'Yesterday’s payments run through it, on paper only.'], ['Open it slowly', 'One payment in a hundred takes it first. If anything looks wrong, it closes itself.']] })
  ] },
{ id: 'decision', fn: 'prep', nick: 'Approval Coach', mark: 'prep', shape: 'hub', name: 'Decision Engine', line: 'Finds the version the bank is most likely to approve.',
  follow: ['Dressed for approval', 'We choose what to send, and what to leave out.'],
  parts: [
    P('Decider', 'core', 'Brings the clues together and settles on one plan for this payment.', 'Payment and clues', 'A plan', ['Goals', 'Plan', 'Fallback']),
    P('Credential picker', 'vault', 'Token first or card number first? It depends on the bank.', 'Card and bank', 'What to send first', ['Token', 'Card number', 'Order']),
    P('Bank habits', 'dial', 'Remembers what each bank tends to say yes to.', 'Past answers', 'The best odds', ['By bank', 'By card', 'By hour']),
    P('Detail trimmer', 'belt', 'Keeps the details that help, and drops the ones that hurt.', 'All details', 'The right details', ['Security code', 'Address', 'Extra proof']),
    P('Second chance', 'sort', 'If the first try fails, it picks a smarter second one.', 'A soft no', 'A better try', ['Reason', 'New plan', 'Stop rule'])
  ],
  cards: [tour(),
    card('try', 'Win the approval', 'Token, card number, or both in turn', { opts: [['Send first', 'f', [['t', 'Token'], ['p', 'Card number']]], ['If the bank says no', 'r', [[1, 'Try the other'], [0, 'Give up']]], ['Security code', 'c', [[1, 'Send it'], [0, 'Leave it out']]]], start: { f: 't', r: 0, c: 1 }, note: 'Sample numbers', out: s => { const a = (s.f === 't' ? 91 : 87) + (s.c ? 0 : 1), b = s.r ? a + (100 - a) * .35 : a, k = Math.round(b * 10) / 10; return { big: k + ' in 100 approved', say: s.r ? 'The second try wins back some of the payments that would have been lost.' : s.f === 't' ? 'Many banks trust a token more. A second try would add a few more.' : 'A fair start, but many banks prefer a token.', tone: k > 92 ? 'good' : 'warn', view: bars(['First try', a, 'royal', a.toFixed(0)], ['Second try', Math.round((b - a) * 10) / 10, 'green', '+' + (b - a).toFixed(1)], ['Still declined', 100 - k, 'sand', (100 - k).toFixed(1)]) }; } }),
    card('try', 'Run an experiment', 'Two ideas, side by side', { opts: [['How many payments get the new idea?', 's', [[5, '5 in 100'], [20, '20 in 100'], [50, 'Half']]], ['How long?', 'd', [[1, 'One day'], [14, 'Two weeks']]]], start: { s: 5, d: 1 }, out: s => { const sure = s.s * s.d; return sure > 250 ? { big: 'Clear winner', say: 'Enough payments to trust the result. The new idea can go to everyone.', tone: 'good', view: { meter: 92, marks: ['A guess', 'A hint', 'Sure'] } } : sure > 60 ? { big: 'Good sign', say: 'It leans the right way. A little more time would settle it.', tone: 'warn', view: { meter: 55, marks: ['A guess', 'A hint', 'Sure'] } } : { big: 'Too early to say', say: 'A small group for a short time can win by luck.', tone: 'calm', view: { meter: 14, marks: ['A guess', 'A hint', 'Sure'] } }; } }),
    card('events', 'News it shares', 'How the rest of the platform learns', { items: [['Plan chosen', 'What we sent first, and why.', ['Authorization API']], ['Second try won', 'The other version got a yes.', ['Bank habits', 'Reporting']], ['Experiment finished', 'One idea did better than the other.', ['Product team']]] })
  ] },
{ id: 'gateway', fn: 'net', nick: 'Bank Line', mark: 'net', shape: 'fork', name: 'Network Gateway', line: 'Speaks every card network’s language.',
  follow: ['Approved', 'Visa asked the bank. The bank said yes.'],
  parts: [
    P('Translator', 'core', 'Turns our message into the exact format each network expects.', 'Our message', 'Their format', ['Fields', 'Rules', 'Versions']),
    P('Visa line', 'plug', 'A private line that is always open.', 'Their format', 'Their reply', ['Main line', 'Backup line', 'Heartbeat']),
    P('Mastercard line', 'plug', 'A second private line, with its own rules.', 'Their format', 'Their reply', ['Main line', 'Backup line', 'Heartbeat']),
    P('Other networks', 'plug', 'Amex, Discover, JCB and the debit networks.', 'Their format', 'Their reply', ['Amex', 'Discover, JCB', 'Debit']),
    P('Answer desk', 'tower', 'Reads the reply and turns it back into plain yes or no.', 'Their reply', 'Yes or no, and why', ['Approval code', 'Reason', 'Advice'])
  ],
  cards: [tour(),
    card('try', 'Decode a decline', 'What the bank says, and what it means', { opts: [['The bank answers', 'c', [['51', '51'], ['05', '05'], ['54', '54'], ['91', '91']]]], start: { c: '51' }, out: s => { const c = { 51: ['Not enough money', 'Try again after payday, not right now.', 'Try later', 'warn'], '05': ['Just “no”', 'The bank will not say why. One smarter try is fine, more is not.', 'One more try', 'warn'], 54: ['The card has expired', 'Ask the Token Vault for the new card.', 'Get the new card', 'good'], 91: ['The bank is asleep', 'Its system is down. The same payment may work in a minute.', 'Wait a minute', 'good'] }[s.c]; return { big: c[0], say: c[1], tone: c[3], view: path('Code ' + s.c, c[0], c[2]) }; } }),
    card('what', 'If a line goes quiet', 'How we keep talking', { rows: [['We notice first', 'Each line has a heartbeat. One missed beat raises a flag.'], ['Traffic moves', 'Payments switch to the backup line on their own.'], ['Nothing is lost', 'Anything in flight is checked, so no one is charged twice.']] }),
    card('events', 'News it shares', 'Every answer, passed along', { items: [['Payment approved', 'The bank said yes.', ['Notification Platform', 'Capture API']], ['Payment declined', 'The bank said no, with a reason.', ['Decision Engine', 'Merchant']], ['Line switched', 'We moved to a backup line.', ['Support team']]] })
  ] },
{ id: 'stream', fn: 'note', nick: 'News Wire', mark: 'stream', shape: 'line', name: 'Event Stream', line: 'Carries the news between systems.',
  follow: ['The news goes out', 'Every system hears it at once.'],
  parts: [
    P('On-ramp', 'belt', 'Takes in news from every system, in order.', 'Something happened', 'An event', ['Sender', 'Order', 'Stamp']),
    P('Stream', 'flow', 'Many lanes side by side, so no one waits in line.', 'An event', 'Events in motion', ['Lanes', 'Copies', 'Speed']),
    P('Memory', 'shelf', 'Keeps the last days of news, so late readers can catch up.', 'Events in motion', 'A replay', ['Seven days', 'Replay', 'Clean-up']),
    P('Broadcast', 'tower', 'Lets each system pick the news it cares about.', 'A replay', 'The right news', ['Topics', 'Readers', 'Place in line'])
  ],
  cards: [tour(),
    card('try', 'Miss the news', 'Switch a reader off, then on again', { opts: [['Notification Platform is', 'o', [[1, 'Awake'], [0, 'Off for an hour']]], ['The stream remembers', 'm', [[1, 'Seven days'], [0, 'Nothing']]]], start: { o: 0, m: 1 }, out: s => s.o ? { big: 'Nothing missed', say: 'It reads each event the moment it arrives.', tone: 'good', view: list(['Payment approved', 'Read', 'good'], ['Payment captured', 'Read', 'good'], ['Payment refunded', 'Read', 'good']) } : s.m ? { big: 'Late, but complete', say: 'It picks up exactly where it left off.', tone: 'good', view: list(['Payment approved', 'Read an hour late', 'warn'], ['Payment captured', 'Read an hour late', 'warn'], ['Payment refunded', 'Read', 'good']) } : { big: 'Two merchants never hear', say: 'Without a memory, whatever happened in that hour is gone.', tone: 'bad', view: list(['Payment approved', 'Lost', 'bad'], ['Payment captured', 'Lost', 'bad'], ['Payment refunded', 'Read', 'good']) } }),
    card('events', 'What is on the stream', 'The headlines of one payment', { items: [['Payment received', 'It came through the front door.', ['Risk & Fraud', 'Reporting']], ['Payment approved', 'The bank said yes.', ['Notification Platform', 'Capture API']], ['Payment captured', 'The sale was sent in.', ['Clearing', 'Network Fees']], ['Merchant paid', 'The money is in their account.', ['Notification Platform', 'Reporting']]] }),
    card('what', 'Why not just call them?', 'Three reasons to broadcast instead', { rows: [['Nobody waits', 'The payment moves on while others read the news in their own time.'], ['New readers are easy', 'A new system can listen in without anyone changing theirs.'], ['Nothing is forgotten', 'If a reader was off, it catches up.']] })
  ] },
{ id: 'notify', fn: 'note', nick: 'Messenger', mark: 'note', shape: 'fork', name: 'Notification Platform', line: 'Tells every merchant what happened.',
  follow: ['The merchant knows', 'The coffee is Seshu’s.'],
  parts: [
    P('Listener', 'flow', 'Reads the news and picks what merchants asked to hear.', 'Events', 'News that matters', ['Read', 'Filter', 'Match']),
    P('Writer', 'book', 'Turns an event into a message the merchant understands.', 'News that matters', 'A message', ['Wording', 'Language', 'Details']),
    P('Sender', 'tower', 'Delivers it their way: system message, email or file.', 'A message', 'A delivery', ['System message', 'Email', 'Daily file']),
    P('Retry clock', 'clock', 'If nobody answers, it tries again later, and later still.', 'A failed delivery', 'Another try', ['1 minute', '1 hour', '1 day']),
    P('Merchant’s door', 'gate', 'Checks that the message arrived, and keeps the proof.', 'A delivery', 'Proof it arrived', ['Signature', 'Receipt', 'Log'])
  ],
  cards: [tour(),
    card('try', 'Knock until they answer', 'What if the merchant’s system is down?', { opts: [['Their system is down for', 'd', [[0, 'No time at all'], [2, 'Ten minutes'], [4, 'Two days']]]], start: { d: 2 }, out: s => { const T = ['Right away', 'After 1 minute', 'After 1 hour', 'After 1 day', 'After 3 days'], k = s.d === 0 ? 0 : s.d; return { big: ['First knock', '', 'Third knock', '', 'Fifth knock'][k], say: ['They answered straight away.', '', 'Two tries failed. The third got through, with nothing lost.', '', 'We kept the message safe until they were back.'][k], tone: 'good', view: list(...T.slice(0, k + 1).map((t, i) => [t, i === k ? 'Delivered' : 'No answer', i === k ? 'good' : 'calm'])) }; } }),
    card('events', 'What merchants can hear', 'They choose, we deliver', { items: [['Payment approved', 'Hand over the goods.', ['Merchant’s checkout']], ['Money on its way', 'The payout has left us.', ['Merchant’s finance team']], ['Customer disputes a payment', 'Reply with proof within a set time.', ['Merchant’s support team']]] }),
    card('api', 'Talk to it', 'Sign up for the news', { calls: [{ name: 'Tell me when a payment is approved', send: [['The news I want', 'event', 'payment.approved'], ['Send it to', 'url', 'cafe.example/news']], back: [['The answer', 'status', 'subscribed'], ['Your secret stamp', 'signingKey', 'shown once']] }, { name: 'Send that one again', send: [['Message number', 'id', 'msg_9041']], back: [['The answer', 'status', 'sent again'], ['Tries so far', 'attempts', '2']] }] })
  ] },
{ id: 'capture', fn: 'pay', nick: 'Collector', mark: 'capture', shape: 'climb', name: 'Capture API', line: 'Sends in the sale, so the money can be collected.',
  follow: ['The sale is sent in', 'Set aside becomes really owed.'],
  parts: [
    P('Sale desk', 'gate', 'Takes the merchant’s word that the goods were handed over.', '“It shipped”', 'A sale to collect', ['Request', 'Merchant', 'Amount']),
    P('Matcher', 'scale', 'Makes sure the sale fits the approval it came from.', 'A sale to collect', 'A matched sale', ['Approval', 'Amount left', 'Time left']),
    P('Day’s batch', 'belt', 'Gathers the day’s sales, ready to go out together.', 'Matched sales', 'One tidy batch', ['Collect', 'Close', 'Count']),
    P('Till', 'coins', 'Adds up what each merchant is owed.', 'One tidy batch', 'Totals per merchant', ['Sales', 'Refunds', 'Total'])
  ],
  cards: [tour(),
    card('try', 'Ship it in parts', 'One order, several boxes', { opts: [['The order is $120. How much has shipped?', 's', [[0, 'Nothing yet'], [45, 'One box, $45'], [120, 'All of it']]], ['The rest', 'r', [[1, 'Ships later'], [0, 'Is cancelled']]]], start: { s: 45, r: 1 }, out: s => { const left = 120 - s.s; return { big: s.s ? usd(s.s) + ' collected' : 'Nothing collected', say: s.s === 120 ? 'Everything shipped, so everything is collected.' : s.r ? usd(left) + ' stays set aside for the next box.' : usd(left) + ' goes back to the customer.', tone: s.s ? 'good' : 'calm', view: bars(['Collected', s.s / 1.2, 'royal', usd(s.s)], [s.r ? 'Still set aside' : 'Given back', left / 1.2, s.r ? 'sky' : 'sand', usd(left)]) }; } }),
    card('api', 'Talk to it', 'Two words that move money', { calls: [{ name: 'It shipped, collect the money', send: [['Payment number', 'reference', 'CAFE-1042'], ['How much', 'amount', '4.50 USD']], back: [['The answer', 'status', 'captured'], ['Goes out', 'batchDate', 'tonight']] }, { name: 'Collect only part of it', send: [['Payment number', 'reference', 'SHOP-7710'], ['How much', 'amount', '45.00 USD'], ['Is that all?', 'final', 'no']], back: [['The answer', 'status', 'captured'], ['Still set aside', 'remaining', '75.00 USD']] }] }),
    card('what', 'Why wait at all?', 'Approval and collection are two moments', { rows: [['At a café', 'Both happen together. The coffee is handed over right away.'], ['At an online shop', 'The bank says yes today. The money is collected when the box ships.'], ['At a hotel', 'An amount is set aside at check-in. The real bill comes at check-out.']] })
  ] },
{ id: 'clearing', fn: 'pay', nick: 'Bookkeeper', mark: 'clear', shape: 'loop', name: 'Clearing', line: 'Settles each sale with the card network.',
  follow: ['Visa pays us', 'The day’s sales are settled between banks.'],
  parts: [
    P('File maker', 'belt', 'Packs the day’s sales the way each network wants them.', 'One tidy batch', 'Network files', ['Visa', 'Mastercard', 'Others']),
    P('Cut-off clock', 'clock', 'Every network closes at its own hour. This one never misses it.', 'Network files', 'Sent on time', ['Calendar', 'Holidays', 'Alarms']),
    P('Balance check', 'scale', 'Compares what we expected with what arrived, to the cent.', 'Network’s money', 'A clean match', ['Expected', 'Received', 'Difference']),
    P('Ledger', 'book', 'Writes the final numbers that finance relies on.', 'A clean match', 'The official record', ['Entries', 'Accounts', 'Reports'])
  ],
  cards: [tour(),
    card('try', 'Find the missing cents', 'Expected against received', { opts: [['What happened today?', 'w', [['ok', 'A normal day'], ['fee', 'A fee we did not expect'], ['late', 'One file arrived late']]]], start: { w: 'fee' }, note: 'Sample numbers', out: s => { const g = { ok: 1000, fee: 992, late: 860 }[s.w]; return { big: g === 1000 ? 'It balances' : usd(1000 - g) + ' off', say: { ok: 'Expected and received are the same.', fee: 'A new network fee was taken. Network Fees adds it, and the books match again.', late: 'One file missed the cut-off. It arrives tomorrow, and we already know which.' }[s.w], tone: g === 1000 ? 'good' : 'warn', view: bars(['Expected', 100, 'sky', '$1,000.00'], ['Received', g / 10, 'royal', '$' + g.toFixed(2).replace(/^1000/, '1,000')]) }; } }),
    card('what', 'A day at Clearing', 'From closing time to a clean match', { rows: [['Evening', 'The day’s sales are packed and sent before each network’s cut-off.'], ['Overnight', 'The networks work out who owes whom, bank by bank.'], ['Morning', 'The money arrives, and we check it to the cent.']] }),
    card('events', 'News it shares', 'When the money is real', { items: [['File sent', 'The day’s sales are with the network.', ['Reporting']], ['Money received', 'The network has paid us.', ['Merchant payouts']], ['Numbers do not match', 'Something is off by more than a cent.', ['Finance team']]] })
  ] },
{ id: 'fees', fn: 'pay', nick: 'Fee Counter', mark: 'pay', shape: 'fork', name: 'Network Fees', line: 'Works out what each payment really cost.',
  follow: ['The merchant is paid', 'And every fee is accounted for.'],
  parts: [
    P('Reader', 'scan', 'Looks at what kind of payment it was.', 'A settled sale', 'Card, shop, place', ['Card type', 'Shop type', 'Country']),
    P('Interchange', 'coins', 'The part that goes to the customer’s bank.', 'Card, shop, place', 'The bank’s share', ['Rate tables', 'Versions', 'Match']),
    P('Network rates', 'dial', 'The part that goes to the card network.', 'Card, shop, place', 'The network’s share', ['Per payment', 'Per volume', 'Extras']),
    P('Our price', 'book', 'What the merchant agreed to pay us.', 'The merchant’s contract', 'Our share', ['Contract', 'Tiers', 'Discounts']),
    P('Bill maker', 'scale', 'Adds it up, then takes it from the payout or bills it later.', 'All three shares', 'One clear bill', ['Add up', 'Net or later', 'Explain'])
  ],
  cards: [tour(),
    card('try', 'Split a $100 sale', 'See who gets what', { opts: [['Which card?', 'c', [['d', 'Everyday debit'], ['c', 'Standard credit'], ['r', 'Rewards credit']]], ['Paid how?', 'h', [[0, 'In store'], [.3, 'Online']]], ['Fees are', 'n', [[1, 'Taken from the payout'], [0, 'Billed later']]]], start: { c: 'r', h: 0, n: 1 }, note: 'Sample rates', out: s => { const i = { d: .5, c: 1.5, r: 2.1 }[s.c] + s.h, n = .14, u = .3, all = i + n + u; return { big: usd(100 - (s.n ? all : 0)) + ' paid out', say: s.n ? 'The merchant gets the sale with ' + usd(all) + ' of fees already taken out.' : 'The merchant gets the full sale. A bill for ' + usd(all) + ' follows later.', tone: 'good', view: bars(['Customer’s bank', i * 28, 'bronze', usd(i)], ['Card network', n * 28, 'royal', usd(n)], ['Us', u * 28, 'sky', usd(u)]) }; } }),
    card('what', 'Explain it to a merchant', 'Three fees, one sentence each', { rows: [['Interchange', 'Pays the customer’s bank for the risk it takes and the card it runs.'], ['Network fee', 'Pays Visa or Mastercard for carrying the payment.'], ['Our fee', 'Pays us for taking the payment and moving the money.']] }),
    card('events', 'News it shares', 'When costs are known', { items: [['Fee worked out', 'The exact cost of one payment.', ['Clearing', 'Merchant’s report']], ['Rates changed', 'A network published new prices.', ['Product team']], ['Better rate missed', 'One more detail would have made it cheaper.', ['Decision Engine']]] })
  ] },
{ id: 'refunds', fn: 'pay', nick: 'Money Back', mark: 'refund', shape: 'loop', off: 1, name: 'Refunds', line: 'Sends money back, the right way round.',
  parts: [
    P('Refund desk', 'gate', 'Takes the request and finds the original payment.', '“Give it back”', 'The original payment', ['Request', 'Find it', 'Who may ask']),
    P('Limit check', 'scan', 'Makes sure we never give back more than was paid.', 'The original payment', 'A safe amount', ['Paid', 'Already returned', 'Left']),
    P('Payer', 'coins', 'Sends the money back to the same card.', 'A safe amount', 'Money on its way', ['Same card', 'Other way', 'Timing']),
    P('Teller', 'tower', 'Lets the customer and the merchant know.', 'Money on its way', 'Everyone informed', ['Merchant', 'Customer', 'Finance'])
  ],
  cards: [tour(),
    card('try', 'Give it back', 'An $80 order, returned in pieces', { opts: [['Already refunded', 'a', [[0, 'Nothing'], [50, '$50']]], ['They ask for', 'w', [[30, '$30'], [80, 'All $80']]]], start: { a: 50, w: 80 }, out: s => { const left = 80 - s.a, ok = s.w <= left; return { big: ok ? usd(s.w) + ' goes back' : 'Only ' + usd(left) + ' left', say: ok ? 'It goes to the same card that paid.' : 'We never give back more than was paid.', tone: ok ? 'good' : 'bad', view: bars(['Refunded before', s.a / .8, 'sand', usd(s.a)], ['This refund', (ok ? s.w : 0) / .8, 'royal', usd(ok ? s.w : 0)], ['Kept', (left - (ok ? s.w : 0)) / .8, 'sky', usd(left - (ok ? s.w : 0))]) }; } }),
    card('api', 'Talk to it', 'Money back, in one message', { calls: [{ name: 'Give this customer $30 back', send: [['Payment number', 'reference', 'SHOP-7710'], ['How much', 'amount', '30.00 USD'], ['Why', 'reason', 'returned item']], back: [['The answer', 'status', 'on its way'], ['Reaches the card', 'expected', 'in a few days'], ['Can still refund', 'remaining', '50.00 USD']] }] }),
    card('what', 'Cancel or refund?', 'They sound the same. They are not.', { rows: [['Before the sale is sent in', 'Cancel it. The money was only set aside, so it is simply let go.'], ['After the sale is sent in', 'Refund it. The money has moved, so it has to travel back.'], ['When the customer goes to the bank', 'That is a dispute, and the merchant gets to tell their side.']] })
  ] }
] };
window.SKY.systems.forEach(s => { s.arch = A[s.id]; }); window.SKY.sub = SUB; const R = window.SKY.route, at = x => R.includes(x) ? R.indexOf(x) : 99; window.SKY.functions.forEach(f => { f.sys = window.SKY.systems.filter(s => s.fn === f.id).map(s => s.id).sort((a, b) => at(a) - at(b)); });
})();
