import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ServiceDetails from "@/components/Services/ServiceDetails";
import { SERVICES_DATA } from "@/data/servicesData";

export const metadata = {
  title: "Business Setup & Corporate Services | TYPPRO",
  description:
    "Explore our full suite of PRO services, business licensing, tax accounting, and company formation in the UAE.",
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white">
      <Navbar />
      <div className="pt-[86px]">
        <ServiceDetails service={SERVICES_DATA[0]} />
      </div>
      <Footer />
    </main>
  );
}
