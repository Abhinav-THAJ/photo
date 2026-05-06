import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingDock from "@/components/FloatingDock";
import LoadingScreen from "@/components/LoadingScreen";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Aanya Mehta Photography | Luxury Wedding & Portrait Photography",
    template: "%s | Aanya Mehta Photography",
  },
  description:
    "Award-winning luxury wedding, birthday, farewell, and portfolio photography by Aanya Mehta. Cinematic storytelling, editorial aesthetics, premium photography across India.",
  keywords: [
    "luxury wedding photography India",
    "Indian wedding photographer",
    "cinematic wedding photography",
    "bridal portrait photographer",
    "editorial wedding photography",
    "Bollywood wedding photography",
  ],
  openGraph: {
    title: "Aanya Mehta Photography | Luxury Wedding Photography",
    description:
      "Cinematic luxury wedding and portrait photography. Premium editorial storytelling.",
    type: "website",
    locale: "en_IN",
    siteName: "Aanya Mehta Photography",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aanya Mehta Photography",
    description: "Luxury wedding & portrait photography. Cinematic storytelling.",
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
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Aanya Mehta Photography",
              description: "Luxury wedding and portrait photography",
              "@id": "https://aanyamehta.com",
              url: "https://aanyamehta.com",
              telephone: "+91-98765-43210",
              priceRange: "₹₹₹₹",
              image: "/hero_couple_1778094669320.png",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressCountry: "IN",
              },
              sameAs: [
                "https://instagram.com/aanyamehtaphotography",
                "https://pinterest.com/aanyamehta",
              ],
            }),
          }}
        />
      </head>
      <body>
        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />
        <LoadingScreen />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <PageTransition>
            <main>{children}</main>
          </PageTransition>
          <FloatingDock />
        </SmoothScroll>
      </body>
    </html>
  );
}
