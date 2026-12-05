/**
 * Public copy for the site.
 * Source of truth: the old site (index.html, index2.html) plus the
 * public-safe bio approved for this rebuild. Do not add employers,
 * dates, credentials, or metrics without confirming them.
 * Open items: ../../TODO.md
 */

export const person = {
  name: 'Jason Holland',
  role: 'Senior Integration / Yield Engineer',
  employer: 'Intel Corporation',
  email: 'jason.m.holland@gmail.com',
  pageTitle: 'Jason Holland · Senior Integration / Yield Engineer',
  description:
    'Senior integration and yield engineer at Intel. Advanced packaging, fab-data automation in Python, and GDS layout scripting.',
};

export const profiles = {
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jasonholland503/',
    display: 'linkedin.com/in/jasonholland503',
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/jmh55',
    display: 'github.com/jmh55',
  },
  x: {
    label: 'X',
    href: 'https://x.com/jmhintc',
    display: 'x.com/jmhintc',
  },
} as const;

export const hero = {
  kicker: 'Semiconductor advanced packaging',
  lede: 'I work on advanced packaging at Intel: wafer bumping, die-to-package bumping, and bringing that process technology to market.',
  support:
    'Day to day that means fab-data analysis. Python automation, SQL pulls, and dashboards, plus GDS layout scripting with gdsfactory and KLayout. I use agentic coding and AI-assisted workflows in the work, and I am starting to write about the parts of it I can share.',
};

export const about = {
  heading: 'About',
  paragraphs: [
    'I am a semiconductor professional. I like building things that make a difference, and I like a complex problem that ends in a clean solution. The job is getting a new technology to market.',
    'Project management, supply chain, and coaching engineering teams sit next to the technical work. This site is mine. It is not an Intel publication, and it does not describe internal programs, data, or process detail.',
  ],
  facts: [
    { term: 'Employer', detail: 'Intel Corporation' },
    { term: 'Role', detail: 'Senior Integration / Yield Engineer' },
    { term: 'Focus', detail: 'Advanced packaging process integration' },
    { term: 'Public code', detail: 'github.com/jmh55' },
  ],
};

export const skillGroups = [
  {
    title: 'Process integration',
    items: [
      'Wafer bumping',
      'Die-to-package bumping',
      'Advanced packaging projects',
      'Bringing new technology to market',
    ],
  },
  {
    title: 'Data and automation',
    items: ['Fab data analysis', 'Python automation', 'SQL data pulls', 'Dashboards'],
  },
  {
    title: 'Layout',
    items: ['GDS', 'gdsfactory', 'KLayout'],
  },
  {
    title: 'AI-assisted engineering',
    items: ['Agentic coding', 'AI-assisted workflows'],
  },
  {
    title: 'Project work',
    items: ['Project management', 'Supply chain', 'Coaching engineering teams'],
  },
];

export type Project = {
  name: string;
  status: 'Public repo' | 'Planned';
  summary: string;
  stack: string;
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'Text to GDS',
    status: 'Planned',
    summary:
      'A planned public project: turn a text description into GDS layout with AI, using gdsfactory and KLayout.',
    stack: 'AI, gdsfactory, KLayout',
  },
  {
    name: 'Vibe-Web',
    status: 'Public repo',
    summary:
      'Vibe-coded single-page apps. The repo has three so far: CoinHunter, a quarter-error search; a world clock; and a CSV-to-ICS calendar generator.',
    stack: 'HTML',
    href: 'https://github.com/jmh55/Vibe-Web',
  },
  {
    name: 'LicensePlateSim',
    status: 'Public repo',
    summary:
      'A small Flask app that draws custom text on a simulated Oregon license plate and exports a PNG.',
    stack: 'Python, Flask, Pillow',
    href: 'https://github.com/jmh55/LicensePlateSim',
  },
  {
    name: 'PowerShell',
    status: 'Public repo',
    summary:
      'btop.ps1, a Windows console dashboard for CPU, memory, disk, network, and the processes using the most CPU.',
    stack: 'PowerShell',
    href: 'https://github.com/jmh55/PowerShell',
  },
  {
    name: 'ThinkScript',
    status: 'Public repo',
    summary:
      'Personal Thinkorswim studies: ATR buy zones, half-ATR support and resistance, a market-structure high/low cloud, and a supertrend variant.',
    stack: 'ThinkScript',
    href: 'https://github.com/jmh55/ThinkScript',
  },
];

export const experience = {
  heading: 'Experience',
  org: 'Intel Corporation',
  role: 'Senior Integration / Yield Engineer',
  when: 'Current role',
  summary:
    'Process integration for advanced packaging, including wafer and die-to-package bumping. The technical work is fab-data analysis and the layouts behind it: Python, SQL, dashboards, gdsfactory, and KLayout. The role also includes project management, supply chain, and coaching engineering teams.',
};

export const writing = {
  heading: 'Writing',
  paragraphs: [
    'I am starting a public writing habit next to LinkedIn. The subjects are the ones I can talk about outside work: Python and SQL automation, GDS scripting, and AI-assisted engineering.',
    'The blog is set up. The first post is still a draft, so the layout is visible and nothing is published yet.',
  ],
};

export const contact = {
  heading: 'Contact',
  lede: 'Email or LinkedIn. I read both.',
};
