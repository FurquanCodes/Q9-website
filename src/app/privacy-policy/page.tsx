import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { privacyContent } from "@/content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Q9 Technologies mobile apps and website.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow={privacyContent.eyebrow}
      title={privacyContent.title}
      lastUpdated={privacyContent.lastUpdated}
      notice={privacyContent.notice}
      sections={privacyContent.sections}
    />
  );
}
