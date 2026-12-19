"use client";

import Link from "next/link";
import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "How can consulting help my business grow?",
    answer:
      "Our specialized UAE business setup and PRO consulting simplifies company formation, ensures 100% legal compliance with DET and Free Zone authorities, expedites investor visas and corporate banking approvals, and saves up to 40% in operational setup costs.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We specialize in commercial trading, professional consultancy, industrial manufacturing, e-commerce, digital technology, tourism, freight forwarding, and general trading across Dubai Mainland, Abu Dhabi, and over 40 UAE Free Zones.",
  },
  {
    question: "How long does a typical consulting project take?",
    answer:
      "Initial trade name reservation and initial approvals can be secured within 24 to 48 hours. Full trade licensing, Ejari office registration, and establishment card issuance typically take 3 to 5 business days.",
  },
  {
    question: "How much does business consulting cost?",
    answer:
      "Our transparent packages start from AED 9,500 for Free Zone setups and AED 14,500 for Mainland entities, inclusive of government fees, name reservation, initial approvals, and virtual desk tenancy with zero hidden fees.",
  },
];

interface FaqSectionProps {
  faqs?: FaqItem[];
  variant?: "split" | "compact";
  ctaHref?: string;
}

export default function FaqSection({
  faqs = DEFAULT_FAQS,
  variant = "split",
  ctaHref = "/contact",
}: FaqSectionProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  const accordionList = (
    <div className="space-y-3.5">
      {faqs.map((faq, index) => {
        const isOpen = activeFaq === index;
        const numberLabel = String(index + 1).padStart(2, "0");

        return (
          <div
            key={index}
            className={`overflow-hidden rounded-[6px] border transition-all duration-300 ease-in-out ${
              isOpen
                ? "border-[#d70000]/40 border-l-[3px] border-l-[#d70000] bg-white shadow-[0_12px_32px_rgba(20,23,36,0.06)]"
                : "border-[#e6e8ee] bg-[#f8f9fa] hover:border-[#d70000]/35 hover:bg-white"
            }`}
          >
            {/* Header Button */}
            <button
              type="button"
              onClick={() => toggleFaq(index)}
              aria-expanded={isOpen}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                <span
                  className={`mt-0.5 text-[16px] font-bold tabular-nums transition-colors duration-200 sm:mt-0 ${
                    isOpen
                      ? "text-[#d70000]"
                      : "text-[#8c92a4] group-hover:text-[#d70000]"
                  }`}
                >
                  {numberLabel}
                </span>

                <span
                  className={`text-[14.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-200 sm:text-[18px] ${
                    isOpen
                      ? "text-[#0a0a0a]"
                      : "text-[#141724] group-hover:text-[#0a0a0a]"
                  }`}
                >
                  {faq.question}
                </span>
              </span>

              {/* Crisp Square Icon Toggle */}
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 ${
                  isOpen
                    ? "border-[#d70000] bg-[#d70000] text-white"
                    : "border-[#e2e5ec] bg-white text-[#141724] group-hover:border-[#d70000]/50 group-hover:text-[#d70000]"
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-300 ease-in-out ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>

            {/* Smooth Grid-Row Animated Answer */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#f0f1f5] px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pl-[58px]">
                  <p className="text-[13.5px] font-normal leading-[1.78] text-[#555a6d] sm:text-[16px]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (variant === "compact") {
    return (
      <section aria-label="Frequently Asked Questions" className="w-full pt-2">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] rounded-full bg-[#d70000]"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#d70000]">
              FAQ&apos;S.
            </span>
          </div>

          <h2 className="mt-2.5 text-[22px] font-bold leading-[1.22] tracking-[-0.02em] text-[#0a0a0a] sm:text-[26px] lg:text-[28px]">
            Everything You Need to Know
          </h2>
        </div>

        {accordionList}
      </section>
    );
  }

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="w-full bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Intro & Brand Support Callout */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-full bg-[#d70000]"
              />
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#d70000]">
                FAQ&apos;S.
              </span>
            </div>

            <h2 className="mt-3 text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141724] sm:text-[40px] lg:text-[48px]">
              Everything You Need to Know
            </h2>

            <p className="mt-4 max-w-[420px] sm:text-[13.5px] text-[16px] font-medium leading-[1.72] text-[#555a6d]">
              Clear answers on UAE company formation, DET &amp; Free Zone
              licensing, residency visas, timelines, and transparent package
              costs.
            </p>

            {/* Compact Dark Advisory Card matching site aesthetic */}
            <div className="relative mt-7 overflow-hidden rounded-[6px] bg-[#0a0a0a] p-6 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border-[10px] border-[#d70000]/25"
              />
              <p className="relative z-10 text-[16px] font-bold leading-snug text-white">
                Still have a specific question?
              </p>
              <p className="relative z-10 mt-1.5 text-[14px] leading-[1.6] text-white/75">
                Speak directly with our Bur Dubai setup specialists for tailored
                licensing and PRO guidance.
              </p>

              <Link
                href={ctaHref}
                className="group relative z-10 mt-5 inline-flex items-center gap-3 rounded-[6px] bg-[#d70000] py-2 pl-4 pr-2 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#b50000]"
              >
                <span>Talk to an Advisor</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-white text-[#0a0a0a] transition-transform duration-200 group-hover:translate-x-0.5">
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
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7">{accordionList}</div>
        </div>
      </div>
    </section>
  );
}
