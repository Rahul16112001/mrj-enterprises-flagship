import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MRJ Enterprises — Systems Engineering & Architecture Flagship",
  description:
    "Official digital headquarters of MRJ Enterprises (founded by Rahul). We engineer complex software systems, AI platforms, Android applications, SaaS products, streaming infrastructure, and automation workflows.",
  keywords: [
    "MRJ Enterprises",
    "Rahul",
    "Systems Engineering",
    "Software Architecture",
    "Full-Stack Development",
    "AI Systems",
    "SaaS Platform Development",
    "Streaming Infrastructure",
    "Android Development",
    "Kotlin",
    "Ozzie Vault",
    "QFlow",
    "MRJ Music"
  ],
  authors: [{ name: "Rahul", url: "https://github.com/rahul16112001" }],
  creator: "Rahul",
  publisher: "MRJ Enterprises",
  metadataBase: new URL("https://mrjenterprises.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mrjenterprises.com",
    title: "MRJ Enterprises — We Engineer Digital Systems",
    description:
      "Full-stack software, AI systems, SaaS platforms, mobile products, streaming infrastructure, and automation engineered from architecture to deployment.",
    siteName: "MRJ Enterprises",
  },
  twitter: {
    card: "summary_large_image",
    title: "MRJ Enterprises — We Engineer Digital Systems",
    description:
      "Full-stack software, AI systems, SaaS platforms, mobile products, streaming infrastructure, and automation engineered from architecture to deployment.",
    creator: "@rahul16112001",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://mrjenterprises.com/#organization",
        name: "MRJ Enterprises",
        url: "https://mrjenterprises.com",
        founder: {
          "@type": "Person",
          name: "Rahul",
          jobTitle: "Founder & Systems Architect",
          url: "https://github.com/rahul16112001",
          sameAs: [
            "https://github.com/rahul16112001",
            "https://linkedin.com/in/rahul16112001"
          ]
        },
        description:
          "Software engineering company building intelligent digital systems, AI products, streaming infrastructure, and custom SaaS platforms.",
        contactPoint: {
          "@type": "ContactPoint",
          email: "mrjenterprises@gmail.com",
          telephone: "+919220521526",
          contactType: "customer service"
        }
      }
    ]
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased min-h-screen selection:bg-brand-cyan/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
