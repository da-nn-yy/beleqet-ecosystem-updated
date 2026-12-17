import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/components/AuthProvider";
import ChatWidget from "@/components/ChatWidget";
import SiteChrome from "@/components/SiteChrome";
import { WebSiteSchema } from "@/lib/seo/schemas";
import { getSeoConfig } from "@/lib/seo/config";
import { homePageMetadata } from "@/lib/seo/generate-metadata";

export const metadata: Metadata = homePageMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { themeColor, defaultLocale } = getSeoConfig();

  return (
    <html lang={defaultLocale}>
      <head>
        <meta name="theme-color" content={themeColor} />
        <meta name="color-scheme" content="light" />
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>
          <WebSiteSchema />
          <SiteChrome>
            <Header />
          </SiteChrome>
          <main>{children}</main>
          <SiteChrome>
            <Footer />
            <ChatWidget />
          </SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
