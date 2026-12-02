import Image from "next/image";

interface ServiceSupportSectionProps {
  image: string;
  serviceName: string;
  paragraphs: [string, string];
}

export default function ServiceSupportSection({
  image,
  serviceName,
  paragraphs,
}: ServiceSupportSectionProps) {
  return (
    <section aria-label={`${serviceName} Ongoing Support`} className="w-full">
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12 sm:gap-7">
        {/* Left Supporting Image */}
        <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[6px] bg-[#f4f4f4] sm:col-span-5">
          <Image
            src={image}
            alt={`${serviceName} dedicated advisory support`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 28vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>

        {/* Right Detailed Support Copy */}
        <div className="space-y-4 text-[14.5px] font-normal leading-[1.82] text-[#555555] sm:col-span-7">
          <p>{paragraphs[0]}</p>
          <p>{paragraphs[1]}</p>
        </div>
      </div>
    </section>
  );
}
