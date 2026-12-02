import Image from "next/image";

interface ServiceOverviewSectionProps {
  heroImage: string;
  serviceName: string;
  heading: string;
  paragraphs: [string, string];
}

export default function ServiceOverviewSection({
  heroImage,
  serviceName,
  heading,
  paragraphs,
}: ServiceOverviewSectionProps) {
  return (
    <section aria-label={`${serviceName} Overview`} className="w-full">
      {/* Main Wide Feature Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#f4f4f4]">
        <Image
          src={heroImage}
          alt={serviceName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>

      {/* Main Content Heading & Paragraphs */}
      <h2 className="mt-7 text-[24px] font-bold leading-[1.24] tracking-[-0.02em] text-[#0a0a0a] sm:text-[28px] lg:text-[31px]">
        {heading}
      </h2>

      <div className="mt-4 space-y-4 text-[14.5px] font-normal leading-[1.82] text-[#555555]">
        <p>{paragraphs[0]}</p>
        <p>{paragraphs[1]}</p>
      </div>
    </section>
  );
}
