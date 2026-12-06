/**
 * Public copy. Facts are from Jason's review of this site.
 * No customer names, no external foundry names, no patent detail.
 * Open items: ../../TODO.md and ../../COPY-REVIEW.md
 */

export const person = {
  name: 'Jason Holland',
  roleTitle: 'Senior Integration Engineer, Intel Foundry',
  roleFocus: 'Foundry Enablement for Advanced Packaging',
  /** Single line for titles, meta tags, and structured data. The en dash is styling. */
  role: 'Senior Integration Engineer, Intel Foundry – Advanced Packaging & Foundry Enablement',
  employer: 'Intel Corporation',
  pageTitle:
    'Jason Holland | Semiconductor Engineering, AI & Innovation',
  description:
    'Senior Integration Engineer at Intel Foundry with nearly three decades of experience in advanced packaging, engineering leadership, AI and digital innovation.',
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
    href: 'https://x.com/samEagle_76',
    display: '@samEagle_76',
  },
} as const;

export const hero = {
  lede: 'Semiconductor engineering professional with nearly three decades of experience in technology development, process integration, advanced packaging, and engineering leadership.',
  support:
    'My career spans transistor development and contributions to EMIB/EMIB-T, Foveros, HBI and other advanced packaging technologies. Today, I help enable next-generation semiconductor products at Intel Foundry while exploring how artificial intelligence, data analytics, and automation can transform engineering and manufacturing.',
};

export const about = {
  heading: 'About',
  paragraphs: [
    'My career at Intel began in transistor process development before transitioning into advanced semiconductor packaging. Over the past two decades, I have contributed to the development of copper-pillar interconnect and advanced packaging technologies that enable increasingly complex semiconductor products.',
    'From 2020 to 2024, I served as an engineering manager, leading a team responsible for process integration, yield improvement, and manufacturing performance.',
    'In 2025, I returned to Intel to focus on foundry enablement, helping customers translate innovative silicon designs into manufacturable advanced packaging solutions.',
    'I am particularly passionate about the intersection of engineering, artificial intelligence, and data science — leveraging emerging technologies to accelerate innovation, improve decision-making, and solve complex manufacturing challenges.',
  ],
  facts: [
    { term: 'Employer', detail: 'Intel Corporation' },
    { term: 'Experience', detail: 'Nearly three decades' },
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
      when: '2025–Present',
      org: 'Intel Corporation — Intel Foundry',
      title: 'Senior Integration Engineer',
      focus: 'Foundry Enablement for Advanced Packaging',
      summary: "Enable next-generation semiconductor products for leading technology companies and fabless semiconductor designers, supporting advanced packaging solutions for artificial intelligence, high-performance computing, and data-center applications. My work focuses on bridging customer silicon designs with Intel Foundry's advanced packaging manufacturing capabilities, including EMIB/EMIB-T, Foveros, HBI and other advanced packaging technologies.",
      points: [
        'Customer enablement: Translate customer design specifications and packaging requirements into manufacturing solutions.',
        'Design integration: Coordinate customer design intake, review GDSII layouts from diverse semiconductor foundry ecosystems, translate design conventions into Intel-compatible manufacturing layouts, and support photomask development and tape-out.',
        'Technology development: Develop and optimize process flows for advanced packaging and copper-pillar interconnect architectures.',
        'Product qualification: Partner with New Product Introduction (NPI) and cross-functional engineering teams to enable test vehicles, product qualification, reliability, and manufacturing readiness.',
        'Manufacturing excellence: Leverage statistical process control, data analytics, structured problem-solving, and continuous improvement methodologies to support manufacturing performance.',
        'Digital innovation: Apply AI, engineering automation, and data science to improve development efficiency and technical decision-making.',
      ],
    },
    {
      when: '2020–2024',
      org: 'Intel Corporation — Aloha Factory Operations',
      title: 'Process Integration & Yield Engineering Manager',
      focus: 'Fab Sort Operations · Oregon & Ireland',
      summary: "Led a multidisciplinary engineering team responsible for process integration, yield improvement, and manufacturing performance across advanced packaging programs within Intel's Fab Sort Operations organization, spanning Oregon and Ireland.",
      points: [
        'Managed engineering talent, technical priorities, and resource allocation.',
        'Led cross-functional initiatives to improve process capability, product yield, and manufacturing quality.',
        'Directed technical problem-solving, root-cause investigations, and manufacturing excursion response.',
        'Fostered engineering development, collaboration, technical innovation, and a culture of continuous improvement.',
      ],
    },
    {
      when: 'Earlier at Intel',
      org: 'Intel Corporation — Portland Technology Development',
      title: 'Process Integration & Technology Development Engineer',
      focus: 'Semiconductor Research & Development',
      summary: "Built an extensive technical foundation spanning front-end transistor process development and advanced semiconductor packaging. Progressed into copper-pillar interconnect technology development, contributing to Intel's heterogeneous integration capabilities, including EMIB/EMIB-T, Foveros, HBI and other advanced packaging technologies.",
      points: [
        'Semiconductor process development and integration.',
        'Advanced packaging architecture and interconnect development.',
        'Design of experiments, statistical analysis, and process optimization.',
        'Technology qualification, manufacturing readiness, and technology transfer.',
        'Cross-functional research, engineering collaboration, and innovation.',
      ],
    },
  ] satisfies Role[],
};

export const wins =
  'Advanced semiconductor packaging is becoming increasingly critical to the evolution of artificial intelligence, high-performance computing, and data-center infrastructure.';

export const reading = {
  heading: 'Industry Insights & Technology Resources',
  note: 'The following publicly available resources provide additional context on advanced packaging technologies, industry adoption, and the evolving semiconductor foundry ecosystem.',
  featured: {
    href: 'https://www.intel.com/content/www/us/en/foundry/packaging.html',
    label: "Explore Intel Foundry's Advanced Packaging Technology Portfolio",
    description: 'Explore EMIB/EMIB-T, Foveros, hybrid bonding (HBI), and other advanced packaging technologies.',
  },
  links: [
    {
      href: 'https://www.reuters.com/business/autos-transportation/intel-join-musks-terafab-mega-ai-chip-project-2026-04-07/',
      label: 'Intel Joins Terafab AI Chip Project — Reuters, April 2026',
    },
    {
      href: 'https://new.spacex.com/updates',
      label: 'Breaking Ground on Terafab in Texas — SpaceX, August 2026',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/corporate/microsoft-azure-infrastructure-collaboration.html',
      label: 'EMIB Packaging for Cloud Infrastructure — Intel Newsroom, November 2026',
    },
    {
      href: 'https://www.datacenterdynamics.com/en/news/microsoft-becomes-first-company-to-use-intels-emib-packaging-technology-for-azure-hardware/',
      label: 'EMIB Adoption in Data-Center Infrastructure — Data Center Dynamics, November 2026',
    },
    {
      href: 'https://www.tomshardware.com/tech-industry/semiconductors/intels-emib-t-heads-for-fab-rollout-this-year',
      label: 'EMIB-T: Advancing Toward Production — Tom’s Hardware, April 2026',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/corporate/intel-foundry-gathers-customers-partners-outlines-priorities.html',
      label: 'Intel Foundry Direct Connect: Technology and Strategy — Intel Newsroom, April 2025',
    },
    {
      href: 'https://www.intel.com/content/www/us/en/newsroom/news/intel-foundry/intels-us-advanced-packaging-enables-next-generation-ai-semiconductors.html',
      label: 'Advanced Packaging for Next-Generation AI Semiconductors — Intel Newsroom',
    },
  ],
};

export const skillIntro =
  'My expertise combines semiconductor technology development, engineering leadership, manufacturing excellence, and digital innovation. I leverage data science, artificial intelligence, and software development to solve complex engineering challenges and accelerate technology development.';

export const skillGroups = [
  {
    title: 'Semiconductor Technology & Engineering',
    items: [
      'Semiconductor process integration',
      'Advanced packaging and heterogeneous integration',
      'EMIB/EMIB-T, Foveros, HBI and other advanced packaging technologies',
      'Copper-pillar interconnect technology',
      'ASIC and HBM integration',
      'Process and technology development',
      'Photomask design and GDSII layout',
      'Cross-foundry GDSII design intake and layout adaptation',
    ],
  },
  {
    title: 'Engineering Leadership & Execution',
    items: [
      'Technical and people management',
      'Customer and foundry enablement',
      'Cross-functional team leadership',
      'Engineering program management',
      'New Product Introduction (NPI)',
      'Technology and product qualification',
      'Manufacturing readiness',
    ],
  },
  {
    title: 'Data Science & Manufacturing Excellence',
    items: [
      'Statistical process control (SPC)',
      'Design of experiments (DOE)',
      'Multivariate data analysis',
      'Process optimization and yield improvement',
      'Quality and risk management',
      'Root-cause analysis, 8D and CAPA',
      'JMP, JSL, SQL, Excel and Power BI',
    ],
  },
  {
    title: 'Artificial Intelligence & Digital Innovation',
    items: [
      'Applied generative AI and AI agents',
      'Hands-on comparative evaluation of OpenAI ChatGPT, Anthropic Claude and xAI Grok',
      'AI-assisted engineering workflows',
      'Digital twins and process modeling',
      'Engineering automation',
      'Python and Jupyter notebooks',
      'JavaScript, HTML and CSS',
      'KLayout, GDSFactory and GitHub',
    ],
  },
];

export const interests = {
  heading: 'Beyond Engineering',
  paragraphs: [
    "I am a lifelong learner, technology enthusiast, and advocate for innovation and entrepreneurship. I believe the combination of human ingenuity, artificial intelligence, and emerging technologies presents extraordinary opportunities to improve how we live, work, and solve problems.",
    "My personal philosophy is grounded in three principles: American exceptionalism, entrepreneurship, and innovation. I believe America's founding ideals of individual liberty, equality under the law, personal responsibility, and freedom of enterprise provide an extraordinary foundation for human achievement and technological progress.",
    "Inspired by Walt Disney's optimistic vision of tomorrow, I believe the future is something we create, not simply something we inherit. Through imagination, ingenuity, and the courage to pursue new ideas, we can build a better tomorrow for generations to come.",
    "Beyond semiconductor manufacturing, my interests include applied AI, software development, connected devices (IoT), electronics, data-center infrastructure, and the application of technology to healthcare and education. I enjoy building practical software tools and exploring how emerging technologies can create meaningful value across industries.",
    "I actively use and evaluate OpenAI’s ChatGPT, Anthropic’s Claude, and xAI’s Grok, comparing their capabilities for reasoning, software development, research, and engineering productivity. I use public information, synthetic data, and non-proprietary examples in my independent explorations.",
    "I am particularly inspired by Elon Musk’s Terafab vision and its ambition to expand American semiconductor manufacturing. I follow the publicly announced collaboration involving Intel, Tesla, and SpaceX with great interest and am excited about its potential for future innovation.",
    "I also believe strongly in the importance of education, community involvement, and developing the next generation of innovators. My experience serving on a charter school board reflects that commitment.",
    "I welcome opportunities to collaborate with forward-thinking individuals and organizations that share a passion for technology, entrepreneurship, and innovation.",
  ],
};

export const foundry = {
  href: 'https://www.intel.com/content/www/us/en/foundry/overview.html',
  label: 'Intel Foundry',
  text: "is Intel's foundry business. It builds chips and advanced packages for outside customers. I help those customers bring their designs into Intel Foundry advanced packaging.",
};

export const writing = {
  heading: 'Insights & Perspectives',
  paragraphs: [
    'I explore the intersection of semiconductor technology, artificial intelligence, engineering leadership, and entrepreneurship, with a particular interest in how emerging technologies are shaping our future.',
    'Through this website, LinkedIn, and X, I aim to share technical insights, personal perspectives, practical applications of AI, and ideas that encourage innovation and lifelong learning.',
    'My independent technical explorations use public information, synthetic data, and non-proprietary examples.',
  ],
};

export const contact = {
  heading: "Let's Connect",
  lede: 'Great ideas begin with a conversation. I welcome opportunities to connect with fellow engineers, technology enthusiasts, entrepreneurs, and innovators. Whether you are interested in exchanging ideas, discussing emerging technologies, or exploring professional collaboration, I would love to hear from you.',
};

export const blog = {
  description:
    'Insights and perspectives by Jason Holland on semiconductors, artificial intelligence, engineering leadership, entrepreneurship, and the technologies shaping tomorrow.',
  intro:
    'Exploring ideas, technologies, and opportunities shaping the world of tomorrow. Personal perspectives on semiconductor innovation, artificial intelligence, engineering, leadership, and entrepreneurship. Subscribe with the',
};

export const feedDescription =
  'Exploring semiconductor technology, artificial intelligence, engineering, entrepreneurship, and innovation — building a better tomorrow.';
