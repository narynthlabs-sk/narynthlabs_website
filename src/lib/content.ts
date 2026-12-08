/**
 * Single source of truth for site copy.
 * Contact details and social URLs are placeholders — swap them for the real
 * Narynth Labs details before publishing.
 */

export const brand = {
  name: "Narynth Labs",
  displayName: "NARYNTH LABS",
  claim: "Exists Beyond Expectations.",
  claimLines: { lead: "Exists Beyond", em: "Expectations." },
  tagline: "Engineering the future of digital experiences.",
  description:
    "We build intelligent software, powerful digital platforms, and exceptional experiences that help businesses move forward.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  headline: ["NARYNTH", "LABS"],
  edition: "(26)",
  supporting: brand.tagline,
  aboutLabel: "(About)",
  about:
    "We build intelligent software, powerful digital platforms, and exceptional experiences that help businesses move forward.",
  primaryCta: { label: "Explore Our Work", href: "/work" },
  secondaryCta: { label: "Start a Project", href: "/contact" },
  statusPill: "True Craft",
  availability: ["We're available", "for new projects"],
  nowLabel: "Our Now",
  nowChip: "Aerocotton — Industrial",
  nowIndex: "01 / 04",
  nowMeta: "Industrial experience",
  stack: ["next.js", "typescript", "postgres"],
  stats: {
    primary: { value: "10+", label: "Technologies mastered" },
    secondary: { value: "04", label: "Disciplines" },
    footNote: "One studio, end to end",
  },
  meta: {
    left: "EST. 2026",
    centre: "Scroll down",
    right: "Live in details",
  },
};

export const statement = {
  heading: {
    lead: "We believe exceptional technology is built through engineering,",
    em: "not just ideas.",
  },
  strong:
    "We believe exceptional technology is built through engineering, not just ideas.",
  soft:
    "Every product we create is designed to solve real problems, empower businesses, and shape what comes next.",
  supporting: [
    "From strategy to engineering, we turn ambitious ideas",
    "into meaningful digital products.",
  ],
};

export const trust = {
  heading: {
    lead: "Built for ",
    muted: "ambitious",
    tail: " businesses.",
  },
  copy:
    "Every system is engineered with care — from architecture and interface to the last detail of production.",
  cards: {
    primary: {
      value: "10+",
      label: "Technologies mastered",
      note: "Engineering, product, design, AI",
    },
    secondary: {
      value: "04",
      label: "Disciplines, one studio",
      note: "Discovery to delivery, under one roof.",
    },
  },
};

export const servicesIntro = {
  label: "What we do",
  heading: "Let's build what your business needs next.",
  cta: { label: "Start a Project", href: "/contact" },
  paragraph:
    "More than a studio, we're a long-term engineering partner. We help ambitious teams design, build and ship software that earns trust and scales with demand.",
  tags: [
    "Product Engineering",
    "Web Platforms",
    "AI Enablement",
    "Design Systems",
  ],
};

export const services = [
  {
    id: "software-engineering",
    number: "01",
    title: "Software Engineering",
    description:
      "Custom software, scalable web applications, backend architecture, and business-focused digital systems.",
    capabilities: [
      "Custom platforms",
      "Backend architecture",
      "Data & integrations",
      "Technical audits",
    ],
    thumbs: ["/images/service-01.jpg", "/images/service-02.jpg", "/images/service-03.jpg"],
  },
  {
    id: "web-app-development",
    number: "02",
    title: "Web & App Development",
    description:
      "High-performance websites, web applications, mobile experiences, and modern digital platforms.",
    capabilities: [
      "Marketing sites",
      "Web applications",
      "Mobile experiences",
      "Performance",
    ],
    thumbs: ["/images/service-02.jpg", "/images/service-04.jpg", "/images/service-01.jpg"],
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI & Automation",
    description:
      "Intelligent automation, AI-powered applications, workflow engineering, and operational efficiency solutions.",
    capabilities: [
      "AI applications",
      "Workflow automation",
      "Retrieval & search",
      "Operational tooling",
    ],
    thumbs: ["/images/service-03.jpg", "/images/service-01.jpg", "/images/service-04.jpg"],
  },
  {
    id: "creative-digital-design",
    number: "04",
    title: "Creative & Digital Design",
    description:
      "Brand identity, UI/UX design, visual communication, and premium digital experiences.",
    capabilities: [
      "Brand identity",
      "UI/UX design",
      "Design systems",
      "Art direction",
    ],
    thumbs: ["/images/service-04.jpg", "/images/service-03.jpg", "/images/service-02.jpg"],
  },
];

export const work = [
  {
    id: "aerocotton",
    number: "01",
    title: "AEROCOTTON",
    tags: ["Industrial Website", "Digital Experience"],
    summary:
      "A heavy-industry brand rebuilt as a cinematic digital experience — product range, capability and contact in one continuous story.",
    image: "/images/work-aerocotton.jpg",
    position: "50% 42%",
    alt: "Blurred figures moving through a dark studio — AEROCOTTON industrial digital experience",
  },
  {
    id: "nexora",
    number: "02",
    title: "NEXORA",
    tags: ["Education Technology", "SaaS"],
    summary:
      "A learning platform that keeps students, tutors and administrators in the same rhythm, from enrolment through to results.",
    image: "/images/work-nexora.jpg",
    position: "50% 70%",
    alt: "Side profile of a person wearing over-ear headphones on a dark ground — NEXORA platform",
  },
  {
    id: "careerhub",
    number: "03",
    title: "CAREERHUB",
    tags: ["AI Platform", "Web Application"],
    summary:
      "An AI-assisted hiring platform that helps early-career candidates find relevant roles without drowning in listings.",
    image: "/images/work-careerhub.jpg",
    position: "50% 38%",
    alt: "Low-key portrait of a person in a dark cap — CAREERHUB AI platform",
  },
  {
    id: "south-vector",
    number: "04",
    title: "SOUTH VECTOR",
    tags: ["Technology", "Engineering"],
    summary:
      "An engineering practice presented with architectural clarity — services, systems and proof, without the usual noise.",
    image: "/images/work-southvector.jpg",
    position: "50% 50%",
    alt: "Dark geometric render on a deep blue field — SOUTH VECTOR engineering",
  },
];

export const footer = {
  cta: {
    headline: ["Technology that moves", "businesses beyond."],
    body:
      "We design, engineer and run the intelligent software, digital products and technology infrastructure that carry ambitious businesses forward.",
    primary: { label: "Explore Our Solutions", href: "/services" },
    secondary: { label: "Talk to Us", href: "/contact" },
  },
  email: "hello@narynthlabs.com",
  location: "Remote-first studio",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Software Engineering", href: "/services#software-engineering" },
        { label: "Web & App Development", href: "/services#web-app-development" },
        { label: "AI & Automation", href: "/services#ai-automation" },
        { label: "Creative & Digital Design", href: "/services#creative-digital-design" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "LinkedIn", href: "https://www.linkedin.com", external: true },
        { label: "Instagram", href: "https://www.instagram.com", external: true },
        { label: "GitHub", href: "https://github.com", external: true },
        { label: "hello@narynthlabs.com", href: "mailto:hello@narynthlabs.com" },
      ],
    },
  ],
  newsletter: {
    heading: "Stay Ahead of What's Next.",
    body: "Get insights on technology, innovation, and the future of digital business.",
    placeholder: "Your email address",
    cta: "Subscribe",
  },
  legal: {
    copyright: "© 2026 Narynth Labs. All rights reserved.",
    links: ["Privacy Policy", "Terms of Service"],
  },
};

/* ------------------------------------------------------------------
   Interior pages
   Each page opens on the same light editorial panel as the home hero,
   then returns to the themed page surface for its body.
------------------------------------------------------------------ */

export const aboutPage = {
  eyebrow: "The studio",
  index: "(01)",
  title: "A studio built on engineering, not just ideas.",
  lead: "Narynth Labs is a remote-first engineering studio. We work with ambitious teams to design, build and ship software that earns trust and scales with demand.",
  action: { label: "Start a project", href: "/contact" },
  meta: [
    { label: "Established", value: "2026" },
    { label: "Model", value: "Remote-first" },
    { label: "Disciplines", value: "Four, one team" },
  ],
  profile: {
    label: "Who you work with",
    copy: "No account layer and no handover. The people in the first conversation are the people writing the code.",
    name: "Narynth Labs",
    role: "Engineering studio — est. 2026",
    image: "/images/trust-portrait.jpg",
    alt: "Monochrome editorial portrait of a figure in a dark coat, seen from behind",
    chip: "04",
  },
  principles: [
    {
      title: "What drives us",
      glyph: "spark",
      items: [
        "Exceptional technology is engineered, not just imagined.",
        "Real problems come before new features.",
        "Long-term partnerships over quick wins.",
      ],
    },
    {
      title: "How we work",
      glyph: "layers",
      items: [
        "Discovery, design and engineering in one team.",
        "Senior people, direct conversations, no handoffs.",
        "Weekly demos instead of black boxes.",
      ],
    },
    {
      title: "What you get",
      glyph: "shield",
      items: [
        "Production software, not prototypes.",
        "A design system that stays consistent as you grow.",
        "Code and documentation your own team can own.",
      ],
    },
  ],
  numbers: {
    label: "The studio in numbers",
    heading: "Small by design, complete by default.",
    metrics: [
      {
        value: "04",
        label: "Disciplines",
        note: "Engineering, web platforms, AI and design — one team, not four suppliers.",
      },
      {
        value: "10+",
        label: "Technologies",
        note: "TypeScript, React, Node, Postgres and the tools that surround them.",
      },
      {
        value: "01",
        label: "Studio",
        note: "Strategy through delivery, without outsourcing the craft.",
      },
    ],
  },
  statement,
};

export const servicesPage = {
  eyebrow: "What we do",
  index: "(02)",
  title: "Let's build what your business needs next.",
  lead: servicesIntro.paragraph,
  action: { label: "Start a project", href: "/contact" },
  meta: [
    { label: "Disciplines", value: "Four" },
    { label: "Engagement", value: "Project, embedded, care" },
    { label: "Availability", value: "Open for new work" },
  ],
  capabilitiesLabel: "Capabilities",
  engagements: {
    label: "Ways to work together",
    heading: "One team, three ways in.",
    copy: "Every engagement is led by the people who build the work. Scope changes, but the standard does not.",
    cards: [
      {
        title: "Project",
        glyph: "compass",
        items: [
          "A defined scope and a written plan.",
          "Discovery, design, build and launch.",
          "Best for a new product or platform.",
        ],
      },
      {
        title: "Embedded",
        glyph: "layers",
        items: [
          "Senior engineers inside your team.",
          "Shared rituals, repositories and reviews.",
          "Best for teams scaling delivery.",
        ],
      },
      {
        title: "Care",
        glyph: "shield",
        items: [
          "Ongoing engineering after launch.",
          "Monitoring, iteration and support.",
          "Best for live, business-critical systems.",
        ],
      },
    ],
    metric: {
      value: "04",
      label: "disciplines, one studio",
      note: "Software engineering, web and app development, AI and automation, creative and digital design.",
    },
  },
};

export const workPage = {
  eyebrow: "Selected work",
  index: "(03)",
  title: "Products that earn their place.",
  lead: "Four engagements across industry, education, hiring and engineering — each built to hold up in daily use, not just in a launch deck.",
  action: { label: "Talk about your project", href: "/contact" },
  meta: [
    { label: "Engagements", value: "Four" },
    { label: "Industries", value: "Three" },
    { label: "Studio", value: "End to end" },
  ],
  metrics: [
    {
      value: "04",
      label: "Engagements",
      note: "A deliberately small portfolio — work we can stand behind.",
    },
    {
      value: "03",
      label: "Industries",
      note: "Industrial, education and technology platforms.",
    },
    {
      value: "01",
      label: "Studio",
      note: "Designed, engineered and shipped by the same team.",
    },
  ],
};

export const contactPage = {
  eyebrow: "Contact",
  index: "(04)",
  title: "Start something worth building.",
  lead: "Tell us what you're building, what is in the way, and when you need it. We'll reply with a clear next step — not a sales sequence.",
  meta: [
    { label: "Email", value: "hello@narynthlabs.com" },
    { label: "Studio", value: "Remote-first" },
    { label: "Availability", value: "Open for new work" },
  ],
  rows: [
    { label: "Email", value: "hello@narynthlabs.com", href: "mailto:hello@narynthlabs.com" },
    { label: "Studio", value: "Remote-first, working across time zones" },
    { label: "Response", value: "Within two working days" },
    { label: "New work", value: "Currently taking on projects" },
  ],
  form: {
    title: "Tell us about the project",
    note: "This form opens your email app with the details ready to send. Nothing is stored on this site.",
    submit: "Send enquiry",
    handedOff: "Your email app should be open with the enquiry ready to send.",
  },
  next: [
    {
      title: "What happens next",
      glyph: "clock",
      items: [
        "We reply within two working days.",
        "A short call to understand the problem and the constraints.",
        "A written plan with scope, sequence and timeline.",
      ],
    },
    {
      title: "Who you'll talk to",
      glyph: "team",
      items: [
        "Senior engineers, not a sales team.",
        "The people who will actually build the work.",
        "A direct line to the studio for the length of the project.",
      ],
    },
  ],
};
