/**
 * Public copy. Facts are from Jason's review of this site.
 * No customer names, no external foundry names, no patent detail.
 * Open items: ../../TODO.md and ../../COPY-REVIEW.md
 */

export const person = {
  name: 'Jason Holland',
  roleTitle: 'Senior Integration Engineer',
  roleFocus: 'Foundry Enablement for Advanced Packaging',
  /** Single line for titles, meta tags, and structured data. The en dash is styling. */
  role: 'Senior Integration Engineer – Foundry Enablement for Advanced Packaging',
  employer: 'Intel Foundry',
  email: 'jason.m.holland@gmail.com',
  pageTitle:
    'Jason Holland · Senior Integration Engineer – Foundry Enablement for Advanced Packaging',
  description:
    'Senior Integration Engineer at Intel Foundry. Thirty years in process integration, from transistors to copper-pillar bumping, EMIB, and Foveros.',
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
  lede: 'Thirty years at Intel in process integration, from front-end transistors to copper-pillar bumping for advanced packaging.',
  support:
    'I helped develop EMIB, Foveros, and Foveros-S, and I now work on EMIB-T. I returned in 2025 to help customers bring designs into Intel Foundry packaging.',
};

export const about = {
  heading: 'About',
  paragraphs: [
    'About the first decade was front-end transistor process development. For about the next two decades I worked in Portland Technology Development on copper-pillar first-level interconnect, the bumps that attach a die to the package.',
    'From 2020 to 2024 I led the Integration/Yield team. I returned to Intel in 2025 to work on Intel Foundry customer enablement.',
    'That work produced extensive internal IP, held as trade secrets. This is my personal site, not an Intel publication, and it does not describe that IP or any internal program.',
  ],
  facts: [
    { term: 'Employer', detail: 'Intel Foundry' },
    { term: 'At Intel', detail: '30 years' },
    { term: 'Role', detail: 'Senior Integration Engineer – Foundry Enablement for Advanced Packaging' },
    { term: 'Public code', detail: 'github.com/jmh55' },
  ],
};

export type Role = {
  when: string;
  org: string;
  title: string;
  focus?: string;
  summary: string;
  points?: string[];
};

export const experience = {
  heading: 'Experience',
  roles: [
    {
      when: '2025–present',
      org: 'Intel Foundry',
      title: 'Senior Integration Engineer',
      focus: 'Foundry Enablement for Advanced Packaging',
      summary:
        'I work with two principal engineers on new packaging projects for leading cloud and AI companies, and for fabless designers building custom AI and data-center silicon. Most of the packages are EMIB or EMIB-T. Some are Foveros. The work starts once a customer has chosen Intel packaging.',
      points: [
        'The wafers often come from another foundry. I collect the design collateral: reticle field layouts, die maps, and the design GDS for bumping.',
        'I work with the mask and frames team through tape-in and tape-out, until the masks are on site.',
        'I build the process flow.',
        'With NPI, I run test vehicles and qualification for large ASICs with many HBM stacks, to show the design can be built. Reliability data is next, then high-volume manufacturing.',
        'I review lot data, SPC trends, and certificates of compliance, and I work on process improvements.',
        'When a lot goes wrong, the team does 8D and CAPA root-cause work.',
      ],
    },
    {
      when: '2020–2024',
      org: 'Intel',
      title: 'Group Leader, Integration/Yield',
      focus: 'Led the team (people manager)',
      summary:
        'Managed engineers. Owned integration and yield for advanced packaging programs, and handled excursion response.',
    },
    {
      when: 'Earlier at Intel',
      org: 'Portland Technology Development',
      title: 'Bumping process development',
      summary:
        'About two decades on copper-pillar bumping for advanced packaging, after the first decade on transistors. In that work I helped develop EMIB, Foveros, and Foveros-S, the 2.5D version.',
    },
  ] satisfies Role[],
};

export const wins =
  'Intel Foundry’s publicly reported advanced-packaging wins (see coverage).';

export const reading = {
  heading: 'Further reading',
  note: 'Public reporting on those wins, then Intel’s pages on the packages. Not my papers, and not a claim that I closed a deal.',
  links: [
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/corporate/microsoft-azure-infrastructure-collaboration.html',
      label: 'Intel newsroom, 18 November 2026: an announced EMIB packaging agreement for cloud infrastructure',
    },
    {
      href: 'https://www.datacenterdynamics.com/en/news/microsoft-becomes-first-company-to-use-intels-emib-packaging-technology-for-azure-hardware/',
      label: 'Data Center Dynamics, 20 November 2026: coverage of that EMIB packaging agreement',
    },
    {
      href: 'https://www.tomshardware.com/tech-industry/semiconductors/intels-emib-t-heads-for-fab-rollout-this-year',
      label: 'Tom’s Hardware, 9 April 2026: EMIB-T moving toward production',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/foundry/packaging.html',
      label: 'Intel Foundry packaging portfolio, including EMIB-T and Foveros-S',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/corporate/intel-foundry-gathers-customers-partners-outlines-priorities.html',
      label: 'Intel Foundry Direct Connect, April 2025, where EMIB-T was announced',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/intel-foundry/intels-us-advanced-packaging-enables-next-generation-ai-semiconductors.html',
      label: 'Intel on EMIB, EMIB-T, and Foveros for large AI packages',
    },
  ],
};

export const skillIntro =
  'On the job I use AI in four places: a fab digital twin, SQL analysis, quality and process monitoring, and GDS scripting for photomasks.';

export const skillGroups = [
  {
    title: 'Packages',
    items: [
      'Copper-pillar first-level interconnect',
      'EMIB and EMIB-T',
      'Foveros and Foveros-S',
      'Large ASICs with many HBM stacks',
    ],
  },
  {
    title: 'From intake to the line',
    items: [
      'Design collateral and bumping GDS',
      'Tape-in and tape-out',
      'Process flows',
      'Test vehicles, NPI, and qualification',
      'Reliability and high-volume manufacturing',
    ],
  },
  {
    title: 'Data and quality',
    items: [
      'Lot-level data review',
      'SPC trends',
      'SQL pulls and analysis',
      'Certificates of compliance',
      '8D and CAPA',
    ],
  },
  {
    title: 'AI and layout',
    items: [
      'Fab digital twin',
      'Quality and process monitoring',
      'Photomask GDS scripting',
      'Python, gdsfactory, and KLayout',
    ],
  },
];

export const projectsIntro =
  'Side projects. These are not Intel tools, and they do not use Intel data.';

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
      'A public project I have not published yet: generate a GDS layout from a text description, using the same kind of scripting I do for photomasks. Python, gdsfactory, and KLayout. No Intel data.',
    stack: 'Python, gdsfactory, KLayout',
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
    summary: 'btop.ps1, a Windows console view of CPU, memory, disk, network, and top processes.',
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

export const interests = {
  heading: 'Outside the fab',
  paragraphs: [
    'I am interested in using data and AI in other industries: AI-scale compute, fab build-outs, and healthcare technology for patient care. I tinker with IoT and electronics. I served several years on a charter school board.',
    'I want to learn the rest of the packaging flow, not only bump: sort and test, die prep, wafer-level assembly, and packaging. I am open to consulting in AI-scale manufacturing, education, and healthcare technology.',
  ],
};

export const writing = {
  heading: 'Writing',
  paragraphs: [
    'I am going to write here, and on LinkedIn, about work I can discuss in public: data pulls, GDS scripting, and using AI on engineering tasks.',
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
    'Notes on work I can discuss in public: data pulls, GDS scripting, and using AI on engineering tasks. Drafts are not published articles. Subscribe with the',
};

export const feedDescription =
  'Notes on process integration, fab data, GDS scripting, and using AI in engineering work.';
