"use client";

import Image from "next/image";
import { useState } from "react";
import type { ServiceTestimonialItem } from "@/data/servicesData";

interface ServiceFeedbackSectionProps {
  testimonials: ServiceTestimonialItem[];
}

export default function ServiceFeedbackSection({
  testimonials,
}: ServiceFeedbackSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[activeIndex] ?? testimonials[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section aria-label="Clients Feedback" className="w-full">
      <h2 className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0a0a0a] sm:text-[26px] lg:text-[28px]">
        Clients Feedback
      </h2>

      {/* Testimonial Card + Right Stacked Vertical Controls */}
      <div className="mt-6 flex overflow-hidden border border-[#e5e5e5] bg-white">
        {/* Main Quote Content Area */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          {/* Top Row: Avatar + Name/Role + Bold Double Quote Mark */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#f0f0f0]">
                <Image
                  src={current.avatar}
                  alt={current.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-[15.5px] font-bold leading-snug text-[#0a0a0a]">
                  {current.name}
                </h3>
                <p className="mt-0.5 text-[12.5px] font-normal text-[#666666]">
                  {current.role}
                </p>
              </div>
            </div>

            {/* Bold Geometric Closing Double Quote Mark */}
            <svg
              width="36"
              height="30"
              viewBox="0 0 36 30"
              fill="currentColor"
              className="shrink-0 text-[#0a0a0a]"
              aria-hidden="true"
            >
              <path d="M0 0h14v15.5L6.5 28H0l5.5-12.5H0V0Zm22 0h14v15.5L28.5 28H22l5.5-12.5H22V0Z" />
            </svg>
          </div>

          {/* Quote Paragraph */}
          <p className="mt-6 text-[14px] font-normal leading-[1.82] text-[#555555]">
            {current.quote}
          </p>

          {/* Bottom Row: Rating & Stars + Slide Counter */}
          <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[13.5px] font-bold text-[#0a0a0a]">
                {current.ratingLabel}
              </span>
              <div
                className="flex items-center gap-1"
                aria-label={`Rated ${current.ratingLabel}`}
              >
                {Array.from({ length: 5 }).map((_, idx) => {
                  const filled = idx < current.rating;
                  return (
                    <svg
                      key={idx}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill={filled ? "#d70000" : "none"}
                      stroke="#d70000"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  );
                })}
              </div>
            </div>

            <div className="text-[20px] font-bold tracking-tight text-[#0a0a0a]">
              <span>{formattedCurrent}</span>
              <span className="text-[#8c8c8c]">/{formattedTotal}</span>
            </div>
          </div>
        </div>

        {/* Right Vertical Split Arrow Controls (Red Up / Black Down) */}
        <div className="flex w-[48px] shrink-0 flex-col sm:w-[54px]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client review"
            className="flex flex-1 cursor-pointer items-center justify-center bg-[#d70000] text-white transition-colors duration-200 hover:bg-[#b50000]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client review"
            className="flex flex-1 cursor-pointer items-center justify-center bg-[#0a0a0a] text-white transition-colors duration-200 hover:bg-[#222222]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
