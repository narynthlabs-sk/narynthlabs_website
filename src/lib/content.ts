/**
 * Single source of truth for site copy.
 * Contact details and social URLs are placeholders — swap them for the real
 * Narynth Labs details before publishing.
 */

export const brand = {
  name: "Narynth Labs",
  displayName: "NARYNTH LABS",
  claim: "Exists Beyond Expectations.",
  tagline: "Engineering the future of digital experiences.",
  description:
    "We build intelligent software, powerful digital platforms, and exceptional experiences that help businesses move forward.",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  headline: ["NARYNTH", "LABS"],
  edition: "(26)",
  supporting: brand.tagline,
  aboutLabel: "(About)",
  about:
    "We build intelligent software, powerful digital platforms, and exceptional experiences that help businesses move forward.",
  primaryCta: { label: "Explore Our Work", href: "#work" },
  secondaryCta: { label: "Start a Project", href: "#contact" },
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
  cta: { label: "Start a Project", href: "#contact" },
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
    thumbs: ["/images/service-01.jpg", "/images/service-02.jpg", "/images/service-03.jpg"],
  },
  {
    id: "web-app-development",
    number: "02",
    title: "Web & App Development",
    description:
      "High-performance websites, web applications, mobile experiences, and modern digital platforms.",
    thumbs: ["/images/service-02.jpg", "/images/service-04.jpg", "/images/service-01.jpg"],
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI & Automation",
    description:
      "Intelligent automation, AI-powered applications, workflow engineering, and operational efficiency solutions.",
    thumbs: ["/images/service-03.jpg", "/images/service-01.jpg", "/images/service-04.jpg"],
  },
  {
    id: "creative-digital-design",
    number: "04",
    title: "Creative & Digital Design",
    description:
      "Brand identity, UI/UX design, visual communication, and premium digital experiences.",
    thumbs: ["/images/service-04.jpg", "/images/service-03.jpg", "/images/service-02.jpg"],
  },
];

export const work = [
  {
    id: "aerocotton",
    number: "01",
    title: "AEROCOTTON",
    tags: ["Industrial Website", "Digital Experience"],
    image: "/images/work-aerocotton.jpg",
    position: "50% 42%",
    alt: "Blurred figures moving through a dark studio — AEROCOTTON industrial digital experience",
  },
  {
    id: "nexora",
    number: "02",
    title: "NEXORA",
    tags: ["Education Technology", "SaaS"],
    image: "/images/work-nexora.jpg",
    position: "50% 70%",
    alt: "Side profile of a person wearing over-ear headphones on a dark ground — NEXORA platform",
  },
  {
    id: "careerhub",
    number: "03",
    title: "CAREERHUB",
    tags: ["AI Platform", "Web Application"],
    image: "/images/work-careerhub.jpg",
    position: "50% 38%",
    alt: "Low-key portrait of a person in a dark cap — CAREERHUB AI platform",
  },
  {
    id: "south-vector",
    number: "04",
    title: "SOUTH VECTOR",
    tags: ["Technology", "Engineering"],
    image: "/images/work-southvector.jpg",
    position: "50% 50%",
    alt: "Dark geometric render on a deep blue field — SOUTH VECTOR engineering",
  },
];

export const footer = {
  statement: "Engineering ideas into digital reality.",
  navLabel: "Main menu",
  nav: [
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  contactLabel: "Contact",
  email: "hello@narynthlabs.com",
  location: "Remote-first studio",
  contactCta: { label: "Start a project", href: "#contact" },
  socialLabel: "Follow us",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
  legal: {
    copyright: "© 2026 — Narynth Labs",
    links: [
      { label: "Privacy", href: "#" },
      { label: "All rights reserved", href: "#" },
    ],
  },
};
