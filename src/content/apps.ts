export interface ProductItem {
  id: string;
  name: string;
  category: "Photography" | "Productivity" | "Utilities";
  status: "Private Beta" | "Active Engineering" | "In Development";
  tagline: string;
  description: string;
  platforms: ("iOS" | "Android")[];
  highlights: string[];
}

export const productsList: ProductItem[] = [
  {
    id: "lumina-raw",
    name: "Lumina RAW Studio",
    category: "Photography",
    status: "Active Engineering",
    tagline: "Pro Mobile Camera & Clean Photo Editing",
    description:
      "A fast, tactile mobile camera built for everyday photography. Full manual shutter and exposure controls, quick color presets, and clean high-resolution capture without lag.",
    platforms: ["iOS", "Android"],
    highlights: [
      "Hardware-accelerated rendering on Metal & Vulkan",
      "Manual ISO, shutter speed, and focus controls",
      "Lossless RAW and high-resolution export",
      "Fast, clutter-free viewfinder interface",
    ],
  },
  {
    id: "flowstate-tasks",
    name: "FlowState Workspace",
    category: "Productivity",
    status: "Private Beta",
    tagline: "Distraction-Free Daily Sprints & Task Flow",
    description:
      "A lightweight personal productivity tool designed to reduce mental clutter. Fast gesture capture, reliable offline storage, and simple daily focus timers.",
    platforms: ["iOS", "Android"],
    highlights: [
      "Instant offline task capture with SQLite persistence",
      "Distraction-free focus timer with calm ambient sounds",
      "Clean gestures without multi-layered menus",
      "Private and encrypted device sync",
    ],
  },
  {
    id: "omnitool-utility",
    name: "OmniTool System Suite",
    category: "Utilities",
    status: "Active Engineering",
    tagline: "High-Performance Everyday Pocket Utilities",
    description:
      "A consolidated suite of lightweight, essential utilities including multi-unit conversions, rapid document inspection, and clean offline calculations.",
    platforms: ["iOS", "Android"],
    highlights: [
      "Featherweight app size under 20MB",
      "Instant launch time with zero startup delay",
      "Full offline functionality without internet required",
      "Strict privacy: zero tracking SDKs or ads",
    ],
  },
  {
    id: "cleanpulse-monitor",
    name: "CleanPulse Monitor",
    category: "Utilities",
    status: "In Development",
    tagline: "Device Health & Storage Optimizer",
    description:
      "A straightforward mobile utility that helps users clear cached clutter, monitor battery health trends, and keep their phone running smoothly.",
    platforms: ["Android", "iOS"],
    highlights: [
      "One-tap orphan cache and storage cleanup",
      "Battery charge cycle and health monitoring",
      "Duplicate file and media detection",
      "All analysis processed securely on-device",
    ],
  },
];

export const productsContent = {
  hero: {
    eyebrow: "Our Products",
    title: "Applications & Products",
    subtitle:
      "Explore mobile applications engineered to solve everyday problems with speed, simplicity, and respect for your time.",
  },
  filters: [
    { id: "all", label: "All Products" },
    { id: "photography", label: "Photography" },
    { id: "productivity", label: "Productivity" },
    { id: "utilities", label: "Utilities" },
  ],
} as const;
