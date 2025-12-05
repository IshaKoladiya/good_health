import type { Metadata } from "next";
import TermsAndConditions from "./TermsConditionsContent"; 

// ✅ Dynamic metadata
export async function generateMetadata(): Promise<Metadata> {
  // Later, you could fetch support-related data from API/DB if needed
  const pageTitle = "Goodhealth Terms & Conditions";
  const pageDescription =
    "Read Goodhealth’s terms & conditions to understand user agreements, policies, and service details.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Terms",
      "Goodhealth Conditions",
      "Goodhealth Policies",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/terms-and-conditions", 
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: "https://Goodhealth.com/support",
      siteName: "Goodhealth",
      images: [
        {
          url: "", // replace with support-specific image if you have one
          width: 1200,
          height: 630,
          alt: "Goodhealth Support",
        },
      ],
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [""],
      creator: "@Goodhealth",
      site: "@Goodhealth",
    },
  };
}


export default function SupportPage() {
  return <TermsAndConditions />;
}
