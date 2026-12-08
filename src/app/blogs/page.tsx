import BlogsPage from "@/components/BlogsPage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Blogs & UAE Business Insights | TYPPRO",
  description:
    "Read expert guides on Dubai Mainland and Free Zone company formation, UAE Golden Visas, corporate tax compliance, and PRO services.",
};

export default function BlogsRoutePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white">
      <Navbar />
      <div className="pt-24 lg:pt-28">
        <BlogsPage />
      </div>
      <Footer />
    </main>
  );
}
