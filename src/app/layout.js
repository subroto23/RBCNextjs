import { Inter } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import ProviderRedux from "@/redux/ProviderRedux";
import AuthProvider from "@/Components/AuthProvider/AuthProvider";
import Marque from "@/Components/Shared/Marque/Marque";
import { SITE } from "@/config/site";
import ThemeProvider, { themeInitScript } from "@/Components/Theme/ThemeProvider";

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

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  icons: { icon: SITE.icon },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.locale,
    images: [{ url: SITE.ogImage }],
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [SITE.ogImage] },
  robots: { index: true, follow: true },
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
