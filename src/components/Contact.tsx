"use client";

import Link from "next/link";
import React, { useState } from "react";
import { RECIPIENT_EMAIL, sendFormEmail } from "@/lib/sendFormEmail";
import FaqSection from "./FaqSection";

export interface ContactProps {
  extraClassName?: string;
}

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

export default function Contact({ extraClassName = "" }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSubmitted(false);

    const result = await sendFormEmail({
      subject: formData.subject
        ? `[TYPPRO Contact] ${formData.subject}`
        : `[TYPPRO Contact] New message from ${formData.fullName}`,
      source: "Contact Page Form",
      replyTo: formData.email,
      fields: {
        "Full Name": formData.fullName,
        Email: formData.email,
        Subject: formData.subject || "General Inquiry",
        Message: formData.message,
      },
    });

    setLoading(false);

    if (result.ok) {
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } else {
      setError(result.error ?? "Failed to send message.");
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div id="contact" className={`w-full  text-[#111827] ${extraClassName}`}>
      {/* =========================================================================
          SECTION 1: Top Hero Header
          ========================================================================= */}
      <section className="px-6 pt-10 pb-12 sm:px-10 sm:pt-14 lg:px-22 h-auto min-h-[340px] sm:min-h-[58vh] bg-[#d70000] -mt-[120px]">
        {/* Small uppercase tag with diagonal arrow */}
      

        {/* 2-Column Header Grid */}
        <div className="mt-28 sm:mt-38 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12 lg:items-start">
          {/* Main Large Headline */}
          <div className="relative lg:col-span-6">
               <Link
          href="#form"
          className="inline-flex items-center mt-[-24px] group absolute gap-1.5 text-[12px] font-bold tracking-wider text-white uppercase hover:opacity-80 transition-opacity"
        >
          <span>CONTACT US</span>
          <svg
            className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
          </svg>
        </Link>
            <h1 className="text-[26px] font-bold leading-[1.18] tracking-[-0.03em] text-white sm:text-[48px] ">
Let’s simplify your UAE business journey. Contact us today!            </h1>
          </div>

          {/* Right Explanatory Paragraph */}
          <div className="lg:col-span-5 lg:pt-2 items-center">
            <p className="text-[13.5px] font-normal leading-[1.7] text-white sm:text-[16px] mt-1 sm:mt-5">
          Let’s make your UAE business journey simple. Get in touch with our expert team today and move forward confidently.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: 4 Floating Info Cards on Soft Gray Band
          ========================================================================= */}
      <section className="w-full bg-[#f0f4f6] py-10 sm:py-12">
        <div className="mx-auto max-w-[1520px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Call Us */}
            <div className="flex items-center gap-4 rounded-[16px] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#eef2f6]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#d70000]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-medium text-[#6b7280]">
                  Call Us 7/24
                </span>
                <a
                  href="tel:+971568204558"
                  className="text-[14.5px] font-bold text-[#111827] hover:text-[#d70000] transition-colors"
                >
                  +971 56 820 4558
                </a>
              </div>
            </div>

            {/* Card 2: Location */}
            <div className="flex items-center gap-4 rounded-[16px] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#eef2f6]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#d70000]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-medium text-[#6b7280]">
                  Location
                </span>
                <span className="text-[13px] font-bold text-[#111827] leading-snug">
                  Office 301–312, LEADER REAL ESTATE L.L.C, Al Souq Al Kabeer, Bur Dubai
                </span>
              </div>
            </div>

            {/* Card 3: Make a Quote */}
            <div className="flex items-center gap-4 rounded-[16px] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#eef2f6]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#d70000]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-medium text-[#6b7280]">
                  Make a Quote
                </span>
                <a
                  href="mailto:tpdclearing@gmail.com"
                  className="break-all text-[14px] font-bold text-[#111827] hover:text-[#d70000] transition-colors"
                >
                  tpdclearing@gmail.com
                </a>
              </div>
            </div>

            {/* Card 4: Follow Us / Social Media */}
            <div className="flex items-center gap-4 rounded-[16px] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#eef2f6]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#d70000]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-medium text-[#6b7280]">
                  Follow Us
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  {/* Facebook */}
                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f4f6] text-[#111827] transition-colors duration-200 hover:bg-[#d70000] hover:text-white"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f4f6] text-[#111827] transition-colors duration-200 hover:bg-[#d70000] hover:text-white"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="#linkedin"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f4f6] text-[#111827] transition-colors duration-200 hover:bg-[#d70000] hover:text-white"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/971568204558"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f4f6] text-[#111827] transition-colors duration-200 hover:bg-[#d70000] hover:text-white"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: Interactive Google Map + SEND A MESSAGE Form Box
          ========================================================================= */}       
      <section id="form" className="mx-auto px-4 py-10 sm:px-10 sm:py-14 lg:px-6">
        <div className="rounded-[10px] bg-[#f8fafc] border border-[#edf2f7] p-3 shadow-sm">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-24 items-stretch">
            {/* Left Column: Interactive Map */}
            <div className="relative min-h-[280px] sm:min-h-[420px] w-full rounded-[10px] overflow-hidden border border-[#e2e8f0] shadow-sm">
              <iframe
                title="Office Location Map"
                src="https://maps.google.com/maps?q=Al%20Souq%20Al%20Kabeer%2C%20Bur%20Dubai%2C%20Dubai&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full min-h-[280px] sm:min-h-[420px] border-0"
                loading="lazy"
                allowFullScreen
              />

              {/* Map Floating Badge */}
            
            </div>

            {/* Right Column: SEND A MESSAGE Form */}
            <div className="flex flex-col justify-center px-2 py-6 sm:px-4 lg:px-0 lg:py-18" >
              <h3 className="text-[24px] font-bold  text-[#111827] uppercase">
                SEND A MESSAGE
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Row 1: Full name & Email address */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[14px] font-bold text-black mb-1.5">
                      Full name*
                    </label>
                    <input
                      type="text"
                      required
                      // placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full rounded-[6px]  bg-white px-3.5 py-2.5 text-[13.5px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-bold text-black mb-1.5">
                      Email address*
                    </label>
                    <input
                      type="email"
                      required
                      // placeholder="Your email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-[6px]  bg-white px-3.5 py-2.5 text-[13.5px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Subject */}
                <div>
                  <label className="block text-[14px] font-bold  text-black mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    // placeholder="Topic or inquiry"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full rounded-[6px]  bg-white px-3.5 py-2.5 text-[13.5px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                {/* Row 3: How Can We Help You* */}
                <div>
                  <label className="block text-[14px] font-bold  text-black mb-1.5">
                    How Can We Help You*
                  </label>
                  <textarea
                    rows={4}
                    required
                    // placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-[6px]   bg-white px-3.5 py-2.5 text-[13.5px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-black transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#d70000] py-3.5 text-center text-[12px] font-bold tracking-widest text-white uppercase hover:bg-white  hover:text-[#d70000]   hover:border-1 transition-colors shadow-sm cursor-pointer disabled:opacity-75"
                >
                  <span>{loading ? "SENDING..." : "→ SEND MESSAGE"}</span>
                </button>

                {/* Error Feedback */}
                {error && (
                  <div className="rounded-[8px] border border-[#fecaca] bg-[#fef2f2] p-3.5 text-center text-[12.5px] font-medium text-[#991b1b]">
                    {error}{" "}
                    <a
                      href={`mailto:${RECIPIENT_EMAIL}`}
                      className="underline font-semibold"
                    >
                      {RECIPIENT_EMAIL}
                    </a>
                  </div>
                )}

                {/* Success Feedback */}
                {submitted && (
                  <div className="rounded-[8px] bg-[#ecfdf5] border border-[#a7f3d0] p-3.5 text-center text-[12.5px] font-medium text-[#065f46]">
                    Thank you! Your message has been sent successfully. Our consultants will
                    contact you shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FAQ'S ("Everything You Need to Know") Accordion
          ========================================================================= */}
      <FaqSection ctaHref="#form" />
    </div>
  );
}
