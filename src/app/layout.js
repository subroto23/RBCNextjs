import { Inter } from "next/font/google";
import "./globals.css";
import ProviderRedux from "@/redux/ProviderRedux";
import AuthProvider from "@/Components/AuthProvider/AuthProvider";
import Marque from "@/Components/Shared/Marque/Marque";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "রূপসী বাংলা ক্লাব || একটি সামাজিক উন্নায়নমূলক ক্লাব",
  description:
    "ফরিদপুর জেলার বোয়ালমারী উপজেলার কাদিরদী দাসপাড়া গ্রাম সম্পর্কিত তথ্য সমৃদ্ধ সাইট",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="https://i.ibb.co/Chvqw18/RBC-Logo.jpg"
          sizes="any"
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
