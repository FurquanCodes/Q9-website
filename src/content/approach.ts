export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const approachContent = {
  hero: {
    eyebrow: "Our Approach",
    title: "Our Approach",
    subtitle:
      "From identifying an everyday friction to refining every release through real user feedback.",
  },
  processSection: {
    eyebrow: "Workflow",
    title: "How we work",
    subtitle:
      "Four connected stages guide every application from initial problem discovery through ongoing updates.",
  },
  steps: [
    {
      step: "01",
      title: "Understand the Need",
      description:
        "We begin by identifying the problem a product is intended to solve. Understanding the user helps us focus on features that provide genuine value.",
      deliverable: "Problem definition & user need discovery",
    },
    {
      step: "02",
      title: "Build with Purpose",
      description:
        "We prioritize functionality, clarity, and ease of use. Our goal is to develop applications that feel straightforward and useful rather than unnecessarily complicated.",
      deliverable: "Purposeful architecture & ergonomic UI",
    },
    {
      step: "03",
      title: "Learn Through Feedback",
      description:
        "We evaluate how our products perform, listen to user feedback, and look for opportunities to improve the experience.",
      deliverable: "Real user feedback & usage insights",
    },
    {
      step: "04",
      title: "Improve Continuously",
      description:
        "We believe meaningful products evolve over time. Testing, learning, and refinement help us make better decisions with every release.",
      deliverable: "Testing, refinement & continuous updates",
    },
  ] as ApproachStep[],
  callout: {
    eyebrow: "Lifecycle Assurance",
    statement:
      "We see app development as an ongoing process rather than a one-time delivery—guided by usability, reliability, and changing user expectations.",
    primaryCta: "Start a conversation",
    secondaryCta: "Explore our apps",
  },
  ctaBanner: {
    headline: "Simpler Tomorrow",
    paragraph:
      "At Q9 Technologies, we see every product as an opportunity to understand users better, solve a meaningful problem, and create something useful.",
    buttonText: "Get in touch",
    buttonHref: "/contact",
  },
} as const;
