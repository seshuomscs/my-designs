// Everything shown inside the rooms. Add, remove or rename lines here. Nothing else needs to change.
window.PSStudioData = {
  products: [
    { id: 'wallet-payments', icon: 'wallet', name: 'Wallet Payments', line: 'Let customers pay with the wallet on their phone or watch.', more: 'The customer confirms with a look or a touch, and no card number is typed. It works in apps and on websites through one API.' },
    { id: 'card-payments', icon: 'card', name: 'Card Payments', line: 'Accept credit and debit cards from the major networks.', more: 'One request approves the payment. A second one collects the money when you are ready, all at once or in parts.' },
    { id: 'consumer-profile', icon: 'person', name: 'Consumer Profile', line: 'Remember a customer, so the next payment takes seconds.', more: 'Store payment details safely under one profile. Your own systems never need to hold a card number.' },
    { id: 'network-tokens', icon: 'token', name: 'Network Tokens', line: 'Replace the card number with a safer one made for each merchant.', more: 'Tokens keep working when a card is replaced or expires, so fewer good payments are turned down.' },
    { id: 'refunds', icon: 'refund', name: 'Refunds', line: 'Send money back, in full or in part.', more: 'Refund any captured payment. Send several partial refunds until the full amount is returned.' },
    { id: 'reference-refunds', icon: 'link', name: 'Reference Refunds', line: 'Refund with only the reference of the original payment.', more: 'No card details are needed. The reference finds the original payment and returns the money the same way it came.' },
    { id: 'recurring-payments', icon: 'repeat', name: 'Recurring Payments', line: 'Charge on a schedule the customer agreed to.', more: 'Made for subscriptions, memberships and bills. The customer agrees once and each payment follows that agreement.' },
    { id: 'fraud-protection', icon: 'shield', name: 'Fraud Protection', line: 'Spot risky payments before they go through.', more: 'Each payment is checked in the moment. You choose what happens to the risky ones: allow, review or stop.' }
  ],
  systems: [
    { id: 'authorization-api', name: 'Authorization API', line: 'Receives a payment request and returns the answer.', more: 'The front door for every new payment. It checks the request, passes it through the platform and replies in one call.' },
    { id: 'capture-api', name: 'Capture API', line: 'Collects the money for an approved payment.', more: 'Takes the full amount or part of it, once the order ships or the service is delivered.' },
    { id: 'refund-api', name: 'Refund API', line: 'Returns money for a captured payment.', more: 'Finds the original payment, checks what is left to refund and starts the return.' },
    { id: 'merchant-profile', name: 'Merchant Profile', line: 'Knows each merchant and what they are allowed to do.', more: 'Holds the settings other systems ask for: accepted cards, currencies and features that are switched on.' },
    { id: 'message-encryption', name: 'Message Encryption', line: 'Locks and unlocks sensitive messages.', more: 'Opens protected requests on the way in and protects replies on the way out.' },
    { id: 'bin-management', name: 'BIN Management', line: 'Tells what kind of card this is from its first digits.', more: 'Returns the network, card type and country, and keeps that information up to date.' },
    { id: 'token-vault', name: 'Token Vault', line: 'Keeps card details safe and hands out tokens instead.', more: 'Other systems use the token. Only the vault can turn it back into a card number.' },
    { id: 'risk-and-fraud', name: 'Risk and Fraud', line: 'Scores how risky a payment looks.', more: 'Looks at the payment and its history, then returns a score and the reasons behind it.' },
    { id: 'decision-engine', name: 'Decision Engine', line: 'Chooses the best way to handle each payment.', more: 'Applies the rules and tries out new ones safely on a small share of payments first.' },
    { id: 'network-gateway', name: 'Network Gateway', line: 'Talks to the card networks.', more: 'Turns one platform message into the format each network expects, and turns the answer back.' },
    { id: 'event-stream', name: 'Event Stream', line: 'Carries news of what just happened to every system that needs it.', more: 'Each step of a payment is published once. Any system can listen without slowing the payment down.' },
    { id: 'notification-platform', name: 'Notification Platform', line: 'Tells merchants when something changes.', more: 'Sends the message, tries again if it is not received and keeps a record of both.' },
    { id: 'clearing', name: 'Clearing', line: 'Sends collected payments to the networks for settlement.', more: 'Gathers the day’s payments, prepares the files and matches what comes back.' },
    { id: 'network-fees', name: 'Network Fees', line: 'Works out what the networks charge for each payment.', more: 'Applies the right fee programs and explains how the total was reached.' },
    { id: 'platform-data', name: 'Platform Data', line: 'Keeps the history other systems and people rely on.', more: 'One trusted record of payments, ready for reports, searches and questions.' }
  ]
};
