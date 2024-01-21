import { Inter } from "next/font/google";
import "./globals.css";
import ProviderRedux from "@/redux/ProviderRedux";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import AuthProvider from "@/Components/AuthProvider/AuthProvider";
import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
import Footer from "@/Components/Shared/Footer/Footer";
import Marque from "@/Components/Shared/Marque/Marque";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "রূপসী বাংলা ক্লাব ওয়েবসাইট",
  description: "একটি সামাজিক উন্নায়নমূলক সংগঠন,সংগঠনটি কাদিরদী দাসপাড়া,বোয়ালমারী,ফরিদপুরে অবস্থিত।স্থাপিত হয় ২০১৫ ইং তারিখে",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
      <link rel="icon" href="https://i.ibb.co/Chvqw18/RBC-Logo.jpg" sizes="any" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <ProviderRedux>
            <DateTimeHtml />
            <Navbar></Navbar>
            <div className="min-h-screen">{children}</div>
            <Footer />
            <Marque />
          </ProviderRedux>
        </AuthProvider>
      </body>
    </html>
  );
}
