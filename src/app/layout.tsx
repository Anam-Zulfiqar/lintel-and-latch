import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { ContactAction, DemoDialog } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Preloader } from "@/components/Preloader";
import { JsonLd } from "@/components/ui";
import { websiteSchema } from "@/lib/seo";
import { WhatsAppGlyph } from "@/components/icons";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#1d211f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <Preloader />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="dock">
          <ContactAction kind="call" className="btn btn-dark call"><Phone size={18} aria-hidden="true" />Call</ContactAction>
          <ContactAction kind="whatsapp" className="btn btn-accent wa"><WhatsAppGlyph width={24} height={24} /><span>WhatsApp</span></ContactAction>
        </div>
        <DemoDialog />
        <Motion />
        <JsonLd data={websiteSchema()} />
      </body>
    </html>
  );
}
