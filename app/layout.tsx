import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { FloatingWhatsAppButton } from "@/components/WhatsAppChat";
import { WelcomeBanner } from "@/components/WelcomeBanner";
import { ChristmasSnow } from "@/components/Christmas";
import { INDEXABLE, jsonLd, pageMetadata, shopJsonLd } from "@/lib/seo";
import { themeScript } from "@/lib/theme";

// The home page uses these. Every other page sets its own.
export const metadata = pageMetadata({
  title: "Car Headlights, LED Upgrades & Horns in Nugegoda | JK Electronics",
  description: "Auto lighting shop in Wijerama, Nugegoda. Headlight bulbs, LED and projector upgrades, DRLs, fog lamps and horns, fitted at the shop. Book online or on WhatsApp.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Sets light or dark mode before the first paint, so the page never flashes the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {INDEXABLE && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(shopJsonLd()) }} />
        )}
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-950 text-slate-100">
        <PageLoader />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ChristmasSnow />
        <FloatingWhatsAppButton />
        <WelcomeBanner />
      </body>
    </html>
  );
}



