import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/sections/Hero";
import { AppOrbitDynamic } from "@/components/sections/AppOrbitDynamic";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { AppMarquee } from "@/components/sections/AppMarquee";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { FoundersNote } from "@/components/sections/FoundersNote";
import { CollaborationSection } from "@/components/sections/CollaborationSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { ContactPreview } from "@/components/sections/ContactPreview";

export default function HomePage() {
  const hasLogoSvg = fs.existsSync(
    path.join(process.cwd(), "public", "logo", "q9.svg")
  );

  return (
    <>
      {/* 1. Hero: Full-Width Centered Cinematic Headline, CTAs & Studio Dock */}
      <Hero />

      {/* 2. Published App Ecosystem (Procedural 3D WebGL Stage) */}
      <AppOrbitDynamic hasLogoSvg={hasLogoSvg} />

      {/* 3. Holographic App Showcase: Interactive 3D Phone, Info Panel & Selector */}
      <AppShowcaseSection />

      {/* 4. Live Infinite App Marquee: Real published applications showcase */}
      <AppMarquee />

      {/* 5. What We Build: 3D depth cards across Photography, Productivity, Utilities */}
      <WhatWeBuild />

      {/* 6. Founder's Note: Authentic executive perspective from Nadir Abbas */}
      <FoundersNote />

      {/* 7. Technologies We Work On: iOS, Android, Cloud/Backend architecture */}

      {/* 8. Industry Collaboration & Co-Development Directives */}
      <CollaborationSection />

      {/* 9. Simpler Tomorrow CTA Banner: Cinematic aurora with laser hairline */}
      <CTABanner />

      {/* 10. Contact Preview: 4 tactile elevated communication tiles */}
      <ContactPreview />
    </>
  );
}
