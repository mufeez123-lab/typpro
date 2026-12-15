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
      <div className="grid grid-cols-1 items-start gap-6 ">
        {/* Left Supporting Image */}
      

        {/* Right Detailed Support Copy */}
        <div className="space-y-4 text-[14.5px] font-normal leading-[1.82] text-[#555555] sm:col-span-7">
          <p>{paragraphs[0]}</p>
          <p>{paragraphs[1]}</p>
        </div>
      </div>
    </section>
  );
}
