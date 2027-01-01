import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion";
import { serviceLinks } from "@/lib/services";
import { site } from "@/lib/site";
import "./globals.css";

const display = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
});

const text = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Satellite Radio Assistance`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#10243A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-faq-answer]{height:auto!important;opacity:1!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-60 -translate-y-24 rounded-xl bg-amber px-5 py-3 font-bold text-navy focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header services={serviceLinks} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
        </MotionProvider>
        <Footer />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            legalName: site.legalName || undefined,
            url: site.url,
            logo: `${site.url}/icon.svg`,
            description: site.description,
            email: site.email,
            telephone: site.phone.href.replace("tel:", ""),
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.street,
              addressLocality: site.address.city,
              addressRegion: site.address.state,
              postalCode: site.address.zip,
              addressCountry: "US",
            },
          }}
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W62BNKJJ"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
