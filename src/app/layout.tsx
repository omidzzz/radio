import type { Metadata, Viewport } from "next";
import { Vazirmatn, Outfit } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ClinicCopyProvider } from "@/components/providers/ClinicCopyProvider";
import Navbar from "@/components/layout/Navbar";
import { siteConfig } from "@/lib/seo/seo";
import {
  websiteSchema,
  medicalClinicSchema,
  sitePhysicianSchema,
  treatmentProcessSchema,
  conversationalContentSchema,
  authoritativeSourceSchema,
  reviewSchema,
} from "@/lib/seo/json-ld";
import JsonLdScript from "@/components/feedback/JsonLd";
import ScrollProgress from "@/components/ui/ScrollProgress";
import PWARegister from "@/components/ui/PWARegister";
import { defaultLocale } from "@/lib/i18n/config";

const Analytics = process.env.NEXT_PUBLIC_GA_ID
  ? dynamic(() => import("@/components/ui/Analytics"))
  : null;
const WebVitals = dynamic(() => import("@/components/ui/WebVitals"));

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn-next",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: true,
  adjustFontFallback: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit-next",
  display: "optional",
  weight: ["400", "500", "600", "700"],
  // Preload the font for better LCP on first paint
  // Only preload on first visit, swap on subsequent visits
  preload: true,
});

const jsonLd = [
  websiteSchema(),
  sitePhysicianSchema(),
  medicalClinicSchema(),
  treatmentProcessSchema(),
  conversationalContentSchema(),
  authoritativeSourceSchema(),
  reviewSchema(),
];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title.fa,
    template: `%s | ${siteConfig.shortName}`,
  },
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [{ url: "/images/icon-512.png" }],
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.shortName,
    statusBarStyle: "black-translucent",
  },
  category: "medical",
  verification: {},
  // Web performance optimizations
  // prefetch controls lazy-loaded below
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#145c41" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/** Root layout — renders the HTML shell, fonts, and non-locale-specific
 * providers. Locale-aware components (Navbar, Footer, Preloader, etc.)
 * live in app/[locale]/layout.tsx so every pre-rendered static page
 * gets its own translated version.
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
        lang={defaultLocale}
        dir={defaultLocale === "fa" ? "rtl" : "ltr"}
        suppressHydrationWarning
        className={`${vazirmatn.variable} ${outfit.variable}`}
        data-scroll-behavior="smooth"
      >
      <head>
        {/* Google Tag Manager: GTM-5R4CJHBX */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5R4CJHBX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <JsonLdScript data={jsonLd} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS Feed"
          href="/rss.xml"
        />
        <link rel="llms" href="/llms.txt" />
        {/* Set lang/dir based on URL locale */}
        <script
          dangerouslySetInnerHTML={{
            __html: "(function() { var locale = window.location.pathname.split('/')[1]; if (locale === 'fa' || locale === 'en') { document.documentElement.lang = locale; document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'; } })();",
          }}
        />
      </head>
      <body
        id="top"
        className="font-vazir antialiased"
        suppressHydrationWarning
      >
        {Analytics && <Analytics />}
        <WebVitals />
        <PWARegister />
        <ScrollProgress />
        <ThemeProvider>
          <ClinicCopyProvider>
            {children}
          </ClinicCopyProvider>
        </ThemeProvider>
      </body>
    </html>

);
}
