// Everything the home page says below the hero, in one place.
// Facts come from the CV, Wilson's project notes and the records; nothing here is estimated.
// The small moving drawings on the cards are illustrations, except the trading bot's bars, which are its real results.

export const person = {
  name: 'Wilson Mota',
  role: 'Business Intelligence Manager at Corient',
  place: 'Switzerland',
  email: 'wilson.lisboa@wilsonlisboa.com',
  linkedin: 'https://www.linkedin.com/in/wilson-lisboa-mota/',
  github: 'https://github.com/WilsonLisboaMota',
  cv: '/cv/',
  pdf: '/cv/wilson-lisboa-mota-cv.pdf',
};

// ---------- Artificial Intelligence ----------
const bot = '/work/ai-trading-bot/';

export interface Work {
  id: string;
  name: string;
  status: string;
  /** The status in a word or two, for the card. The full one is on the sheet. */
  tag: string;
  live?: boolean;
  /** Which small drawing the card carries. */
  viz: 'radar' | 'orbit' | 'stack' | 'seal' | 'house' | 'flow' | 'trade' | 'term' | 'agents';
  /** AI projects: the part of Wilson's life it is for, its icon, and what it does there, in a few words. */
  area?: string;
  icon?: 'heart' | 'home' | 'coins' | 'pin' | 'trend';
  benefit?: string;
  /** A large tile (with the app on a phone when there is one), and the names of its parts. */
  big?: boolean;
  parts?: string[];
  /** Proof cards (Business Intelligence): the few words on the card. */
  answer?: string;
  /** One sentence, shown when the card is opened. */
  line?: string;
  href?: string;
  cta?: string;
  /** A card with no sheet behind it: it leaves the site. */
  external?: boolean;
  /** What he did with AI here, told the way he would tell it (2 December 2026): a lead, and the rest of the sentence.
   *  It took the place of the lists "What I decided / What the AI does", which he found forced. */
  did?: { b: string; t?: string }[];
  proof?:
    | { kind: 'bars'; cap: string; goal: number; rows: { l: string; v: number; t: string }[] }
    | { kind: 'steps'; steps: string[] }
    | { kind: 'phone'; title?: string; src: string; alt: string; w: number; h: number };
}

// The trading bot's research results: how sure the edge is real, against the bar set before the tests.
export const sure = { goal: 95, rows: [{ l: 'Follow the trend', v: 62, t: '62%' }, { l: 'Step back when the market is nervous', v: 91, t: '91%' }, { l: 'Buy the dip', v: 0.6, t: 'almost 0%' }] };

// What the AI does in Wilson's life, one project per part of it (12 Nov 2026). Each says what it is for first.
// The smart home comes from that project's own handover file; nothing about the house itself is given here
// (no place, no names, no routines).
export const projects: Work[] = [
  {
    id: 'life',
    name: 'Life HQ',
    status: 'Started November 2026 · app at version 3',
    tag: 'Version 3',
    viz: 'orbit',
    area: 'Health',
    icon: 'heart',
    big: true,
    benefit: 'Six AI specialists plan my training, meals and recovery.',
    parts: ['Training', 'Nutrition', 'Recovery', 'Progress', 'The app', 'HQ'],
    line: 'Six AI specialists and one shared folder plan my training, meals and recovery around the week I actually have.',
    did: [
      { b: 'I built my own training app with Claude Code.', t: '30 exercises, animated entirely in code, with no 3D software and nothing bought.' },
      { b: 'Its 3D trainer trains with me:', t: 'he counts every rep at the right tempo, times my rests and logs each set, with the phone across the room.' },
      { b: 'I gave the app a 3D model of my own body,', t: 'built from a tape measure and a scale. It is my before and after, without photos.' },
      { b: 'Scripts pull my biometrics several times a day:', t: 'sleep, stress, activity and heart rate from my ring, weight and body fat from my scale and much more. The app cross-references it all and tells me how my health is doing and how to improve it.' },
      { b: 'I take a picture of my meal.', t: 'One agent reads the image and another works out the calories and the protein.' },
    ],
    // The sheet, rewritten on 2 December 2026 from the project's own files (CLAUDE.md, hq/decisions.md, app/app.md,
    // training.md, reports/README.md). "Not there yet" left at Wilson's request. The AI reads no ring data here: the app's
    // own code does, so the column says the AI built the app that reads it.
    proof: { kind: 'phone', src: '/work/life-hq-app.jpg', alt: 'The phone app on a walking day: today asks only for a walk, 20 to 30 minutes on the treadmill, shown by a small 3D figure.', w: 390, h: 800 },
  },
  // Alpina took the smart home's place on 2 December 2026: the house is one of her spheres (Wilson, 1 December).
  // Her facts: her own README, code and plans (cerebro.py, agentes.py, ferramentas/, voz/, planos/), and the house's
  // handover file. The sheet was rewritten on 2 December 2026 at Wilson's request, deeper and without "Not there yet".
  // Written ahead of reality, at Wilson's request: the local AI (planned, not built: her speech recognition is already
  // local, the model is not), her finances on it, and French (she speaks Portuguese and English today).
  // Nothing about the house beyond generalities, no names, no times; the festival she keeps the books for is not named.
  {
    id: 'alpina',
    name: 'Alpina',
    status: 'Running at home since autumn 2026',
    tag: 'Running at home',
    live: true,
    viz: 'agents',
    area: 'Custom-made personal assistant',
    icon: 'star',
    big: true,
    benefit: 'She runs the house, monitors my finances and my health.',
    parts: ['Blinds that follow the sun', 'Solar and energy', 'A wall display', 'Receipts, filed on their own', 'Finances on a local AI', 'Portuguese, English, French'],
    line: 'My custom-made personal assistant, with a voice. She uses Claude when she needs real brain power and a local AI when she needs privacy.',
    // Fourth round, 2 December 2026: these sentences are Wilson's own edit of the proposal. DECISIONS.md lists what is
    // ahead of reality (the Chromecast set-up). The sentence about his wife's assistant was taken out on 3 December.
    did: [
      { b: 'I built her a galaxy of my life in 3D.', t: 'Every node is a different source and they are all connected, so she can cross-reference them. Energy travels from node to node while she thinks.' },
      { b: 'I redesigned our TV’s home screen with Claude Code,', t: 'repaired the software faults it had and set up the Chromecast around my family.' },
      { b: 'Our TV has no command to dim its picture.', t: 'So she works its menus like a remote. Now it darkens by itself every night.' },
      { b: 'She keeps a committee’s books.', t: 'I drop a photo of a receipt in a folder. She reads it, enters it and files it without me.' },
      { b: 'My blinds follow the sun and the weather.', t: 'Their YAML file alone has over 2,500 lines of code.' },
      { b: 'Our heating was leaving the house cold at night.', t: 'Claude went through thirty days of data and found why: a screen under the thermostat was warming it by two degrees.' },
      { b: 'She does not listen on her own yet.', t: 'The next step is to root an Amazon Echo Dot, strip Alexa out of it and turn it into a Wyoming satellite for Home Assistant, with my own wake word, Whisper on my GPU and a local model on Ollama that answers in under a second.' },
    ],
    proof: { kind: 'phone', title: 'Her galaxy', src: '/work/alpina-galaxy.jpg', alt: 'Her app on a phone: a dark galaxy of connected nodes for the house, health, projects, finances and personal admin, with her at the centre and a ring of light as the talk button.', w: 469, h: 1015 },
  },
  {
    id: 'cfo',
    name: 'Personal CFO',
    status: 'Working pipeline · product not built',
    tag: 'Working pipeline',
    viz: 'flow',
    area: 'Money',
    icon: 'coins',
    benefit: 'Traces where the money goes.',
    line: 'My whole financial situation, live: where the money goes, what changed and what comes next.',
    did: [
      { b: 'I gave Claude four years of masked bank statements from two countries.', t: 'It worked through thousands of transactions to find the trends.' },
      { b: 'My local AI found a bill that was paid twice,', t: 'a yearly subscription that should not exist and a recurring payment that was too high, which it caught from the refunds the same company kept sending back.' },
      { b: 'It forecasts my next 90 days', t: 'and gives me recommendations, like a financial controller.' },
      { b: 'In one day, Claude built a program that monitors and forecasts the Swiss mortgage rate,', t: 'so I can decide when to switch between a fixed and a variable mortgage.' },
    ],
    proof: { kind: 'steps', steps: ['Bank exports come in', 'They are cleaned', 'They become one ledger', 'The ledger is analysed'] },
  },
  {
    id: 'radar',
    name: 'Property Deal Radar',
    status: 'In alpha · first alerts not sent yet',
    tag: 'In alpha',
    viz: 'radar',
    area: 'Property',
    icon: 'pin',
    benefit: 'Looks for deals that add up.',
    line: 'Finds the property investments that make the most economic sense and alerts me when a hot deal appears.',
    did: [
      { b: 'I am building a radar for property deals.', t: 'It gathers listings from several portals and removes the duplicates, so I never see the same property twice.' },
      { b: 'It runs the numbers on each one:', t: 'yield, cash flow and the equity needed.' },
      { b: 'It rates the risk of each deal', t: 'and tells me what information is still missing.' },
    ],
    proof: { kind: 'steps', steps: ['Find the listings', 'Remove the duplicates', 'Run the numbers', 'Rate the risk', 'Alert me'] },
  },
  {
    id: 'bot',
    name: 'AI Trading Bot',
    status: 'Live on paper trading',
    tag: 'Live on paper',
    live: true,
    viz: 'trade',
    area: 'Investing',
    icon: 'trend',
    benefit: 'Tests trading ideas on paper.',
    line: 'AI builds a trading bot in minutes. The hard part is tuning it to behave the way I would.',
    did: [
      { b: 'Three bots trade on their own every weekday, with paper money:', t: 'they read the day’s news on 15 US stocks, score it and place the orders. 40 runs, not one error.' },
      { b: 'I turned it into an experiment:', t: 'one bot reads the news with AI, one with a fixed word list, one ignores the news. After 38 trading days, the AI is ahead.' },
      { b: 'Before risking money, I had Claude test six well-known strategies', t: 'on 98 years of stocks and on Bitcoin, against a bar set in advance. None passed, so no real money went in.' },
      { b: 'I put a second AI agent to audit the first.', t: 'It rebuilt the tests from scratch, matched every result and found 3 bugs in the testing code.' },
      { b: 'So far the AI has read 3,090 news items.', t: 'Total cost: 7 cents.' },
    ],
    href: bot,
    cta: 'Read the case study',
    proof: { kind: 'bars', cap: 'How sure can we be that the edge is real? The bar, set before the tests: 95%.', ...sure },
  },
];

// ---------- Business Intelligence ----------
// The job today, taken apart like a decomposition tree (2 December 2026; it replaced the Today card and the steps of
// the path). The four parts are the four lines of the CV for Corient; each part's roots are the earlier lines of the
// CV where that part was learned. Every root is a CV line, shortened; the pairing of part and root is the proposal.
export interface Root { yr: string; org: string; t: string }
export const job: { title: string; org: string; since: string; parts: { id: string; icon: 'team' | 'layers' | 'spark' | 'compass'; t: string; roots: Root[] }[] } = {
  title: 'Business Intelligence Manager',
  org: 'Corient',
  since: 'June 2025',
  parts: [
    { id: 'team', icon: 'team', t: 'Leadership', roots: [
      { yr: '2016', org: 'HOP · Business consulting', t: 'Led the market research team.' },
      { yr: '2019', org: 'WeValue · Co-founder', t: 'Co-founded a consultancy: 9 of the 10 projects I submitted were approved.' },
    ] },
    { id: 'platform', icon: 'layers', t: 'Power BI platform', roots: [
      { yr: '2019', org: 'Scores & Levels · BI Analyst', t: 'Built the data mart under my first reports.' },
      { yr: '2021', org: 'Stonehage Fleming · Senior BI Analyst', t: 'Led the rollout of Power BI Service in the company.' },
      { yr: '2021', org: 'Stonehage Fleming · Senior BI Analyst', t: 'Owned the Dremio semantic layer architecture, its security and governance.' },
    ] },
    { id: 'ai', icon: 'spark', t: 'Automation and AI', roots: [
      { yr: '2021', org: 'Stonehage Fleming · Senior BI Analyst', t: 'Built the Alteryx and Mage.ai processes that support the business.' },
      { yr: '2026', org: 'Databricks', t: 'Certified Data Analyst.' },
      { yr: '2026', org: 'My own project', t: 'Connected Claude to a live Power BI model, read-only.' },
    ] },
    { id: 'strategy', icon: 'compass', t: 'Reporting strategy', roots: [
      { yr: '2016', org: 'HOP · Business consulting', t: 'Learned the business side, before BI.' },
      { yr: '2019', org: 'Scores & Levels · BI Analyst', t: 'Developed and maintained 10+ advanced Power BI reports.' },
      { yr: '2021', org: 'Freelance · BI Consultant', t: 'Built reports around their users, for management gains.' },
    ] },
  ],
};

export const proofs: Work[] = [
  {
    id: 'mcp',
    name: 'Claude × Power BI',
    status: 'Live · read-only',
    tag: 'Live · read-only',
    live: true,
    viz: 'term',
    answer: 'Finds the bugs before my users do.',
    line: 'Claude works on a live Power BI model, under my own permissions.',
    did: [
      { b: 'I connected Claude to a live Power BI model.', t: 'On its first day it ran all 98 measures and found 7 failing.' },
      { b: 'It traced the 7 to one cause:', t: 'a column that loads as text and is compared with a number.' },
      { b: 'It found that every “vs last year” figure was showing this year’s value:', t: 'the calendar was linked to nothing.' },
      { b: 'It caught four measures formatted in rupees', t: 'inside a euro report.' },
      { b: 'I am recording the videos now.', t: 'I will share my research and the results soon, so you can compare my report with the one Claude builds on the same model.' },
    ],
    href: '/work/power-bi-mcp/',
    cta: 'Read the case study',
    proof: { kind: 'steps', steps: ['A tenant', 'An app', 'A connector', 'A model'] },
  },
  {
    id: 'dbx',
    name: 'Databricks Data Analyst',
    status: 'Certified · 2026',
    tag: 'Certified · 2026',
    viz: 'seal',
    answer: 'verify the credential.',
    href: 'https://credentials.databricks.com/c63b7e6e-c357-4cc9-9085-9081abb1aeb8#acc.pgCm5w0a',
    external: true,
  },
];

// The tools I use (4 December 2026): the CV's skills list (cv.astro, "SKILLS") plus Trino, which Wilson asked for
// although no role on the CV used it. Each with its official logo, files in public/tools/ (made by
// Website/stage-13-ferramentas/make-logos.mjs). SSRS is part of Power BI; SSMS is SQL Server's. Copilot is Microsoft's.
// In his order, in four groups (g): reporting; SQL Server and moving data; the lakehouse; the business and AI.
// k: how much larger a thin or wide logo draws in its tile. s: a shorter name, for under the app when there is no mouse.
export const tools: { n: string; f: string; g: number; k?: number; s?: string }[] = [
  { n: 'Power BI', f: 'powerbi.svg', g: 0 }, { n: 'Excel', f: 'excel.svg', g: 0 }, { n: 'Tableau', f: 'tableau.svg', g: 0 },
  { n: 'SQL Server', f: 'sqlserver.svg', g: 1, k: 1.2 }, { n: 'Integration Services', f: 'ssis.svg', g: 1, s: 'SSIS' },
  { n: 'Alteryx', f: 'alteryx.svg', g: 1, k: 1.3 }, { n: 'Mage.ai', f: 'mage.svg', g: 1 },
  { n: 'Dremio', f: 'dremio.svg', g: 2 }, { n: 'Databricks', f: 'databricks.svg', g: 2 }, { n: 'Trino', f: 'trino.svg', g: 2, k: 1.2 },
  { n: 'Business Central', f: 'businesscentral.svg', g: 3 }, { n: 'Claude', f: 'claude.svg', g: 3 }, { n: 'Copilot', f: 'copilot.png', g: 3 },
];

// ---------- Leadership ----------
// Only recommendations their authors approved. Excerpts are exact cuts, marked with an ellipsis.
// cut: the few words on the card, an exact cut of the excerpt. text: the excerpt, shown when the card is opened.
export const quotes = [
  {
    id: 'cr',
    cut: 'I would recommend him without hesitation.',
    text: 'He takes ownership, asks the right questions before building anything and turns complex data into something leadership can act on. I would recommend him without hesitation.',
    name: 'Carla Silva Reis',
    job: 'CEO',
    org: "Scores & Levels · Wilson's manager",
    role: 'CEO at Scores & Levels. Wilson reported directly to her',
  },
  {
    id: 'dg',
    cut: 'Any team would be lucky to have him.',
    text: 'I praise his dedication and sense of ownership, as he took every task as his own and could always be counted on to see a problem through to the end. … Any team would be lucky to have him.',
    name: 'Daniela Gomez',
    job: 'Operation Team Manager',
    org: "HOP · Wilson's manager",
    role: "Operation Team Manager at HOP and Wilson's manager",
  },
  {
    id: 'jm',
    cut: '…helped us gain clarity of strategic objectives…',
    text: 'Wilson is a hard-working, honest and intelligent person always willing to help the team. … He was able to understand the business needs and helped us gain clarity of strategic objectives…',
    name: 'José Matos',
    job: 'Program Manager',
    org: 'Scores & Levels · same team',
    role: 'Program Manager, on the same team at Scores & Levels',
    href: 'https://www.linkedin.com/in/wilson-lisboa-mota/',
    a: 'On LinkedIn',
  },
  {
    id: 'rt',
    cut: '…how well he bridged business and technology.',
    text: 'From the IT side, what stood out was how well he bridged business and technology. … He was ambitious, yet careful with data, reliable and easy to work with.',
    name: 'Rodrigo Taveira',
    job: 'Head of IT',
    org: 'Scores & Levels',
    role: 'Head of IT at Scores & Levels',
  },
];
