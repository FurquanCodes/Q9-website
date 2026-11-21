import { Hero } from "@/components/sections/Hero";
import { FactsStrip } from "@/components/sections/FactsStrip";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { FoundersNote } from "@/components/sections/FoundersNote";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { CollaborationSection } from "@/components/sections/CollaborationSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { ContactPreview } from "@/components/sections/ContactPreview";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: Human, grounded headline + realistic mobile app studio showcase */}
      <Hero />

      {/* 2. Studio Credentials Strip: Rawalpindi HQ, Native Swift & Kotlin, 100% In-House, Direct Founder Access */}
      <FactsStrip />

      {/* 3. What We Build: Practical categories (Photography, Productivity, Utilities) */}
      <WhatWeBuild />

      {/* 4. Founder's Note: Authentic voice from Nadir Abbas */}
      <FoundersNote />

      {/* 5. Technologies We Work On: iOS, Android, Cloud/Backend */}
      <TechnologiesSection />

      {/* 6. Industry Collaboration & Co-Development */}
      <CollaborationSection />

      {/* 7. Simpler Tomorrow CTA Banner */}
      <CTABanner />

      {/* 8. Contact Preview: Direct email, phone, and studio location */}
      <ContactPreview />
    </>
  );
}
