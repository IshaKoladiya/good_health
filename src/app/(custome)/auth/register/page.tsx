import type { Metadata } from "next";

// ✅ Dynamic metadata
export async function generateMetadata(): Promise<Metadata> {
  // Later, you could fetch support-related data from API/DB if needed
  const pageTitle = "Goodhealth Register – Create Your Account";
  const pageDescription =
    "Sign up with Goodhealth to start your wellness and weight loss journey with science-backed, natural products.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Register",
      "Create Goodhealth Account",
      "Join Goodhealth",
      "Goodhealth Signup",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/auth/register", 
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

import RegisterPage from "./RegisterContent";

export default function SupportPage() {
  return <RegisterPage />;
}
