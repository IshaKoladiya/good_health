import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = "Goodhealth Shipping Policy – Fast & Reliable Delivery";
  const pageDescription =
    "Read Goodhealth’s shipping policy for fast, safe, and reliable delivery of your wellness products across India.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth shipping",
      "Delivery Policy",
      "Weight Loss Product Shipping India",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/shipping-policy", 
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

import ShippingPolicyPage from "./ShippingPolicyContent";
export default function Page() {
  return <ShippingPolicyPage />;
}
