/**
 * Copy for the redesigned homepage block that sits between the hero and the
 * footer. Kept apart from the shared page copy so the rest of the site is
 * unaffected. Every claim here is drawn from existing Narynth Labs content —
 * no invented clients, quotes, ratings or statistics.
 */

export const editorial = {
  about: {
    eyebrow: "The studio",
    index: "(01)",
    heading: {
      lead: "We exist to turn possibilities",
      em: "into something extraordinary.",
    },
    lede: "We believe technology should do more than solve problems. It should create possibilities that didn't exist before.",
    body: [
      "Through intelligent engineering, thoughtful design and relentless innovation, we build experiences that move businesses forward.",
      "Every product we create is designed to solve real problems, empower businesses, and shape what comes next.",
    ],
    philosophy: "Exists Beyond Expectations.",
    facts: [
      { value: "2026", label: "Established" },
      { value: "Remote-first", label: "Studio" },
      { value: "04", label: "Disciplines, one team" },
    ],
    image: "/images/trust-portrait.jpg",
    alt: "Monochrome editorial portrait of a figure in a dark coat, seen from behind",
    caption: "Engineering, product, AI and design — one team, not four suppliers.",
    cta: { label: "Read the studio story", href: "/about" },
  },

  services: {
    eyebrow: "What we build",
    index: "(02)",
    heading: { lead: "Engineering", em: "What Comes Next" },
    lede: "We transform ambitious ideas into intelligent digital experiences, powerful technology and scalable solutions.",
    cta: { label: "All capabilities", href: "/services" },
    items: [
      {
        id: "ai-automation",
        number: "01",
        title: "AI & Intelligent Automation",
        description:
          "Intelligent automation and AI systems that remove repetitive work and make operations measurably faster.",
        capabilities: ["AI systems", "Workflow automation", "Operational tooling"],
        image: "/images/work-southvector.jpg",
        href: "/services#ai-automation",
      },
      {
        id: "web-experiences",
        number: "02",
        title: "Web & Digital Experiences",
        description:
          "High-performance websites and digital products built for clarity, speed and a lasting first impression.",
        capabilities: ["Marketing sites", "Digital products", "Performance"],
        image: "/images/service-01.jpg",
        href: "/services#web-app-development",
      },
      {
        id: "saas-engineering",
        number: "03",
        title: "SaaS & Product Engineering",
        description:
          "End-to-end product engineering, from the first architecture decision to a platform that scales with demand.",
        capabilities: ["Product engineering", "Platform architecture", "Delivery"],
        image: "/images/service-02.jpg",
        href: "/services#software-engineering",
      },
      {
        id: "enterprise",
        number: "04",
        title: "Enterprise Technology Solutions",
        description:
          "Business-critical systems, integrations and technical modernisation without the usual disruption.",
        capabilities: ["Systems", "Integrations", "Modernisation"],
        image: "/images/service-03.jpg",
        href: "/services#software-engineering",
      },
      {
        id: "brand-strategy",
        number: "05",
        title: "Brand Identity & Digital Strategy",
        description:
          "Identity, art direction and digital strategy that make ambitious businesses impossible to mistake.",
        capabilities: ["Identity", "Art direction", "Digital strategy"],
        image: "/images/work-careerhub.jpg",
        href: "/services#creative-digital-design",
      },
      {
        id: "cloud",
        number: "06",
        title: "Cloud Infrastructure & Integrations",
        description:
          "Cloud architecture, pipelines and integrations engineered to stay reliable as you grow.",
        capabilities: ["Cloud architecture", "Pipelines", "Integrations"],
        image: "/images/service-04.jpg",
        href: "/services#ai-automation",
      },
    ],
  },

  work: {
    eyebrow: "Case studies",
    index: "(03)",
    heading: { lead: "Products that earn", em: "their place." },
    lede: "Four engagements across industry, education, hiring and engineering — each built to hold up in daily use, not just in a launch deck.",
    client: "Narynth Labs",
    readMore: "Read the case study",
    cta: { label: "Explore all case studies", href: "/work" },
    year: "2026",
    /** Neutral project attributes only — no invented outcomes or performance claims. */
    facts: {
      aerocotton: [
        { value: "Industrial", label: "Industry" },
        { value: "Website", label: "Deliverable" },
        { value: "End-to-end", label: "Engagement" },
      ],
      nexora: [
        { value: "Education", label: "Industry" },
        { value: "SaaS platform", label: "Deliverable" },
        { value: "End-to-end", label: "Engagement" },
      ],
      careerhub: [
        { value: "Hiring", label: "Industry" },
        { value: "AI platform", label: "Deliverable" },
        { value: "End-to-end", label: "Engagement" },
      ],
      "south-vector": [
        { value: "Engineering", label: "Industry" },
        { value: "Practice site", label: "Deliverable" },
        { value: "End-to-end", label: "Engagement" },
      ],
    } as Record<string, { value: string; label: string }[]>,
  },

  solutions: {
    eyebrow: "Ways to work together",
    index: "(04)",
    heading: { lead: "One team,", em: "three ways in." },
    lede: "Every engagement is led by the people who build the work. Scope changes, but the standard does not.",
    cta: { label: "Talk about your project", href: "/contact" },
    items: [
      {
        number: "01",
        title: "Project",
        audience: "For a new product or platform.",
        copy: "A defined scope and a written plan, from discovery through to launch.",
        image: "/images/service-01.jpg",
        points: [
          "A defined scope and a written plan.",
          "Discovery, design, build and launch.",
          "Best for a new product or platform.",
        ],
      },
      {
        number: "02",
        title: "Embedded",
        audience: "For teams scaling delivery.",
        copy: "Senior engineers inside your team, sharing rituals, repositories and reviews.",
        image: "/images/service-02.jpg",
        points: [
          "Senior engineers inside your team.",
          "Shared rituals, repositories and reviews.",
          "Best for teams scaling delivery.",
        ],
      },
      {
        number: "03",
        title: "Care",
        audience: "For live, business-critical systems.",
        copy: "Ongoing engineering after launch — monitoring, iteration and support.",
        image: "/images/service-03.jpg",
        points: [
          "Ongoing engineering after launch.",
          "Monitoring, iteration and support.",
          "Best for live, business-critical systems.",
        ],
      },
    ],
  },

  process: {
    eyebrow: "How we work",
    index: "(05)",
    heading: { lead: "Short cycles.", em: "Visible progress.", tail: "No black boxes." },
    lede: "Discovery, design, engineering, launch — with a working demo every week, so you always know what is being built and why.",
    steps: [
      {
        number: "01",
        title: "Discovery",
        copy: "We start with the problem, the constraints and the people who will use it. No assumptions, no pitch.",
        note: "Scope & constraints",
      },
      {
        number: "02",
        title: "Design",
        copy: "Interface, system and brand decisions made together, so the product is coherent before a line of code.",
        note: "Interface & system",
      },
      {
        number: "03",
        title: "Engineering",
        copy: "Senior engineers building in short cycles, with a working demo every week instead of a status report.",
        note: "Build & demo",
      },
      {
        number: "04",
        title: "Launch",
        copy: "Production software, documentation and a handover your own team can own — then monitoring and iteration.",
        note: "Ship & support",
      },
    ],
  },

  trust: {
    eyebrow: "Client trust",
    index: "(06)",
    heading: { lead: "The work is", em: "the reference." },
    lede: "A deliberately small portfolio, built end to end by the same studio — the engagements, and the people who commissioned them.",
    note: "References available on request.",
    cta: { label: "See the work in full", href: "/work" },
    clients: [
      {
        client: "Aerocotton",
        industry: "Industrial",
        deliverable: "Website & digital experience",
      },
      {
        client: "Nexora",
        industry: "Education",
        deliverable: "SaaS platform",
      },
      {
        client: "Careerhub",
        industry: "Hiring",
        deliverable: "AI platform",
      },
      {
        client: "South Vector",
        industry: "Engineering",
        deliverable: "Practice site",
      },
    ],
  },

  models: {
    eyebrow: "Engagement models",
    index: "(07)",
    heading: { lead: "Your vision.", em: "The right approach." },
    lede: "Every ambition has a different scale. Our engagement models adapt to the complexity, requirements and direction of your project.",
    cta: { label: "Let's discuss your project", href: "/contact" },
    columns: ["Launch", "Scale", "Enterprise"],
    rows: [
      {
        label: "Built for",
        values: [
          "Startups and businesses building their first digital product.",
          "Growing businesses ready to expand their capabilities.",
          "Organisations requiring sophisticated technology solutions.",
        ],
      },
      {
        label: "Development",
        values: ["Focused development", "Advanced development", "Custom enterprise architecture"],
      },
      {
        label: "AI & automation",
        values: ["—", "AI-powered workflows", "Advanced automation"],
      },
      {
        label: "Integrations",
        values: ["Essential integrations", "System integrations", "Complex integrations"],
      },
      {
        label: "Infrastructure",
        values: ["Core digital infrastructure", "Scalable architecture", "Custom enterprise architecture"],
      },
      {
        label: "Optimisation",
        values: ["—", "Ongoing optimisation", "Long-term technology partnership"],
      },
      {
        label: "Engagement",
        values: ["Defined project scope", "Growing capability", "Dedicated technical engagement"],
      },
    ],
    /** Mobile reads each tier on its own, never a shrunken table. */
    tiers: [
      {
        number: "01",
        title: "Launch",
        audience: "For startups and businesses building their first digital product.",
        points: [
          "Focused development",
          "Essential integrations",
          "Core digital infrastructure",
          "Defined project scope",
        ],
      },
      {
        number: "02",
        title: "Scale",
        audience: "For growing businesses ready to expand their capabilities.",
        points: [
          "Advanced development",
          "AI-powered workflows",
          "System integrations",
          "Scalable architecture",
          "Ongoing optimisation",
        ],
      },
      {
        number: "03",
        title: "Enterprise",
        audience: "For organisations requiring sophisticated technology solutions.",
        points: [
          "Custom enterprise architecture",
          "Advanced automation",
          "Complex integrations",
          "Dedicated technical engagement",
          "Long-term technology partnership",
        ],
      },
    ],
  },

  faq: {
    eyebrow: "Questions",
    index: "(08)",
    heading: { lead: "Good questions.", em: "Clear answers." },
    lede: "Everything you need to know before building something extraordinary with us.",
    note: "Still unsure? Send a note and we'll give you a straight answer.",
    items: [
      {
        question: "What does Narynth Labs do?",
        answer:
          "We're an engineering studio. We design, build and ship software — AI systems, web platforms, SaaS products and the cloud infrastructure behind them.",
      },
      {
        question: "What types of businesses do you work with?",
        answer:
          "Ambitious teams of any size, from early-stage startups to established organisations. The common thread is work that matters and people who care how it is built.",
      },
      {
        question: "Can you build custom software and SaaS platforms?",
        answer:
          "Yes. We take products from discovery and architecture through to launch, then keep iterating with your team as usage grows.",
      },
      {
        question: "Do you offer AI and automation solutions?",
        answer:
          "We do. That ranges from automating operational workflows to building AI-assisted features and internal tooling inside existing products.",
      },
      {
        question: "How does your project development process work?",
        answer:
          "Discovery, design, engineering, launch. Short cycles, visible progress and a demo every week, so you always know what is being built and why.",
      },
      {
        question: "Do you provide ongoing maintenance and support?",
        answer:
          "Yes. Many engagements continue after launch with monitoring, iteration and support for the systems we built or inherited.",
      },
      {
        question: "How do you determine project pricing?",
        answer:
          "Scope, complexity and timeline. After a short conversation we send a written plan with the approach and the investment, before any work begins.",
      },
      {
        question: "How can we start a project?",
        answer:
          "Send us a note with what you're building and what is in the way. We reply within two working days with a clear next step.",
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    index: "(09)",
    heading: { lead: "Have something", em: "extraordinary", tail: "in mind?" },
    lede: "Tell us what you're imagining. Let's explore how we can make it happen.",
    submit: "Start a conversation",
    closing: "Exists Beyond Expectations.",
    image: "/images/hero-atmosphere.jpg",
    alt: "",
    meta: [
      { label: "Email", value: "hello@narynthlabs.com", href: "mailto:hello@narynthlabs.com" },
      { label: "Studio", value: "Remote-first" },
      { label: "Response", value: "Within two working days" },
    ],
  },
};
