// import { Inter } from "next/font/google";
// import "./globals.css";
// import ProviderRedux from "@/redux/ProviderRedux";
// import AuthProvider from "@/Components/AuthProvider/AuthProvider";
// import Marque from "@/Components/Shared/Marque/Marque";
// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "রূপসী বাংলা ক্লাব || একটি সামাজিক উন্নায়নমূলক ক্লাব",
//   description:
//     "ফরিদপুর জেলার বোয়ালমারী উপজেলার কাদিরদী দাসপাড়া গ্রাম সম্পর্কিত তথ্য সমৃদ্ধ সাইট",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         <link
//           rel="icon"
//           href="https://i.ibb.co/Chvqw18/RBC-Logo.jpg"
//           sizes="any"
//         />
//       </head>
//       <body className={inter.className}>
//         <AuthProvider>
//           <ProviderRedux>
//             <div className="min-h-screen">{children}</div>
//             <Marque />
//           </ProviderRedux>
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }

import { Inter } from "next/font/google";
import "./globals.css";
import ProviderRedux from "@/redux/ProviderRedux";
import AuthProvider from "@/Components/AuthProvider/AuthProvider";
import Marque from "@/Components/Shared/Marque/Marque";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "রূপসী বাংলা ক্লাব || একটি সামাজিক উন্নায়নমূলক ক্লাব",
  description:
    "ফরিদপুর জেলার বোয়ালমারী উপজেলার কাদিরদী দাসপাড়া গ্রাম সম্পর্কিত তথ্য সমৃদ্ধ সাইট",
};

const GA_TRACKING_ID = "G-9XTJBR9PPG"; // Replace with your actual Google Analytics ID

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="https://i.ibb.co/Chvqw18/RBC-Logo.jpg"
          sizes="any"
        />
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_TRACKING_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <ProviderRedux>
            <div className="min-h-screen">{children}</div>
            <Marque />
          </ProviderRedux>
        </AuthProvider>
      </body>
    </html>
  );
}
