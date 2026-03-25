import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "UdaanTrack — Free Flight Tracker India | PNR Status | Cheap Flight Prices ✈️",
  description:
    "Track your flight by PNR number or route. Check live status of Air India, IndiGo, SpiceJet, Vistara flights. Compare cheapest prices on MakeMyTrip, Yatra, Cleartrip and more. 100% free.",
  keywords:
    "flight tracker india, pnr status check, indigo pnr, air india flight status, live flight tracker india, cheapest flight india, makemytrip vs yatra price comparison",
  openGraph: {
    title: "UdaanTrack — Free Flight Tracker India ✈️",
    description:
      "Track any flight instantly. Compare prices across MakeMyTrip, Yatra, Cleartrip & more.",
    type: "website",
    locale: "en_IN",
    siteName: "UdaanTrack",
  },
  twitter: {
    card: "summary_large_image",
    title: "UdaanTrack — Free Flight Tracker India ✈️",
    description:
      "Track any flight instantly. Compare prices across MakeMyTrip, Yatra, Cleartrip & more.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✈️</text></svg>" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "UdaanTrack",
              url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
              description:
                "Track flights by PNR or route, compare prices across Indian booking sites",
              applicationCategory: "TravelApplication",
              operatingSystem: "Web",
              offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-sky-dawn">
        {children}
        {adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
