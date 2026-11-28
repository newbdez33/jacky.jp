import type { Metadata } from "next";
import { AdvisoryIntro } from "@/components/advisory-intro";
import { AdvisoryPlans } from "@/components/advisory-plans";

const title = "Technical advice and support | Jacky";
const description = "Technical advice from Jacky, a full-stack developer and infrastructure architect with 20 years of experience. Ongoing support, focused consultations, and direct contact.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "/support",
    siteName: "Jacky",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Technical advice and support from Jacky" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function SupportPage() {
  return <><AdvisoryIntro /><AdvisoryPlans /></>;
}
