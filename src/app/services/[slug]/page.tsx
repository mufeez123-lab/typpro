import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ServiceDetails from "@/components/Services/ServiceDetails";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/servicesData";

interface ServiceSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | TYPPRO",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServiceSlugPage({
  params,
}: ServiceSlugPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white">
      <Navbar />
      <div className="pt-[86px]">
        <ServiceDetails service={service} />
      </div>
      <Footer />
    </main>
  );
}
