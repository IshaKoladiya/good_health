import type { Metadata } from "next";

// ✅ Dynamic metadata
export async function generateMetadata(): Promise<Metadata> {
  // Later, you could fetch support-related data from API/DB if needed
  const pageTitle = "Goodhealth Privacy Policy – Your Data, Our Responsibility";
  const pageDescription =
    "Learn how Goodhealth protects your personal data and ensures complete privacy and security.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Privacy",
      "Goodhealth Data Security",
      "Goodhealth Policy",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/privacy-policy", 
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

import PrivacyPolicyPage from "./PrivacyPolicyContent";

export default function SupportPage() {
  return <PrivacyPolicyPage />;
}
