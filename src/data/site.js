/* ==========================================================================
   SINGLE SOURCE OF TRUTH
   Every text, link, number, image path and section toggle of the website lives here.
   The future dashboard only needs to read/write this one object.
   Images: put the files in /public/images (paths below). A missing image shows a clean placeholder.
   ========================================================================== */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  lang: "en",
  dir: "ltr",
  locale: "en_US",
  name: "Mariam Nagy",
  role: "Content Manager & Content Strategist",
  title: "Mariam Nagy | Content Manager & Content Strategist",
  description:
    "Mariam Nagy is a Content Manager and Content Strategist who turns ideas into content with a purpose: content strategy, campaigns, scripts, copywriting and creative direction for brands.",
  keywords: [
    "content strategist",
    "content manager",
    "content strategy",
    "social media content",
    "scriptwriting",
    "copywriting",
    "content calendar",
    "campaign development",
    "Mariam Nagy",
  ],
  themeColor: "#5b3a24",
  ogImage: "/og.jpg",
  copyright: "© 2026 Mariam Nagy",
};

export const CONTACT = {
  whatsapp: "https://wa.me/mariiam.nagy", // WhatsApp link
  email: "her-email@example.com", // TODO
  drive: "https://drive.google.com/", // TODO: link to the folder with all her work
};

// Order here = order on the page. Set `on: false` to hide a section.
// icon: facebook | instagram | tiktok | youtube | x | linkedin | snapchat | link
export const SOCIALS = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/" }, // TODO
  { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" }, // TODO
  { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/" }, // TODO
];

export const SECTIONS = [
  { id: "hero", on: true },
  { id: "brands", on: true },
  { id: "companies", on: true },
  { id: "about", on: true },
  { id: "certs", on: true },
  { id: "work", on: true },
  { id: "services", on: true },
  { id: "path", on: true },
  { id: "proof", on: true },
  { id: "strategy", on: true },
  { id: "writing", on: true },
  { id: "process", on: true },
  { id: "contact", on: true },
];

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "My Path", href: "#path" },
  { label: "Results", href: "#proof" },
  { label: "Strategy", href: "#strategy" },
  { label: "Writing", href: "#writing" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  image: "/images/hero.webp",
  alt: "Portrait of Mariam Nagy at sunset by the sea",
  title: "I turn ideas into content with a purpose.",
  text: "Content plans, campaigns, scripts and creative direction for brands.",
  primary: { label: "See my work", href: "#work" },
  secondary: {
    label: "Message me",
    text: "Hi Mariam, I'd like to work with you.",
  },
  // icon: compass | pen | doc | mega | calendar
  quick: [
    { label: "Strategy", icon: "compass", href: "#strategy" },
    { label: "Copy", icon: "pen", href: "#writing" },
    { label: "Scripts", icon: "doc", href: "#writing" },
    { label: "Campaigns", icon: "mega", href: "#work" },
    { label: "Plans", icon: "calendar", href: "#strategy" },
  ],
};

export const BRANDS = {
  label: "Trusted by brands I worked with",
  // logo: round logo in /public/images/brands (optional, empty circle until you add it)
  items: [
    { name: "Brand 1", logo: "/images/brands/1.webp" },
    { name: "Brand 2", logo: "/images/brands/2.webp" },
    { name: "Brand 3", logo: "/images/brands/3.webp" },
    { name: "Brand 4", logo: "/images/brands/4.webp" },
    { name: "Brand 5", logo: "/images/brands/5.webp" },
    { name: "Brand 6", logo: "/images/brands/6.webp" },
    { name: "Brand 7", logo: "/images/brands/7.webp" },
    { name: "Brand 8", logo: "/images/brands/8.webp" },
  ],
};
export const COMPANIES = {
  // each group = one company + the logos of its clients. Write *word* in the label to make it italic
  groups: [
    {
      label: "Selected Clients at *Company 1*",
      items: [
        { name: "Client 1", logo: "/images/companies/1.webp" },
        { name: "Client 2", logo: "/images/companies/2.webp" },
        { name: "Client 3", logo: "/images/companies/3.webp" },
        { name: "Client 4", logo: "/images/companies/4.webp" },
        { name: "Client 5", logo: "/images/companies/5.webp" },
      ],
    },
  ],
};
export const ABOUT = {
  title: "About me",
  image: "/images/about.webp",
  alt: "Mariam Nagy",
  text: "I'm Mariam Nagy, a Content Strategist & Creative Lead turning ideas into purposeful content—from strategy and scripts to full brand campaigns.",
  quote:
    "“Great content should have a purpose, tell a story, and create impact.”",
  // tone: brown | wine
  stats: [
    { value: "Lead", label: "Content Manager", tone: "brown" },
    { value: "4+ Yrs", label: "Experience", tone: "wine" },
    { value: "30+", label: "Campaigns", tone: "brown" },
  ],
};
export const CERTS = {
  eyebrow: "PROFESSIONAL DEVELOPMENT",
  title: "Certifications",
  text: "Professional learning, proven knowledge.",
  button: "View Certificate",
  // image: the certificate picture · alt: short description (SEO) · href: link to the original certificate (optional, the button is hidden when empty)
  items: [
    {
      image: "/images/certs/1.webp",
      alt: "Certificate of completion",
      href: "",
    },
  ],
};
export const WORK = {
  title: "My work",
  hint: "tap any card to preview",
  initial: 6, // works shown before "Show more"
  more: "Show more",
  less: "Show less",
  aboutBtn: "About Campaign",
  aboutEyebrow: "CAMPAIGN OVERVIEW",
  aboutTitle: "About Campaign",
  allLabel: "All", // text of the first filter chip
  filters: [
    {
      id: "strategy",
      label: "Strategy",
      subs: [
        { id: "brand", label: "Brand" },
        { id: "audience", label: "Audience" },
      ],
    },
    { id: "calendars", label: "Calendars", subs: [] },
    {
      id: "scripts",
      label: "Scripts",
      subs: [
        { id: "reels", label: "Reels" },
        { id: "captions", label: "Captions" },
      ],
    },
    { id: "campaigns", label: "Campaigns", subs: [] },
  ],
  // type: image | video · cover: the image (or the video's thumbnail) · video: mp4 to play in the preview (optional) · href: external link (optional)
  items: [
    {
      id: "w1",
      cat: "strategy",
      label: "STRATEGY",
      title: "Brand Content Strategy",
      type: "image",
      cover: "/images/works/1.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
    {
      id: "w2",
      cat: "calendars",
      label: "CALENDARS",
      title: "Monthly Content Calendar",
      type: "image",
      cover: "/images/works/2.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
    {
      id: "w3",
      cat: "scripts",
      label: "SCRIPTS",
      title: "Reel Script Series",
      type: "image",
      cover: "/images/works/3.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
    {
      id: "w4",
      cat: "campaigns",
      label: "CAMPAIGNS",
      title: "Launch Campaign Concept",
      type: "image",
      cover: "/images/works/4.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
    {
      id: "w5",
      cat: "strategy",
      label: "STRATEGY",
      title: "Audience Research Report",
      type: "image",
      cover: "/images/works/5.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
    {
      id: "w6",
      cat: "scripts",
      label: "SCRIPTS",
      title: "Caption Bank",
      type: "image",
      cover: "/images/works/6.webp",
      video: "",
      text: "",
      ratio: "",
      href: "",
      details: [
        {
          icon: "target",
          label: "Campaign Objective",
          value:
            "Address key student pain points, provide practical advice, and strengthen the brand's connection with the audience.",
        },
        {
          icon: "layers",
          label: "Campaign Type",
          value: "Educational Awareness Campaign",
        },
        {
          icon: "clapper",
          label: "Execution & Deliverables",
          value:
            "Campaign Concept & Key Messages\nScriptwriting\nVisual Direction & Design Supervision",
        },
      ],
    },
  ],
};

export const SERVICES = {
  eyebrow: "WHAT I DO",
  title: "Services",
  text: "Everything your brand needs to show up with a clear idea, a steady plan and content people want to follow.",
  // paper: white | sand | cream · tape: gold | pink
  items: [
    { title: "Content Strategy", paper: "white", tape: "gold" },
    { title: "Content Planning", paper: "sand", tape: "pink" },
    { title: "Campaign Development", paper: "cream", tape: "gold" },
    { title: "Content Concepts", paper: "sand", tape: "gold" },
    { title: "Audience Research", paper: "white", tape: "pink" },
    { title: "Content Calendars", paper: "cream", tape: "gold" },
  ],
};

export const PATH = {
  eyebrow: "EXPERIENCE",
  title: "My Path",
  current: "CURRENT", // the last item is shown as the current role
  items: [
    "Social Media Moderator",
    "Account Manager",
    "Content Creator",
    "Content Team Leader",
    "Content Manager",
    "General Manager",
  ],
};

export const PROOF = {
  eyebrow: "PROOF",
  title: "Clients & Impact",
  stamp: "ORGANIC",
  sub: "real organic reach, no paid ads",
  // sample numbers: replace with her real results. shots: screenshots of the analytics (optional)
  tabs: [
    {
      id: "facebook",
      label: "Facebook",
      stats: [
        { value: "823K", unit: "views", note: "35.2K eng." },
        { value: "2.3M", unit: "views", note: "91.7K eng." },
        { value: "1.2M", unit: "views", note: "2.4K follows" },
      ],
      shots: [
        {
          image: "/images/proof/fb-1.webp",
          alt: "Facebook insights screenshot 1",
        },
        {
          image: "/images/proof/fb-2.webp",
          alt: "Facebook insights screenshot 2",
        },
        {
          image: "/images/proof/fb-3.webp",
          alt: "Facebook insights screenshot 3",
        },
      ],
    },
    {
      id: "youtube",
      label: "YouTube",
      stats: [
        { value: "412K", unit: "views", note: "18.6K eng." },
        { value: "1.1M", unit: "views", note: "42.3K eng." },
        { value: "640K", unit: "views", note: "5.1K subs" },
      ],
      shots: [
        {
          image: "/images/proof/yt-1.webp",
          alt: "YouTube analytics screenshot 1",
        },
        {
          image: "/images/proof/yt-2.webp",
          alt: "YouTube analytics screenshot 2",
        },
        {
          image: "/images/proof/yt-3.webp",
          alt: "YouTube analytics screenshot 3",
        },
      ],
    },
  ],
};

export const STRATEGY = {
  eyebrow: "STRATEGY",
  title: "Content strategy",
  plan: {
    title: "Campaign plan: new term launch",
    status: "DRAFT",
    rows: [
      { k: "GOAL", v: "Build awareness before the launch event." },
      { k: "ACTIONS", v: "Educational posts, reels & story Q&As." },
      { k: "FOLLOW-UP", v: "Track saves and bio-link registrations." },
    ],
  },
  // dot: wine | gold | clay | brown | gray
  week: [
    { day: "MON", label: "Post", dot: "wine" },
    { day: "TUE", label: "Story", dot: "gold" },
    { day: "WED", label: "Reel", dot: "clay" },
    { day: "THU", label: "Post", dot: "wine" },
    { day: "FRI", label: "Poll", dot: "brown" },
    { day: "SAT", label: "Slide", dot: "gold" },
    { day: "SUN", label: "Rest", dot: "gray" },
  ],
};

export const WRITING = {
  eyebrow: "WRITING",
  title: "Scripts and copywriting",
  script: {
    label: "REEL SCRIPT, 0:30",
    // tone: wine | gold | brown
    lines: [
      {
        time: "0:00-0:03",
        kind: "HOOK",
        text: "“Stop scrolling, this one is for you.”",
        tone: "wine",
      },
      {
        time: "0:03-0:22",
        kind: "BODY",
        text: "“Three quick points, one clear idea.”",
        tone: "gold",
      },
      {
        time: "0:22-0:30",
        kind: "CTA",
        text: "“Save it and send it to a friend.”",
        tone: "brown",
      },
    ],
  },
  caption: {
    badge: "CAPTION EXAMPLE",
    text: "Clear value in the first line, built for parents and students to save and share.",
  },
  points: [
    { left: "Hook-first writing", right: "every script" },
    { left: "Tone of voice", right: "per brand" },
    { left: "Captions", right: "per platform" },
    { left: "Delivery", right: "on schedule" },
  ],
};

export const PROCESS = {
  eyebrow: "PROCESS",
  title: "How we'll work together",
  steps: [
    { lead: "You share the vision", text: "Tell me about the brand and goal." },
    {
      lead: "I plan the content",
      text: "Strategy, calendar and creative direction.",
    },
    {
      lead: "I write and direct",
      text: "Scripts, captions and concepts for review.",
    },
    { lead: "I deliver on time", text: "Every piece arrives on schedule." },
  ],
};

export const CTA = {
  eyebrow: "CONTACT",
  title: "Let's make something worth sharing.",
  text: "Available for content strategy roles, campaigns and collaborations.",
  whatsapp: "Message me on WhatsApp",
  drive: "View all my work on Google Drive",
};

export const ROBOT = {
  image: "",
  bubble: "Want to know more about me?",
  hint: "tap me!",
  title: "What would you like to know?",
  items: [
    { label: "Who I am", text: "A quick intro and my numbers", href: "#about" },
    { label: "My work", text: "Strategies, calendars, scripts", href: "#work" },
    {
      label: "Services",
      text: "What I can do for your brand",
      href: "#services",
    },
    { label: "My path", text: "Where I started and where I am", href: "#path" },
    { label: "Results", text: "Real organic reach", href: "#proof" },
    {
      label: "Let's talk",
      text: "Message me on WhatsApp or email",
      href: "#contact",
    },
  ],
};

export const FOOTER = { text: SITE.copyright };
// custom icon images (empty = the built-in icon). Keys are the icon names used across the site
export const ICONS = {
  whatsapp: "",
  mail: "",
  drive: "",
  arrow: "",
  menu: "",
  close: "",
  play: "",
};
export const DEFAULTS = { SITE, CONTACT, SOCIALS, SECTIONS, NAV, HERO, BRANDS, COMPANIES, ABOUT, CERTS, WORK, SERVICES, PATH, PROOF, STRATEGY, WRITING, PROCESS, CTA, ROBOT, FOOTER, ICONS };
