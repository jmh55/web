/**
 * Public copy for the site.
 * Facts come from the old site and from Jason's review of the rebuild.
 * Do not add employers, dates, credentials, or metrics without confirmation.
 * Open items: ../../TODO.md and ../../COPY-REVIEW.md
 */

export const person = {
  name: 'Jason Holland',
  roleTitle: 'Senior Integration Engineer',
  roleFocus: 'Foundry Enablement for Advanced Packaging',
  /** Single line for titles, meta tags, and structured data. The en dash is styling. */
  role: 'Senior Integration Engineer – Foundry Enablement for Advanced Packaging',
  employer: 'Intel Corporation',
  email: 'jason.m.holland@gmail.com',
  pageTitle:
    'Jason Holland · Senior Integration Engineer – Foundry Enablement for Advanced Packaging',
  description:
    'Senior Integration Engineer at Intel. Foundry enablement for advanced packaging, fab data in Python, and GDS layout scripting.',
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
  lede: 'I work on foundry enablement for advanced packaging at Intel. That includes wafer bumping and die-to-package bumping.',
  support:
    'Day to day I work on fab data and layout: Python automation, SQL pulls, dashboards, and GDS scripting in gdsfactory and KLayout. I use coding agents on that work, and I am starting to write about what I can share in public.',
};

export const about = {
  heading: 'About',
  paragraphs: [
    'I work in semiconductor process integration. This page covers only what I can say in public: the packaging work, the data, and the layouts.',
    'I also do project management, supply chain work, and coaching for engineering teams. This is my personal site, not an Intel publication. It does not describe internal programs, data, or process detail.',
  ],
  facts: [
    { term: 'Employer', detail: 'Intel Corporation' },
    { term: 'Role', detail: person.role },
    { term: 'Focus', detail: 'Wafer and die-to-package bumping' },
    { term: 'Public code', detail: 'github.com/jmh55' },
  ],
};

export const skillGroups = [
  {
    title: 'Process integration',
    items: ['Wafer bumping', 'Die-to-package bumping', 'Advanced packaging projects'],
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
    title: 'AI tools',
    items: ['Coding agents', 'AI on engineering tasks'],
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

export const projectsIntro =
  'Side projects with public repositories, plus one that is only planned. These are not Intel tools.';

export const projects: Project[] = [
  {
    name: 'Text to GDS',
    status: 'Planned',
    summary:
      'Planned: generate a GDS layout from a text description with AI, using gdsfactory and KLayout.',
    stack: 'gdsfactory, KLayout',
  },
  {
    name: 'Vibe-Web',
    status: 'Public repo',
    summary:
      'Three single-page apps: CoinHunter (a quarter-error search), a world clock, and a tool that turns a CSV into an ICS calendar.',
    stack: 'HTML',
    href: 'https://github.com/jmh55/Vibe-Web',
  },
  {
    name: 'LicensePlateSim',
    status: 'Public repo',
    summary:
      'A small Flask app that puts custom text on a simulated Oregon license plate and exports a PNG.',
    stack: 'Python, Flask, Pillow',
    href: 'https://github.com/jmh55/LicensePlateSim',
  },
  {
    name: 'PowerShell',
    status: 'Public repo',
    summary:
      'btop.ps1, a Windows console view of CPU, memory, disk, network, and top processes.',
    stack: 'PowerShell',
    href: 'https://github.com/jmh55/PowerShell',
  },
  {
    name: 'ThinkScript',
    status: 'Public repo',
    summary:
      'Personal Thinkorswim studies: ATR buy zones, half-ATR support and resistance, a market-structure high/low cloud, and a Supertrend study.',
    stack: 'ThinkScript',
    href: 'https://github.com/jmh55/ThinkScript',
  },
];

export const experience = {
  heading: 'Experience',
  org: 'Intel Corporation',
  when: 'Current role',
  summary:
    'Wafer bumping and die-to-package bumping, and the data and layout work that goes with them: Python, SQL, dashboards, gdsfactory, and KLayout. The role also includes project management, supply chain, and coaching engineering teams.',
};

export const writing = {
  heading: 'Writing',
  paragraphs: [
    'I am going to write here and on LinkedIn about work I can discuss in public: Python and SQL automation, GDS scripting, and using AI on engineering tasks.',
    'Nothing is published yet. The post on the blog is a draft.',
  ],
};

export const contact = {
  heading: 'Contact',
  lede: 'Email or LinkedIn. I read both.',
};

export const blog = {
  description:
    'Notes by Jason Holland on fab data, GDS scripting, and using AI in engineering work.',
  intro:
    'Notes on work I can discuss in public: Python and SQL automation, GDS scripting, and using AI on engineering tasks. Drafts are not published articles. Subscribe with the',
};

export const feedDescription =
  'Notes on process integration, fab data, GDS scripting, and using AI in engineering work.';
