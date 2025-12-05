import type { Metadata } from "next";
import RefundsPage from "./RefundsContent"

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = "Goodhealth Refund & Cancellation Policy";
  const pageDescription =
    "Learn about Goodhealth’s easy cancellations and 100% money-back refund policy for your weight loss journey.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Refund",
      "Goodhealth Cancellations",
      "Goodhealth wellness products",
      "Money Back Guarantee Goodhealth",
      "Order Returns"
    ],
    alternates: {
      canonical: "https://Goodhealth.com/cancellations-and-refunds", 
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: "",
          width: 1200,
          height: 630,
          alt: "Goodhealth Shipping Policy",
        },
      ],
    },
    twitter: {
      title: pageTitle,
      description: pageDescription,
      images: [""],
    },
  };
}


export default function Page() {
  return <RefundsPage /> ;
}
