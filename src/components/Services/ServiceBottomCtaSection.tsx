import Image from "next/image";
import Link from "next/link";

interface ServiceBottomCtaSectionProps {
  heading: string;
}

export default function ServiceBottomCtaSection({
  heading,
}: ServiceBottomCtaSectionProps) {
  return (
    <section aria-label="Start Your Consultation" className="w-full">
      <div className="relative overflow-hidden rounded-[6px] bg-[#d70000] text-white">
        {/* Top-Left Decorative Translucent Curved Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full border-[14px] border-white/20"
        />

        {/* Subtle Architectural Skyline Linework Pattern */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          className="pointer-events-none absolute bottom-0 right-24 hidden h-full w-[340px] text-black/15 sm:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M40 180V70h38v110" />
          <path d="M92 180V35h26v145" />
          <path d="M105 35V12" />
          <path d="M134 180V88h44v92" />
          <path d="M192 180V48h34v132" />
          <line x1="48" y1="90" x2="70" y2="90" />
          <line x1="48" y1="110" x2="70" y2="110" />
          <line x1="48" y1="130" x2="70" y2="130" />
          <line x1="200" y1="70" x2="218" y2="70" />
          <line x1="200" y1="92" x2="218" y2="92" />
          <line x1="200" y1="114" x2="218" y2="114" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center sm:grid-cols-12">
          {/* Left Copy & Black CTA Button */}
          <div className="p-7 sm:col-span-7 sm:p-9 lg:p-10">
            <h2 className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-white sm:text-[26px] lg:text-[28px]">
              {heading}
            </h2>

            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-4 rounded-[6px] bg-[#0a0a0a] py-2 pl-5 pr-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#1f1f1f]"
            >
              <span>Contact Now</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-white text-[#0a0a0a] transition-transform duration-200 group-hover:translate-x-0.5">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H9M17 7V15" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Right Executive Portrait Visual */}
          <div className="relative hidden h-full min-h-[210px] sm:col-span-5 sm:block">
            <Image
              src="/images/about-portrait.jpg"
              alt="TYPPRO UAE business setup consultant"
              fill
              sizes="(max-width: 1024px) 35vw, 24vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#d70000] via-[#d70000]/35 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
