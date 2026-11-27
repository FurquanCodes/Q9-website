export interface CultureItem {
  id: string;
  title: string;
  description: string;
  iconName: "ShieldCheck" | "Award" | "Users" | "GraduationCap";
}

export const cultureContent = {
  hero: {
    eyebrow: "Our Culture",
    title: "Our Culture",
    subtitle:
      "Strong software comes from people who are trusted, respected, and given room to grow through merit.",
  },
  pillarsSection: {
    eyebrow: "Workplace Pillars",
    title: "How we work together",
  },
  items: [
    {
      id: "trust-and-ownership",
      title: "Trust and Ownership",
      description:
        "We encourage team members to take responsibility, contribute ideas, make informed decisions, and own their outcomes.",
      iconName: "ShieldCheck",
    },
    {
      id: "growth-through-merit",
      title: "Growth Through Merit",
      description:
        "Opportunities for advancement are earned through effort, capability, and results—supported by fairness and equal opportunity.",
      iconName: "Award",
    },
    {
      id: "respect-for-everyone",
      title: "Respect for Everyone",
      description:
        "Every role contributes to the software we ship. Different perspectives are heard and people feel comfortable sharing ideas.",
      iconName: "Users",
    },
    {
      id: "learning-and-development",
      title: "Learning and Development",
      description:
        "We encourage curiosity, knowledge-sharing, and continuous improvement so our people grow alongside the technology.",
      iconName: "GraduationCap",
    },
  ] as CultureItem[],
  closing: {
    title: "Built on ownership & mutual respect",
    description:
      "A workplace where engineers and partners develop their capabilities and grow through opportunity and merit.",
    buttonText: "Get in touch",
    buttonHref: "/contact",
  },
  ctaBanner: {
    headline: "Simpler Tomorrow",
    paragraph:
      "Building a workplace where people and partners can develop their capabilities, contribute meaningfully, and grow through opportunity and merit.",
    buttonText: "Get in touch",
    buttonHref: "/contact",
  },
} as const;
