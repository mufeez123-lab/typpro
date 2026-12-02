import Image from "next/image";

interface ServiceHighlightsSectionProps {
  galleryImages: [
    { src: string; alt: string },
    { src: string; alt: string },
  ];
  heading: string;
  description: string;
}

export default function ServiceHighlightsSection({
  galleryImages,
  heading,
  description,
}: ServiceHighlightsSectionProps) {
  return (
    <section aria-label="Service Highlights" className="w-full">
      {/* 2-Column Side-by-Side Image Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {galleryImages.map((img, idx) => (
          <div
            key={idx}
            className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[6px] bg-[#f4f4f4]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {/* Sub-Section Heading & Explanatory Copy */}
      <h3 className="mt-7 text-[22px] font-bold leading-[1.26] tracking-[-0.02em] text-[#0a0a0a] sm:text-[26px] lg:text-[28px]">
        {heading}
      </h3>

      <p className="mt-3.5 text-[14.5px] font-normal leading-[1.82] text-[#555555]">
        {description}
      </p>
    </section>
  );
}
