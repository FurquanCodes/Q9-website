export interface ProductItem {
  id: string;
  name: string;
  category: "Photography" | "Productivity" | "Utilities";
  tagline: string;
  description: string;
  icon: string;
  playUrl: string;
  platforms: string[];
  highlights: string[];
  badge?: string;
}

export const productsList: ProductItem[] = [
  {
    id: "sldr",
    name: "SLDR: Photo Collage Maker",
    category: "Photography",
    tagline: "Collages, Grids & Seamless Carousels",
    description:
      "A purpose-built visual editor with customizable photo grids, aesthetic frame styles, stickers, and seamless swipeable carousel layouts for mobile creators.",
    icon: "/images/apps/sldr.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.sldr.photo.collage.carousel",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Seamless Instagram carousel post creator",
      "100+ original layout grids and border frames",
      "High-resolution photo and canvas export",
    ],
    badge: "10K+ Downloads",
  },
  {
    id: "recoverit",
    name: "Recoverit: Photo-Data Recovery",
    category: "Utilities",
    tagline: "Deep Device Scan & Lost Media Retrieval",
    description:
      "Advanced file recovery utility engineered to safely scan internal memory and SD cards to recover deleted photos, videos, and documents without root access.",
    icon: "/images/apps/recoverit.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.datarecovery.datamanage.cleanup",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Deep disk scan algorithm for lost photos & videos",
      "Preview recoverable media before final restore",
      "Safe and private on-device processing",
    ],
  },
  {
    id: "ai-translator",
    name: "AI Translator: All Languages",
    category: "Productivity",
    tagline: "Real-Time Text, Voice & Camera Translation",
    description:
      "All-in-one multilingual translation assistant supporting voice conversation mode, real-time keyboard typing translation, and optical camera text recognition.",
    icon: "/images/apps/ai-translator.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.translator.keyboard.translate.all.langugaes",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Instant speech-to-speech voice conversations",
      "Camera OCR photo translator for menus & signs",
      "Smart translation keyboard for messaging",
    ],
  },
  {
    id: "miplay",
    name: "All Format VideoPlayer: MiPlay",
    category: "Utilities",
    tagline: "Ultra-HD 4K Video Player & Stream Engine",
    description:
      "Lightweight, high-performance multimedia player supporting all major codecs (MKV, MP4, M4V, AVI, MOV), background audio playback, and floating window mode.",
    icon: "/images/apps/miplay.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.videoplayer.playall.player",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Lossless 4K Ultra-HD playback support",
      "Intuitive swipe controls for volume & brightness",
      "Floating picture-in-picture (PiP) window",
    ],
  },
  {
    id: "gps-go",
    name: "GPS GO: Tracking & Navigation",
    category: "Utilities",
    tagline: "Accurate Route Planning & Real-Time GPS",
    description:
      "Dependable turn-by-turn navigation tool with live traffic updates, accurate digital compass, digital speedometer, and offline location bookmarking.",
    icon: "/images/apps/gps-go.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.gps.go.map.navigation",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Real-time GPS routing with traffic detection",
      "Built-in heads-up speedometer & compass",
      "Quick location sharing & route history",
    ],
  },
  {
    id: "flik-screen",
    name: "Flik Screen: Mirroring & Cast",
    category: "Utilities",
    tagline: "Zero-Latency Screen Mirroring to Smart TVs",
    description:
      "Fast wireless display casting utility for sharing your phone's screen, presentations, photos, mobile games, and streaming videos to any smart TV or PC monitor.",
    icon: "/images/apps/flik-screen.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.casting.mirror.screenmirroring",
    platforms: ["Android", "Google Play"],
    highlights: [
      "One-tap Wi-Fi connection with auto-detection",
      "Lag-free casting for gaming and presentations",
      "Compatible with Roku, Chromecast, FireTV & DLNA",
    ],
  },
  {
    id: "play-all",
    name: "Play All: All Format Player",
    category: "Utilities",
    tagline: "Universal Audio & Video Media Center",
    description:
      "Comprehensive media playback tool equipped with bass boost equalizer presets, sleep timers, custom playlists, and seamless folder organization.",
    icon: "/images/apps/play-all.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.player.downloader.playme",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Built-in powerful multi-band equalizer",
      "Folder-based music and video library view",
      "Custom playlist creation with background play",
    ],
  },
  {
    id: "flybot",
    name: "Flybot - Live Flight Tracker",
    category: "Utilities",
    tagline: "Real-Time Global Aviation & Flight Radar",
    description:
      "Global flight tracking radar application providing live flight routes, accurate arrival/departure estimates, airport delay notices, and aircraft telemetry.",
    icon: "/images/apps/flybot.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.flybot.flight.tracker.live",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Live worldwide flight tracking on visual map",
      "Real-time gate and terminal departure alerts",
      "Search by flight number, route, or airline",
    ],
  },
  {
    id: "files-manager",
    name: "Files: File Manager & Cleaner",
    category: "Utilities",
    tagline: "Smart Storage Explorer & Cache Cleanup",
    description:
      "Compact, clutter-free file explorer designed to categorize documents, locate hidden large files, clean unnecessary app cache, and free up valuable storage.",
    icon: "/images/apps/files-manager.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.file.manager.save.folder",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Visual storage analysis & large file locator",
      "Categorized document, audio & download view",
      "Safe junk and cached file cleaner",
    ],
  },
  {
    id: "cam-trace",
    name: "Cam Trace: AR Draw and Trace",
    category: "Photography",
    tagline: "Augmented Reality Sketching on Real Paper",
    description:
      "Creative AR drawing assistant that projects image outlines through your smartphone camera onto real paper, allowing anyone to sketch and trace effortlessly.",
    icon: "/images/apps/cam-trace.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.ar.drawing.sketch.trace",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Real-time AR camera projection with opacity control",
      "Curated sketch libraries: anime, portraits, nature",
      "Built-in flashlight and lock drawing canvas",
    ],
  },
  {
    id: "docket",
    name: "Docket: To-Do List & Reminders",
    category: "Productivity",
    tagline: "Minimalist Task Planner & Habit Checklists",
    description:
      "Distraction-free personal task management tool designed for fast agenda creation, recurring daily reminders, priority tags, and clean checklists.",
    icon: "/images/apps/docket.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.todolist.tasks.planner",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Instant task creation with priority color tags",
      "Flexible recurring daily and weekly reminders",
      "100% offline functionality with zero clutter",
    ],
  },
  {
    id: "expense-manager",
    name: "Expense Manager - Money Tracker",
    category: "Productivity",
    tagline: "Personal Budget Planner & Cash Flow Log",
    description:
      "Private financial logging utility to track everyday expenses, categorize income streams, inspect monthly spending trends, and maintain budgeting discipline.",
    icon: "/images/apps/expense-manager.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.expense.expensemanager.moneymanager",
    platforms: ["Android", "Google Play"],
    highlights: [
      "Quick 3-second daily expense and income logging",
      "Visual monthly budget pie charts & category trends",
      "100% offline and private local ledger",
    ],
  },
];

export const productsContent = {
  hero: {
    eyebrow: "Google Play Portfolio",
    title: "Applications & Products",
    subtitle:
      "Explore our real live applications published on the Google Play Store across photography, productivity, and essential daily utilities.",
  },
  developerUrl: "https://play.google.com/store/apps/dev?id=6609088483229624636&hl=en",
  filters: [
    { id: "All", label: "All Products" },
    { id: "Photography", label: "Photography" },
    { id: "Productivity", label: "Productivity" },
    { id: "Utilities", label: "Utilities" },
  ],
} as const;
