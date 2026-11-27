export interface WhatWeBuildCard {
  id: string;
  category: string;
  description: string;
  iconName: "Camera" | "CheckSquare" | "Wrench" | "LayoutGrid";
}

export interface StudioCredential {
  id: string;
  label: string;
  title: string;
  detail: string;
}

export interface FactItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export const homeContent = {
  hero: {
    eyebrow: "Mobile Software Studio",
    headline: "Great People Building Useful Apps",
    subheadline:
      "We design and engineer native iOS and Android apps that people rely on every day — simple, fast, and built without digital clutter.",
    introParagraph:
      "We craft native iOS and Android applications that make everyday tasks simpler, smoother, and distraction-free.",
    primaryCta: "Work with us",
    secondaryCta: "Explore our apps",
    backgroundLight: "/hero/light.webp",
    backgroundDark: "/hero/dark.webp",
  },
  credentials: [
    {
      id: "focus",
      label: "Focus",
      title: "Native Mobile",
      detail: "Handcrafted in Swift and Kotlin for genuine device speed",
    },
    {
      id: "inhouse",
      label: "Craft",
      title: "100% In-House",
      detail: "Zero outsourcing. Every screen and backend built by our team",
    },
    {
      id: "privacy",
      label: "Integrity",
      title: "Privacy First",
      detail: "Clean architecture without third-party tracking or digital bloat",
    },
    {
      id: "collaboration",
      label: "Access",
      title: "Direct Collaboration",
      detail: "Direct communication with the engineers building your software",
    },
  ] as StudioCredential[],
  facts: [
    {
      id: "platforms",
      value: 2,
      label: "Platforms",
      sublabel: "Android and iOS",
    },
    {
      id: "approach-steps",
      value: 4,
      label: "Approach Steps",
      sublabel: "Steps in our approach",
    },
    {
      id: "core-values",
      value: 6,
      label: "Core Values",
      sublabel: "Guiding principles",
    },
  ] as FactItem[],
  founderNote: {
    quote:
      "We build with a simple rule: never ship an app you wouldn't gladly put on your own phone. The world doesn't need another app with ten menus and push notifications every hour. We build software that gets straight to the point, works reliably offline, and respects the person holding the device.",
    author: "Nadir Abbas",
    role: "CEO & Co-founder",
    avatarUrl: "/images/team/nadir-abbas.jpg",
    linkedin: "https://www.linkedin.com/in/nadir-abbas-942176313/",
  },
  whatWeBuild: {
    eyebrow: "What we build",
    title: "Practical Mobile Applications",
    subtitle:
      "We focus on everyday categories where simple design and fast native code make a genuine difference in daily life.",
    cards: [
      {
        id: "photography",
        category: "Photography",
        description: "Fast, responsive camera and photo tools built for real moments.",
        iconName: "Camera",
      },
      {
        id: "productivity",
        category: "Productivity",
        description: "Distraction-free tools that help you finish tasks and move on.",
        iconName: "CheckSquare",
      },
      {
        id: "utilities",
        category: "Daily Utilities",
        description: "Reliable mobile utilities that solve specific problems offline.",
        iconName: "Wrench",
      },
      {
        id: "more-apps",
        category: "Industry Apps",
        description: "Co-developed mobile solutions for specialized client needs.",
        iconName: "LayoutGrid",
      },
    ] as WhatWeBuildCard[],
  },
  approachPreview: {
    eyebrow: "Our approach",
    title: "How We Build Applications",
    subtitle:
      "A disciplined, human-centered engineering approach from first prototype to everyday release.",
    ctaText: "See how we work",
    ctaHref: "/approach",
  },
  ctaBanner: {
    eyebrow: "Start Your Project",
    headline: "Simpler Tomorrow",
    paragraph:
      "Have an app idea or need native iOS and Android engineering? Let's connect and build something people will actually use.",
    buttonText: "Get in touch",
    buttonHref: "/contact",
    secondaryButtonText: "Explore Published Apps",
    secondaryButtonHref: "/products",
    trustItems: [
      {
        id: "direct-founder",
        label: "Direct Founder Access",
        iconName: "Users" as const,
      },
      {
        id: "native-platforms",
        label: "Swift & Kotlin Native",
        iconName: "Smartphone" as const,
      },
      {
        id: "in-house-team",
        label: "100% In-House Engineering",
        iconName: "ShieldCheck" as const,
      },
    ],
  },
  contactPreview: {
    eyebrow: "Get in Touch",
    title: "Let's Talk About Your Next App",
    subtitle:
      "We are always open to discussing new ideas, co-development partnerships, and client roadmaps.",
    ctaText: "Contact our studio",
    ctaHref: "/contact",
  },
} as const;
