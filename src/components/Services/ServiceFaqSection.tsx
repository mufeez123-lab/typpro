"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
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

export default function ServiceFaqSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <section className="mx-auto max-w-[800px] px-0 py-4 sm:px-6 sm:py-6">
      {/* Small label */}
      <span className="block text-center text-[12px] font-bold tracking-widest text-[#6b7280] uppercase">
        FAQ&apos;S
      </span>

      {/* Big Headline */}
      <h2 className="mt-2 text-center text-[24px] font-bold tracking-tight text-[#0f0c3d] sm:text-[32px] ">
        Everything You Need to Know
      </h2>

      {/* Accordion List */}
      <div className="mt-10 space-y-4">
        {FAQS.map((faq, index) => {
          const isOpen = activeFaq === index;
          return (
            <div
              key={index}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen
                  ? "rounded-[14px] shadow-sm border border-transparent"
                  : "border-b border-[#e5e7eb]"
              }`}
            >
              {/* Header Button */}
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className={`flex w-full items-center justify-between text-left cursor-pointer transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "bg-[#d70000] p-5 font-semibold text-[15px] sm:text-[16px] text-white rounded-t-[14px]"
                    : "bg-transparent p-5 font-semibold text-[15px] sm:text-[16px] text-[#111827] rounded-t-[14px] hover:text-[#0d093b]"
                }`}
              >
                <span>{faq.question}</span>
                <svg
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-in-out ${
                    isOpen ? "rotate-180 text-white" : "rotate-0 text-[#6b7280]"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={isOpen ? "2.5" : "2"}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Animated Dropdown Content */}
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
                  <div className="border-x border-b border-[#e5e7eb] bg-white p-5 sm:p-6 text-[13.5px] leading-relaxed text-[#4b5563] rounded-b-[14px]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
