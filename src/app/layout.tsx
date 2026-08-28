import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MRJ Enterprises — We Build Digital Products For Business",
  description:
    "Software development company founded by Rahul. We design, build, and deploy custom websites, web applications, mobile apps, SaaS platforms, AI systems, and business automation.",
  keywords: [
    "MRJ Enterprises",
    "Rahul",
    "Software Development Company",
    "Website Development",
    "Web Application Development",
    "Mobile App Development",
    "SaaS Development",
    "AI Development",
    "Custom Software Development",
    "Ozzie Vault",
    "QFlow",
    "MRJ Music"
  ],
  authors: [{ name: "Rahul", url: "https://github.com/rahul16112001" }],
  creator: "Rahul",
  publisher: "MRJ Enterprises",
  metadataBase: new URL("https://mrj-enterprises-flagship.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mrj-enterprises-flagship.vercel.app",
    title: "MRJ Enterprises — We Build Digital Products For Business",
    description:
      "From websites and web applications to mobile apps, SaaS platforms, AI systems, and custom software — we design, build, and deploy technology around your business.",
    siteName: "MRJ Enterprises",
  },
  twitter: {
    card: "summary_large_image",
    title: "MRJ Enterprises — We Build Digital Products For Business",
    description:
      "From websites and web applications to mobile apps, SaaS platforms, AI systems, and custom software — we design, build, and deploy technology around your business.",
    creator: "@rahul16112001",
  },
  robots: {
    index: true,
    follow: true,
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
        "@id": "https://mrj-enterprises-flagship.vercel.app/#organization",
        name: "MRJ Enterprises",
        url: "https://mrj-enterprises-flagship.vercel.app",
        founder: {
          "@type": "Person",
          name: "Rahul",
          jobTitle: "Founder & Lead Software Engineer",
          url: "https://github.com/rahul16112001",
          sameAs: [
            "https://github.com/rahul16112001",
            "https://linkedin.com/in/rahul16112001"
          ]
        },
        description:
          "Software development company engineering custom websites, web applications, mobile apps, SaaS platforms, and AI systems for businesses.",
        contactPoint: {
          "@type": "ContactPoint",
          email: "mrjenterprises@gmail.com",
          telephone: "+919220521526",
          contactType: "sales & inquiries"
        }
      }
    ]
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mrj_theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased min-h-screen selection:bg-brand-blue/20 selection:text-white`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
