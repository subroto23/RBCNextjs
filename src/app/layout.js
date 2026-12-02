import { Inter } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import ProviderRedux from "@/redux/ProviderRedux";
import AuthProvider from "@/Components/AuthProvider/AuthProvider";
import Marque from "@/Components/Shared/Marque/Marque";
import { CLUB_BN, SEO_EN, SITE } from "@/config/site";
import ThemeProvider, { themeInitScript } from "@/Components/Theme/ThemeProvider";
import PwaSetup from "@/Components/pwa/PwaSetup";

// Kalpurush for Bangla text (self-hosted, preloaded). It ships one weight;
// the browser synthesises bold for headings.
const bangla = localFont({
  src: "./fonts/Kalpurush.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-bangla",
  fallback: ["Noto Sans Bengali", "system-ui", "sans-serif"],
});
const latin = Inter({ subsets: ["latin"], display: "swap", variable: "--font-latin" });

// Bangla first, with the English name and place in every title/description so
// searches in either language ("রূপসী বাংলা ক্লাব" or "Rupashi Bangla Club") match.
const TITLE = `${SITE.name} | ${SEO_EN.name} — ${SEO_EN.place.replace(", Bangladesh", "")}`;
// About the club only (not village, puja or finance topics).
const DESCRIPTION = `${CLUB_BN} ${SEO_EN.description}`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s | ${SITE.name} (${SEO_EN.name})` },
  description: DESCRIPTION,
  keywords: [...new Set([...SITE.keywords, ...SEO_EN.keywords])],
  applicationName: `${SITE.name} (${SEO_EN.name})`,
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { url: SITE.icon }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Installed on iPhone/iPad: open full screen with the club name.
  appleWebApp: { capable: true, title: "রূপসী বাংলা", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: `${SITE.name} — ${SEO_EN.name}`,
    title: TITLE,
    description: DESCRIPTION,
    url: SITE.url,
    locale: SITE.locale,
    alternateLocale: ["en_US"],
    images: [{ url: SITE.ogImage, alt: `${SITE.name} — ${SEO_EN.name}` }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SITE.ogImage] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3b2fc9" },
    { media: "(prefers-color-scheme: dark)", color: "#14131f" },
  ],
};

const GA_TRACKING_ID = SITE.gaId;

export default function RootLayout({ children }) {
  return (
    <html lang="bn" data-theme="rbc" suppressHydrationWarning className={`${bangla.variable} ${latin.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <AuthProvider>
            <ProviderRedux>
              <div className="min-h-screen">{children}</div>
              <Marque />
              <PwaSetup />
            </ProviderRedux>
          </AuthProvider>
        </ThemeProvider>
        {GA_TRACKING_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`} strategy="lazyOnload" />
            <Script id="google-analytics" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_TRACKING_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
