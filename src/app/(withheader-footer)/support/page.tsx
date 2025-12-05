import type { Metadata } from "next";

// ✅ Dynamic metadata
export async function generateMetadata(): Promise<Metadata> {
  // Later, you could fetch support-related data from API/DB if needed
  const pageTitle = "Goodhealth Support – Customer Help & Assistance";
  const pageDescription =
    "Need help with Goodhealth orders, product, or usage? Get quick support and assistance from our team.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Support",
      "Goodhealth Help",
      "Customer Care Goodhealth",
      "Product Assistance",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/support", 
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

import Support from "./ProfileContent";

export default function SupportPage() {
  return <Support />;
}
