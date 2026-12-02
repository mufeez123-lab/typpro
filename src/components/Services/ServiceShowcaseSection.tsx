"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ServiceShowcaseSectionProps {
  image: string;
  title: string;
  highlights: string[];
  serviceName: string;
}

export default function ServiceShowcaseSection({
  image,
  title,
  highlights,
  serviceName,
}: ServiceShowcaseSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <section aria-label={`${serviceName} Showcase`} className="w-full">
      {/* Wide Video / Walkthrough Preview Card */}
      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#111111]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/35"
        />

        {/* Centered Crisp White Play Button (Reference Design) */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={`Preview ${title}`}
          className="absolute left-1/2 top-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[6px] bg-white text-[#d70000] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#d70000] hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="ml-0.5"
            aria-hidden="true"
          >
            <polygon points="6,4 20,12 6,20" />
          </svg>
        </button>
      </div>

      {/* Interactive Walkthrough Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[600px] overflow-hidden rounded-[6px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#eeeeee] pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#d70000]">
                  Service Walkthrough
                </span>
                <h4 className="mt-1 text-[20px] font-bold text-[#0a0a0a]">
                  {title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[#e5e5e5] text-[#333333] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-[6px] bg-[#f7f7f7] p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#d70000] text-[12px] font-bold text-white">
                    0{idx + 1}
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-[#333333]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#eeeeee] pt-5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-[6px] border border-[#e2e2e2] px-5 py-2.5 text-[13px] font-semibold text-[#333333] transition-colors hover:bg-[#f5f5f5]"
              >
                Close
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#d70000] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#b50000]"
              >
                <span>Speak to an Advisor</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
