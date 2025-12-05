import type { Metadata } from "next";
import AboutUsContent from "./AboutUsContent";

// ✅ Dynamic metadata (static route, so no params)
export async function generateMetadata(): Promise<Metadata> {
  const aboutTitle = "About Goodhealth – Trusted Wellness & Weight Loss Brand";
  const aboutDescription =
    "Learn about Goodhealth, our vision, science-backed wellness approach, and commitment to safe, natural weight management in India.";

  return {
    title: aboutTitle,
    description: aboutDescription,
    keywords: [
      "About Goodhealth",
      "Goodhealth Company",
      "Goodhealth Wellness",
      "Natural Health Brand India",
      "Weight Loss Company"
    ],
    alternates: {
      canonical: "https://Goodhealth.com/about-us",
    },
    openGraph: {
      title: aboutTitle,
      description: aboutDescription,
      url: "https://Goodhealth.com/about-us",
      siteName: "Goodhealth",
      images: [
        {
          url: "",
          width: 1200,
          height: 630,
          alt: "About Goodhealth",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: aboutTitle,
      description: aboutDescription,
      images: [""],
      creator: "@Goodhealth",
      site: "@Goodhealth",
    },
  };
}

export default function AboutUsPage() {
  return <AboutUsContent />;
}
