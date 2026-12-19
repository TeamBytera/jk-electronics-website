import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { FloatingWhatsAppButton } from "@/components/WhatsAppChat";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: "JK Electronics | Auto Lighting & Sound - Wijerama, Nugegoda",
  description: "Upgrade your vehicle headlights, LED bulbs, projectors, horns and custom automotive electronics in Wijerama, Nugegoda. Professional fitting and genuine parts.",
};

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
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-950 text-slate-100">
        <PageLoader />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}



