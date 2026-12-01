import Navbar from "@/Components/Shared/Navbar/Navbar";
import Footer from "@/Components/Shared/Footer/Footer";
import PageSkeleton from "@/Components/ui/PageSkeleton";

// Navbar and footer stay put; only the content area shows the skeleton.
const Loading = () => (
  <>
    <Navbar />
    <main className="min-h-[70vh]">
      <PageSkeleton variant="news" />
    </main>
    <Footer />
  </>
);

export default Loading;
