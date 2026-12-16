import CostCalculatorPage from "@/components/CostCalculatorPage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "UAE Business Setup Cost Calculator | TYPPRO",
  description:
    "Calculate your Dubai Mainland or UAE Free Zone company setup cost instantly. Estimate trade licence, visa, and office space fees with zero hidden charges.",
};

export default function CostCalculatorRoutePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white">
      <Navbar />
      <div className="pt-[86px]">
        <CostCalculatorPage />
      </div>
      <Footer />
    </main>
  );
}
