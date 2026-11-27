import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { termsContent } from "@/content/legal/terms";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Q9 Technologies mobile apps and website.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      eyebrow={termsContent.eyebrow}
      title={termsContent.title}
      lastUpdated={termsContent.lastUpdated}
      notice={termsContent.notice}
      sections={termsContent.sections}
    />
  );
}
