/* ==========================================================================
   Gear Envy — prototype mock data
   --------------------------------------------------------------------------
   EVERYTHING in this file is fictional demo data for the clickable
   prototype. It exists so the design can be clicked through end-to-end.
   Working defaults from the Decisions Log are applied where relevant:
   15% host service fee (D-011), $200–$500 deposit holds (D-017),
   12% protection fee with $2K cap (Brief §5).
   ========================================================================== */

window.GE = window.GE || {};

GE.config = {
  serviceFeeRate: 0.15,      // D-011 working default — host side
  renterFeeRate: 0,          // D-011 — renter pays listed price only
  protectionRate: 0.12,      // Brief §5 — gear protection
  protectionCap: 2000,
  currency: 'AUD',
  city: 'Sydney'
};

GE.hosts = [
  { id: 'h1', name: 'Dan K.', suburb: 'Mosman', tier: 'premium', rating: 4.9, reviews: 47, responseRate: 98, responseTime: 'within an hour', listings: 4, since: 'Feb 2026', initials: 'DK', bio: 'Shooting weddings and brand work around the lower north shore for six years. My kit is your kit.' },
  { id: 'h2', name: 'Priya S.', suburb: 'Manly', tier: 'trusted', rating: 4.8, reviews: 23, responseRate: 96, responseTime: 'within 2 hours', listings: 3, since: 'Mar 2026', initials: 'PS', bio: 'Freelance videographer. Drone gear mostly — serviced after every third flight.' },
  { id: 'h3', name: 'Tom W.', suburb: 'Neutral Bay', tier: 'trusted', rating: 4.7, reviews: 18, responseRate: 92, responseTime: 'same day', listings: 2, since: 'Apr 2026', initials: 'TW', bio: 'Weekend landscape shooter. The primes deserve more outings than I give them.' },
  { id: 'h4', name: 'Alex M.', suburb: 'Freshwater', tier: 'verified', rating: 5.0, reviews: 6, responseRate: 100, responseTime: 'within an hour', listings: 2, since: 'Jun 2026', initials: 'AM', bio: 'New to lending. Surf and lifestyle content creator — all kit bought 2025.' },
  { id: 'h5', name: 'Grace L.', suburb: 'Crows Nest', tier: 'premium', rating: 4.9, reviews: 61, responseRate: 99, responseTime: 'within an hour', listings: 3, since: 'Jan 2026', initials: 'GL', bio: 'Ex-camerawoman, full-time gear nerd. Every listing packed with fresh batteries and cards.' },
  { id: 'h6', name: 'Josh B.', suburb: 'Dee Why', tier: 'verified', rating: 4.6, reviews: 9, responseRate: 90, responseTime: 'same day', listings: 1, since: 'May 2026', initials: 'JB', bio: 'FPV hobbyist. Happy to walk first-timers through the kit at pickup.' }
];

GE.listings = [
  {
    id: 'l1', host: 'h1', title: 'Sony A7 IV + 24–70mm f/2.8 GM II', category: 'cameras', sub: 'Mirrorless bodies',
    rate: 89, deposit: 400, rating: 4.9, reviews: 31, suburb: 'Mosman', distance: 4.2,
    img: 'assets/tile-mirrorless.jpg',
    desc: 'Full-frame hybrid workhorse with the GM II standard zoom. Ships with 2 batteries, 128GB card, charger and strap. Sensor cleaned after every booking.',
    specs: ['33MP full-frame', '4K60 10-bit', 'IBIS + active stabilisation', '2× batteries included'],
    bookedDates: ['2026-08-01', '2026-08-02', '2026-08-14', '2026-08-15', '2026-08-16'], available: true
  },
  {
    id: 'l2', host: 'h2', title: 'DJI Mavic 3 Pro — Fly More Combo', category: 'drones', sub: 'Consumer drones',
    rate: 95, deposit: 500, rating: 4.8, reviews: 22, suburb: 'Manly', distance: 9.8,
    img: 'assets/tile-drone.jpg',
    desc: 'Triple-camera flagship drone with three batteries, ND set and carry bag. CASA rules briefing included at handover for first-time renters.',
    specs: ['Hasselblad 4/3 main + dual tele', '43 min flight time', '3× batteries + ND filters', 'O4 transmission'],
    bookedDates: ['2026-08-08', '2026-08-09'], available: true
  },
  {
    id: 'l3', host: 'h5', title: 'Sony FX3 cinema line body', category: 'cameras', sub: 'Cinema bodies',
    rate: 110, deposit: 500, rating: 4.9, reviews: 19, suburb: 'Crows Nest', distance: 3.1,
    img: 'assets/tile-gimbal.jpg',
    desc: 'Compact cinema body with top handle and XLR audio. Cages out beautifully with the RS 3 — see my other listings for a bundle rate.',
    specs: ['Full-frame 4K120', 'S-Cinetone', 'XLR handle included', 'Dual CFexpress / SD'],
    bookedDates: ['2026-08-01', '2026-08-07', '2026-08-08'], available: true
  },
  {
    id: 'l4', host: 'h3', title: 'Canon RF 35mm f/1.4 L prime', category: 'cameras', sub: 'Lenses',
    rate: 35, deposit: 200, rating: 4.7, reviews: 12, suburb: 'Neutral Bay', distance: 3.6,
    img: 'assets/tile-lenses.jpg',
    desc: 'The one lens that lives on my camera — fast, sharp, characterful. Available with or without my R5 body (see other listing).',
    specs: ['f/1.4 L series', 'Nano USM', 'Hood + caps + pouch'],
    bookedDates: [], available: true
  },
  {
    id: 'l5', host: 'h2', title: 'DJI Mini 4 Pro travel kit', category: 'drones', sub: 'Consumer drones',
    rate: 55, deposit: 300, rating: 4.8, reviews: 15, suburb: 'Manly', distance: 9.8,
    img: 'assets/tile-drone.jpg',
    desc: 'Sub-249g travel drone — no registration hassles for recreational flight. Two batteries, ND filters and a hard case.',
    specs: ['Under 249g', '4K60 HDR', '2× batteries', 'Hard case included'],
    bookedDates: ['2026-08-15'], available: true
  },
  {
    id: 'l6', host: 'h6', title: 'DJI Avata 2 FPV kit + goggles', category: 'drones', sub: 'Professional & FPV',
    rate: 75, deposit: 400, rating: 4.6, reviews: 8, suburb: 'Dee Why', distance: 12.4,
    img: 'assets/hero-drone-car-golden-hour.jpg',
    desc: 'Full FPV setup — Avata 2, Goggles 3, motion controller. First-timers welcome: I run a 20-minute orientation at pickup.',
    specs: ['Goggles 3 included', 'Motion + standard controllers', '3× batteries', 'Prop guards fitted'],
    bookedDates: ['2026-08-02', '2026-08-09', '2026-08-16'], available: true
  },
  {
    id: 'l7', host: 'h5', title: 'DJI RS 3 Pro gimbal + focus motor', category: 'support', sub: 'Gimbals & stabilisation',
    rate: 40, deposit: 200, rating: 4.9, reviews: 27, suburb: 'Crows Nest', distance: 3.1,
    img: 'assets/tile-gimbal.jpg',
    desc: 'Pro stabiliser with focus motor and briefcase handle. Balances the FX3 and A7 IV perfectly — bundle discount if you take both.',
    specs: ['4.5kg payload', 'LiDAR focus motor', 'Briefcase handle', 'Quick-release plates'],
    bookedDates: ['2026-08-07', '2026-08-08'], available: true
  },
  {
    id: 'l8', host: 'h1', title: 'Sony 85mm f/1.4 GM portrait prime', category: 'cameras', sub: 'Lenses',
    rate: 38, deposit: 200, rating: 5.0, reviews: 17, suburb: 'Mosman', distance: 4.2,
    img: 'assets/tile-lenses.jpg',
    desc: 'Wedding-season favourite. Creamy, clinical, gorgeous. Rear cap, hood and protective filter always on.',
    specs: ['f/1.4 G Master', 'XA element', 'Protective filter fitted'],
    bookedDates: ['2026-08-01'], available: true
  },
  {
    id: 'l9', host: 'h4', title: 'GoPro Hero 12 + surf mount kit', category: 'cameras', sub: 'Action cameras',
    rate: 25, deposit: 200, rating: 5.0, reviews: 6, suburb: 'Freshwater', distance: 13.9,
    img: 'assets/tile-mirrorless.jpg',
    desc: 'Waterproof action kit — board mount, floaty, chest harness and two batteries. Born for Freshie shorebreak.',
    specs: ['5.3K60', 'HyperSmooth 6', 'Surf + chest mounts', '2× batteries'],
    bookedDates: [], available: true
  },
  {
    id: 'l10', host: 'h3', title: 'Canon EOS R5 body', category: 'cameras', sub: 'Mirrorless bodies',
    rate: 79, deposit: 400, rating: 4.7, reviews: 11, suburb: 'Neutral Bay', distance: 3.6,
    img: 'assets/tile-mirrorless.jpg',
    desc: '45MP stills monster, 8K if you insist. Pairs with my RF 35mm for a walkaround kit that covers most briefs.',
    specs: ['45MP full-frame', '8K RAW', 'IBIS 8 stops', '2× LP-E6NH'],
    bookedDates: ['2026-08-14', '2026-08-15'], available: true
  },
  {
    id: 'l11', host: 'h4', title: 'Aputure 300d II + softbox lighting kit', category: 'support', sub: 'Lighting',
    rate: 48, deposit: 300, rating: 4.9, reviews: 5, suburb: 'Freshwater', distance: 13.9,
    img: 'assets/lenders-hero-doorstep.jpg',
    desc: 'Daylight COB with light dome, stand and V-mount battery option. Interview-ready out of the bag.',
    specs: ['350W daylight COB', 'Light Dome II', 'C-stand included', 'V-mount option'],
    bookedDates: [], available: true
  },
  {
    id: 'l12', host: 'h5', title: 'Laowa 24mm probe lens (EF/FE)', category: 'cameras', sub: 'Lenses',
    rate: 60, deposit: 300, rating: 4.9, reviews: 9, suburb: 'Crows Nest', distance: 3.1,
    img: 'assets/tile-lenses.jpg',
    desc: 'The weird one. Product, food and macro work that stops the scroll. Waterproof front barrel, LED ring at the tip.',
    specs: ['2:1 macro probe', 'Waterproof barrel', 'LED tip light', 'EF + FE mounts'],
    bookedDates: ['2026-08-08'], available: true
  }
];

GE.categories = [
  { id: 'cameras', label: 'Cameras', subs: ['Mirrorless bodies', 'Cinema bodies', 'Lenses', 'Action cameras'] },
  { id: 'drones', label: 'Drones', subs: ['Consumer drones', 'Professional & FPV'] },
  { id: 'support', label: 'Support & accessories', subs: ['Gimbals & stabilisation', 'Lighting', 'Audio'], note: 'D-021 — native category in the custom build' }
];

GE.tiers = {
  verified: { label: 'Verified', desc: 'ID + payment verified' },
  trusted: { label: 'Trusted', desc: '3+ rentals · 4.5★+' },
  premium: { label: 'Premium', desc: '10+ rentals · 4.8★+' },
  elite: { label: 'Elite', desc: '25+ rentals · 5.0★' }
};

/* Bookings across every lifecycle state (renter = the demo user, Sam R.) */
GE.bookings = [
  { id: 'b1', listing: 'l2', host: 'h2', role: 'renter', status: 'checked-out', start: '2026-07-25', end: '2026-07-27', days: 2, rate: 95, deposit: 500, total: 212.8, pickup: 'Manly — address shared after approval' },
  { id: 'b2', listing: 'l1', host: 'h1', role: 'renter', status: 'approved', start: '2026-08-01', end: '2026-08-03', days: 2, rate: 89, deposit: 400, total: 199.36, pickup: 'Mosman — address shared after approval' },
  { id: 'b3', listing: 'l7', host: 'h5', role: 'renter', status: 'requested', start: '2026-08-07', end: '2026-08-09', days: 2, rate: 40, deposit: 200, total: 89.6, pickup: 'Crows Nest — address shared after approval' },
  { id: 'b4', listing: 'l9', host: 'h4', role: 'renter', status: 'completed', start: '2026-07-11', end: '2026-07-13', days: 2, rate: 25, deposit: 200, total: 56, pickup: 'Freshwater', reviewPending: true },
  { id: 'b5', listing: 'l12', host: 'h5', role: 'renter', status: 'completed', start: '2026-06-27', end: '2026-06-28', days: 1, rate: 60, deposit: 300, total: 67.2, pickup: 'Crows Nest', reviewed: true },

  /* Lender-side view (the demo lender, Dan K. / h1) */
  { id: 'b6', listing: 'l1', host: 'h1', role: 'lender', status: 'requested', renter: { name: 'Sam R.', tier: 'trusted', rating: 4.8, rentals: 7 }, start: '2026-08-01', end: '2026-08-03', days: 2, rate: 89, deposit: 400, total: 199.36, payout: 151.46, requestedAgo: '2 hours ago' },
  { id: 'b7', listing: 'l8', host: 'h1', role: 'lender', status: 'requested', renter: { name: 'Jess T.', tier: 'verified', rating: 5.0, rentals: 2 }, start: '2026-08-01', end: '2026-08-02', days: 1, rate: 38, deposit: 200, total: 42.56, payout: 32.3, requestedAgo: '5 hours ago' },
  { id: 'b8', listing: 'l1', host: 'h1', role: 'lender', status: 'checked-out', renter: { name: 'Marcus L.', tier: 'premium', rating: 4.9, rentals: 14 }, start: '2026-07-24', end: '2026-07-28', days: 4, rate: 89, deposit: 400, total: 398.72, payout: 302.92 },
  { id: 'b9', listing: 'l1', host: 'h1', role: 'lender', status: 'completed', renter: { name: 'Anna P.', tier: 'trusted', rating: 4.7, rentals: 5 }, start: '2026-07-18', end: '2026-07-20', days: 2, rate: 89, deposit: 400, total: 199.36, payout: 151.46, reviewed: true }
];

GE.messages = [
  { id: 't1', with: 'h2', listing: 'l2', unread: 1, thread: [
    { from: 'me', text: 'Hi Priya — booking the Mavic for the weekend. Have flown the Air 2S a fair bit, first time on the 3 Pro. Anything I should know?', time: 'Fri 18:42' },
    { from: 'them', text: 'Hey Sam! Main thing is the tele cameras — 70mm and 166mm are brilliant but watch your subject tracking in sport mode. I\'ll run you through it at pickup.', time: 'Fri 19:03' },
    { from: 'them', text: 'Also — bring your CASA licence details if you have them. Not required for recreational but good practice.', time: 'Fri 19:04' },
    { from: 'me', text: 'Perfect, see you at 9am Saturday. My number\'s in the booking if plans change.', time: 'Fri 19:11', flagged: true }
  ]},
  { id: 't2', with: 'h5', listing: 'l7', thread: [
    { from: 'me', text: 'Hi Grace — is the RS 3 free the weekend of the 7th? Shooting a café fit-out in Surry Hills.', time: 'Thu 11:20' },
    { from: 'them', text: 'It is! Request\'s in — I\'ll approve once I\'ve checked my own calendar. Balancing it takes 5 min with the FX3 if you want the bundle.', time: 'Thu 12:15' }
  ]}
];

GE.payouts = [
  { id: 'p1', booking: 'b9', date: '2026-07-21', gross: 178, fee: 26.7, net: 151.3, status: 'paid', method: '•••• 4821' },
  { id: 'p2', booking: 'b8', date: '2026-07-29', gross: 356, fee: 53.4, net: 302.6, status: 'pending', method: '•••• 4821' },
  { id: 'p3', booking: 'b5x', date: '2026-07-07', gross: 66, fee: 9.9, net: 56.1, status: 'paid', method: '•••• 4821' },
  { id: 'p4', booking: 'b4x', date: '2026-06-23', gross: 152, fee: 22.8, net: 129.2, status: 'paid', method: '•••• 4821' }
];

GE.reviews = {
  l1: [
    { name: 'Anna P.', rating: 5, date: 'Jul 2026', text: 'Immaculate kit, handover took five minutes, Dan talked me through his picture profiles. Booking again for August.' },
    { name: 'Reece H.', rating: 5, date: 'Jun 2026', text: 'Exactly as listed — batteries fresh, card formatted, sensor spotless. This is how rental should feel.' },
    { name: 'Sam R.', rating: 4, date: 'May 2026', text: 'Great body and lens. Pickup ran 15 min late but Dan more than made up for it with local shoot tips.' }
  ],
  l2: [
    { name: 'Mel C.', rating: 5, date: 'Jul 2026', text: 'Priya\'s CASA briefing alone was worth the rate. Three batteries meant zero range anxiety over the headland.' },
    { name: 'Tom W.', rating: 5, date: 'Jun 2026', text: 'Flawless condition, clear rules, quick responses. Rented twice, will rent again.' }
  ]
};

GE.demoRenter = { name: 'Sam R.', tier: 'trusted', rating: 4.8, rentals: 7, suburb: 'Crows Nest', initials: 'SR', idVerified: true, since: 'Mar 2026' };
GE.demoLender = GE.hosts[0]; // Dan K.
