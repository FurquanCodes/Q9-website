export type OrbitRing = "inner" | "outer";

export interface EcosystemApp {
  id: string;
  name: string;
  shortName: string;
  category: "Photography" | "Productivity" | "Utilities";
  tagline: string;
  rating: string;
  installs: string;
  playStoreUrl: string;
  /** WebP icon path under /public/apps/<name>.webp */
  icon: string;
  orbit: OrbitRing;
  /** Fallback gradient tile styling used until or if an icon file is unavailable */
  gradient: string;
  accentHex: string;
}

export const ECOSYSTEM_SECTION_COPY = {
  title: "Our Published App Ecosystem",
  subtitle:
    "Native mobile apps crafted across photography, productivity, and everyday utilities.",
  stageAlt:
    "Q9 Technologies glass monogram centerpiece resting on a glowing golden podium with an orbital ring",
  ctaHint: "View on Play Store",
  mobileSwipeLabel: "Swipe to explore all 8 published apps",
} as const;

/**
 * Typed array of published Q9T Technologies apps displayed in AppOrbit.
 * Edit items, ratings, installs, icons, or Play Store URLs directly here.
 */
export const apps: EcosystemApp[] = [
  // Inner Orbit (4 Apps)
  {
    id: "sldr",
    name: "SLDR Photo Collage",
    shortName: "SLDR",
    category: "Photography",
    tagline: "Seamless photo collages, grids & carousels",
    rating: "4.8",
    installs: "10K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sldr.photo.collage.carousel",
    icon: "/apps/sldr.webp",
    orbit: "inner",
    gradient: "from-[#F77F00] via-[#FF9F1C] to-[#F59E0B]",
    accentHex: "#F77F00",
  },
  {
    id: "ai-translator",
    name: "AI Translator",
    shortName: "AI Translator",
    category: "Productivity",
    tagline: "Real-time text, voice & camera translation",
    rating: "4.9",
    installs: "50K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.translator.keyboard.translate.all.langugaes",
    icon: "/apps/ai-translator.webp",
    orbit: "inner",
    gradient: "from-[#0EA5E9] via-[#2563EB] to-[#1D4ED8]",
    accentHex: "#2563EB",
  },
  {
    id: "miplay",
    name: "MiPlay 4K",
    shortName: "MiPlay 4K",
    category: "Utilities",
    tagline: "Ultra-HD 4K all-format video stream engine",
    rating: "4.7",
    installs: "25K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.videoplayer.playall.player",
    icon: "/apps/miplay.webp",
    orbit: "inner",
    gradient: "from-[#F59E0B] via-[#EA580C] to-[#DC2626]",
    accentHex: "#EA580C",
  },
  {
    id: "flybot",
    name: "Flybot Live Radar",
    shortName: "Flybot",
    category: "Utilities",
    tagline: "Real-time global aviation & flight telemetry",
    rating: "4.7",
    installs: "10K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.flybot.flight.tracker.live",
    icon: "/apps/flybot.webp",
    orbit: "inner",
    gradient: "from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]",
    accentHex: "#0284C7",
  },

  // Outer Orbit (4 Apps)
  {
    id: "recoverit",
    name: "Recoverit Recovery",
    shortName: "Recoverit",
    category: "Utilities",
    tagline: "Deep device scan & lost media retrieval",
    rating: "4.6",
    installs: "50K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.datarecovery.datamanage.cleanup",
    icon: "/apps/recoverit.webp",
    orbit: "outer",
    gradient: "from-[#10B981] via-[#059669] to-[#047857]",
    accentHex: "#059669",
  },
  {
    id: "cam-trace",
    name: "Cam Trace AR",
    shortName: "Cam Trace AR",
    category: "Photography",
    tagline: "AR camera projection for sketching on paper",
    rating: "4.8",
    installs: "15K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ar.drawing.sketch.trace",
    icon: "/apps/cam-trace.webp",
    orbit: "outer",
    gradient: "from-[#F97316] via-[#F77F00] to-[#FBBF24]",
    accentHex: "#F97316",
  },
  {
    id: "docket",
    name: "Docket To-Do",
    shortName: "Docket",
    category: "Productivity",
    tagline: "Distraction-free tasks & daily reminders",
    rating: "4.8",
    installs: "10K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.todolist.tasks.planner",
    icon: "/apps/docket.webp",
    orbit: "outer",
    gradient: "from-[#FB923C] via-[#F77F00] to-[#C2410C]",
    accentHex: "#F77F00",
  },
  {
    id: "flik-screen",
    name: "Flik Screen",
    shortName: "Flik Screen",
    category: "Utilities",
    tagline: "Zero-latency wireless mirroring to Smart TVs",
    rating: "4.7",
    installs: "20K+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.casting.mirror.screenmirroring",
    icon: "/apps/flik-screen.webp",
    orbit: "outer",
    gradient: "from-[#14B8A6] via-[#0D9488] to-[#0F766E]",
    accentHex: "#0D9488",
  },
];

