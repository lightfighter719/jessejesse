export type ProjectCategory = "Web Apps" | "Dev Tools" | "Edge & Workers" | "Retro & Fun";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  action?: "field-note";
  status: "Live" | "Active" | "Experiment";
}

export interface StackGroup {
  label: string;
  code: string;
  items: string[];
}

export interface BackgroundMilestone {
  period: string;
  role: string;
  org: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  shortName: string;
  issuer: string;
  provider: string;
  badgeId: string;
  verifyUrl: string;
  imageUrl: string;
  summary: string;
}

export interface BookItem {
  title: string;
  price: string;
  format: string;
  description: string;
  coverUrl: string;
  checkoutUrl: string;
}

export interface FieldNoteItem {
  title: string;
  eyebrow: string;
  readTime: string;
  fileName: string;
  fileSize: string;
  imageUrl: string;
  dropboxUrl: string;
  paragraphs: string[];
}

export const PROFILE = {
  name: "Jesse Roper",
  monogram: "JR",
  callsign: "JR // 719",
  role: "IT & Networking Engineer · Full-Stack Web Developer",
  headline: "Building fast web apps, edge tools, and resilient infrastructure.",
  bioShort:
    "Developer, IT professional, and veteran based in Colorado. I bridge networking fundamentals with modern Next.js, TypeScript, and Cloudflare Workers—shipping practical utilities, serverless experiments, and playful interfaces.",
  bioExtended: [
    "My path into software started on the infrastructure side—military discipline, hands-on networking, and formal IT studies at Colorado Technical University. That foundation shapes how I build for the web: keep systems understandable, resilient, and fast.",
    "Through JRS Developments and my personal hub at jessejesse.com, I build full-stack Next.js applications, lightweight developer utilities, Cloudflare Workers experiments, and nostalgic browser recreations, while sharing technical notes and walkthroughs along the way.",
  ],
  location: "Colorado · 719",
  availability: "Open to interesting builds & collaborations",
  brand: "JRS Developments",
  socials: {
    x: {
      name: "X",
      handle: "@Lightfighter719",
      url: "https://x.com/Lightfighter719",
      description: "Updates on builds, web experiments, tech notes, and day-to-day dispatches.",
    },
    linkedin: {
      name: "LinkedIn",
      handle: "in/jrsdevelopments",
      url: "https://www.linkedin.com/in/jrsdevelopments/",
      description: "Professional background, IT & networking experience, and JRS Developments.",
    },
    github: {
      name: "GitHub",
      handle: "lightfighter719",
      url: "https://github.com/lightfighter719",
      description: "Open-source repos, Next.js starters, scripts, and Cloudflare Worker code.",
    },
    hub: {
      name: "Resume",
      handle: "me.jessejesse.com",
      url: "https://me.jessejesse.com",
      description: "Online resume, technical credentials, and full experience breakdown.",
    },
  },
} as const;

export const PILLARS = [
  {
    code: "01",
    title: "Full-Stack Next.js",
    description:
      "Modern App Router architectures with React, TypeScript, Tailwind CSS, and clean API integrations.",
  },
  {
    code: "02",
    title: "Edge & Serverless",
    description:
      "Low-latency utilities, DNS orchestration, and distributed apps powered by Cloudflare Workers and Vercel.",
  },
  {
    code: "03",
    title: "Networking & IT",
    description:
      "Grounded in TCP/IP, routing, subnetting, infrastructure security, and real-world operational reliability.",
  },
  {
    code: "04",
    title: "Creative Web Craft",
    description:
      "Shipping useful everyday micro-tools alongside nostalgic retro web environments just for the joy of building.",
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "jessejesse-hub",
    title: "JesseJesse.com Hub",
    category: "Web Apps",
    summary:
      "Full-stack personal hub, app showcase, and writing portal integrating GitHub & Dev.to APIs, Firebase auth, and Cloudflare DNS.",
    stack: ["Next.js", "Tailwind CSS", "Firebase", "Cloudflare"],
    href: "https://me.jessejesse.com",
    linkLabel: "me.jessejesse.com",
    status: "Live",
  },
  {
    id: "github-search-worker",
    title: "GitHub Search API Worker",
    category: "Edge & Workers",
    summary:
      "Serverless Cloudflare Worker serving fast GitHub repository search at the edge—wired live into the Quick Lab via a Worker Service Binding.",
    stack: ["Cloudflare Workers", "Service Binding", "GitHub API"],
    href: "https://git.jessejesse.workers.dev",
    linkLabel: "git.jessejesse.workers.dev",
    status: "Live",
  },
  {
    id: "developer-utility-suite",
    title: "Developer Utility Suite",
    category: "Dev Tools",
    summary:
      "Fast, zero-bloat browser tools for everyday engineering workflows: Base64 encoders, IPv4 lookup tools, and deploy badge generators.",
    stack: ["React", "TypeScript", "Web Crypto", "REST"],
    href: "https://github.com/lightfighter719",
    linkLabel: "Browse Repos",
    status: "Live",
  },
  {
    id: "retro-web-simulations",
    title: "Retro Web Simulations",
    category: "Retro & Fun",
    summary:
      "Interactive nostalgic browser environments recreating classic hardware interfaces like classic iMac and PlayStation consoles.",
    stack: ["HTML/CSS", "JavaScript", "Interactive UI"],
    href: "https://github.com/lightfighter719",
    linkLabel: "See Projects",
    status: "Experiment",
  },
  {
    id: "doodle-wall",
    title: "Doodle Wall",
    category: "Retro & Fun",
    summary:
      "Lightweight anonymous drawing board where visitors can sketch quick doodles right in the browser and leave their mark on the wall.",
    stack: ["Canvas", "Web App", "Cloudflare"],
    href: "https://doodle.jessejesse.com",
    linkLabel: "doodle.jessejesse.com",
    status: "Live",
  },
  {
    id: "field-note-colorado",
    title: "Field Note: Home Base 719",
    category: "Web Apps",
    summary:
      "A short dispatch from Colorado Springs on going from IT & networking fundamentals to running jessejesse.com on Cloudflare Workers—with media served straight from Dropbox.",
    stack: ["Field Note", "Dropbox", "Colorado 719"],
    action: "field-note",
    linkLabel: "Read article",
    status: "Live",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    label: "Frontend & Frameworks",
    code: "UI",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    label: "Edge, Cloud & Hosting",
    code: "EDGE",
    items: ["Cloudflare Workers", "Cloudflare DNS", "Vercel", "Firebase", "Serverless APIs"],
  },
  {
    label: "Networking & Infrastructure",
    code: "NET",
    items: ["TCP/IP & Subnetting", "Routing & Switching", "Systems Administration", "Security Fundamentals", "Troubleshooting"],
  },
  {
    label: "Integrations & Workflow",
    code: "OPS",
    items: ["Git & GitHub", "REST APIs", "Node.js", "Dev.to Publishing", "Chrome DevTools"],
  },
];

export const BACKGROUND_MILESTONES: BackgroundMilestone[] = [
  {
    period: "Present",
    role: "Founder & Developer",
    org: "JRS Developments · jessejesse.com",
    detail:
      "Designing and shipping Next.js web applications, developer utilities, and Cloudflare Workers edge tools.",
  },
  {
    period: "Education",
    role: "Information Technology & Networking",
    org: "Colorado Technical University",
    detail:
      "Bachelor's degree and graduate-level IT coursework centered on network architecture, systems, and infrastructure.",
  },
  {
    period: "Service",
    role: "Military Veteran",
    org: "U.S. Armed Forces",
    detail:
      "Operational rigor, calm troubleshooting under pressure, and mission-focused execution carried into engineering.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "comptia-tech-plus",
    name: "CompTIA Tech+",
    shortName: "CompTIA Tech+",
    issuer: "CompTIA",
    provider: "Credly",
    badgeId: "c8de13c5-ae1d-42c3-8d2e-96cb8a0b2bc7",
    verifyUrl: "https://www.credly.com/badges/c8de13c5-ae1d-42c3-8d2e-96cb8a0b2bc7/public_url",
    imageUrl:
      "https://images.credly.com/size/340x340/images/d358c04b-d081-424f-8221-d5d63f76c144/blob",
    summary:
      "Verified foundational IT credential covering core computing concepts, infrastructure, networking, software development, data, and security fundamentals.",
  },
];

export const FEATURED_BOOK: BookItem = {
  title: "Veteran Benefits Secrets Unlocked",
  price: "$19.99",
  format: "Digital eBook · Instant Download",
  description:
    "Discover the little-known benefits and strategies that can dramatically improve your quality of life and financial security after service.",
  coverUrl:
    "https://files.stripe.com/links/MDB8YWNjdF8xUkRGRnJEeGx3Rmk1azEzfGZsX2xpdmVfbXZvVUN0c1c5Q2RFT09SdHlRa0RaNGx000nv54m107",
  checkoutUrl: "https://buy.stripe.com/bJe3cvaJC57b0xGfmLfw40f",
};

export const FIELD_NOTE: FieldNoteItem = {
  title: "Home Base 719: From Home Lab to the Edge",
  eyebrow: "Field Note · Colorado Springs",
  readTime: "2 min read",
  fileName: "IMG_0285.JPG",
  fileSize: "376 KB",
  imageUrl:
    "https://www.dropbox.com/scl/fi/u8vtzmaqs6oop7whaft80/IMG_0285.JPG?rlkey=dcs4vbywvtfydfrlsgycc6179&st=5pobpa6b&raw=1",
  dropboxUrl:
    "https://www.dropbox.com/scl/fi/u8vtzmaqs6oop7whaft80/IMG_0285.JPG?rlkey=dcs4vbywvtfydfrlsgycc6179&st=5pobpa6b&dl=0",
  paragraphs: [
    "Most of the tools and experiments across jessejesse.com start right here at home in Colorado Springs—usually late at night after tinkering with networking gear, testing a new Cloudflare Worker idea, or simplifying a workflow I got tired of doing manually.",
    "Coming from military service and IT infrastructure work taught me to value systems with fewer moving parts. This site itself runs on Next.js via vinext on Cloudflare Workers, pairing Workers KV for the guestbook, a Service Binding to my GitHub search Worker, and direct Dropbox links for lightweight personal media.",
    "Whether it's a CIDR calculator, an anonymous doodle wall, or a quick edge API, the goal stays the same: keep it fast, keep it useful, and keep shipping.",
  ],
};
