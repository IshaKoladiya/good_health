import type { Metadata } from "next";

// ✅ Dynamic metadata
export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = "Contact Goodhealth – Get in Touch with Our Support Team";
  const pageDescription =
    "Have questions about Goodhealth? Contact our customer support for queries, feedback, or product details.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Contact",
      "Customer Support Goodhealth",
      "Goodhealth Helpline",
      "Weight Loss Product Help",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/contact-us", 
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: "https://Goodhealth.com/contact",
      siteName: "Goodhealth",
      images: [
        {
          url: "", // replace with a "Contact" banner image if available
          width: 1200,
          height: 630,
          alt: "Contact Goodhealth",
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

import BookCall from "./BookCallContent";

export default function BookCallPage() {
  return <BookCall />;
}
