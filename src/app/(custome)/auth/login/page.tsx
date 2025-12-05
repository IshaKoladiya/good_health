import type { Metadata } from "next";


export async function generateMetadata(): Promise<Metadata> {
  
  const pageTitle = "Goodhealth Login – Access Your Account";
  const pageDescription =
    "Login to your Goodhealth account to manage orders, track wellness journey, and explore exclusive features.";

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "Goodhealth Login",
      "Goodhealth Account",
      "User Login Goodhealth",
    ],
    alternates: {
      canonical: "https://Goodhealth.com/auth/login", 
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: "https://Goodhealth.com/support",
      siteName: "Goodhealth",
      images: [
        {
          url: "", 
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

import LoginPage from "./LoginContent";

export default function SupportPage() {
  return <LoginPage />;
}
