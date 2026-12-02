"use client";

import Link from "next/link";
import React, { useState } from "react";
import type { ServiceItem } from "@/data/servicesData";
import { RECIPIENT_EMAIL, sendFormEmail } from "@/lib/sendFormEmail";

interface ServiceSidebarProps {
  activeService: ServiceItem;
  relatedServices: ServiceItem[];
  allServices: ServiceItem[];
}

export default function ServiceSidebar({
  activeService,
  relatedServices,
  allServices,
}: ServiceSidebarProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: activeService.name,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await sendFormEmail({
      subject: `[TYPPRO Consultation] ${formData.serviceType} — ${formData.fullName}`,
      source: `Service Page Sidebar (${activeService.name})`,
      replyTo: formData.email,
      fields: {
        "Full Name": formData.fullName,
        Email: formData.email,
        Phone: formData.phone,
        "Service Requested": formData.serviceType,
        Message: formData.message || "No additional notes provided",
      },
    });

    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setError(result.error ?? "Failed to send request.");
    }
  };

  const handleDownloadGuide = (type: "brochure" | "checklist") => {
    const isBrochure = type === "brochure";
    const filename = isBrochure
      ? `TYPPRO-${activeService.slug}-brochure.txt`
      : `TYPPRO-${activeService.slug}-checklist.txt`;

    const content = isBrochure
      ? [
          `TYPPRO — UAE Business Setup & Corporate Advisory`,
          `================================================`,
          `Service: ${activeService.name}`,
          `Category: ${activeService.category}`,
          ``,
          `Overview:`,
          activeService.heroDescription,
          ``,
          `Why Choose TYPPRO:`,
          `- 100% transparent government fee receipts with zero hidden charges`,
          `- Direct coordination with Dubai DET, ICP, GDRFA, MOHRE & Free Zones`,
          `- Dedicated corporate account manager from filing to final approval`,
          ``,
          `Contact Us:`,
          `Phone: +971 56 820 4558`,
          `Website: https://typpro.ae`,
        ].join("\n")
      : [
          `TYPPRO — Document Checklist (${activeService.name})`,
          `================================================`,
          `1. Clear passport copy of shareholder(s) / applicant(s)`,
          `2. UAE residence visa & Emirates ID copy (if resident)`,
          `3. Preferred business activities & 3 trade name options (for licensing)`,
          `4. Existing trade licence & MOA copy (for renewals / amendments / PRO)`,
          `5. Contact email and active UAE / international phone number`,
          ``,
          `Need assistance? Call +971 56 820 4558 for a free consultation.`,
        ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <aside
      aria-label="Service Sidebar"
      className="space-y-6 lg:sticky lg:top-[104px] lg:col-span-4"
    >
      {/* =====================================================================
          SIDEBAR CARD 1: Related Services Quick Navigation
          ===================================================================== */}
      <div className="rounded-[6px] bg-[#f6f6f6] p-5 sm:p-6">
        <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[#0a0a0a]">
          Request a Consultation
        </h3>

        {submitted ? (
          <div className="mt-4 rounded-[6px] border border-[#d70000]/20 bg-white p-5 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-[6px] bg-[#d70000] text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="mt-3 text-[14px] font-bold text-[#0a0a0a]">
              Inquiry Received
            </p>
            <p className="mt-1 text-[12.5px] leading-[1.6] text-[#555555]">
              Our UAE specialist will contact you shortly regarding{" "}
              <span className="font-semibold text-[#0a0a0a]">
                {formData.serviceType}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  fullName: "",
                  email: "",
                  phone: "",
                  serviceType: activeService.name,
                  message: "",
                });
              }}
              className="mt-4 cursor-pointer text-[12.5px] font-semibold text-[#d70000] underline underline-offset-4 hover:text-[#b50000]"
            >
              Send another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
            {/* Full Name */}
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                }
                className="w-full rounded-[6px] border border-[#e6e6e6] bg-white py-2.5 pl-3.5 pr-9 text-[13px] text-[#111111] placeholder:text-[#8c8c8c] focus:border-[#d70000] focus:outline-none"
              />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            {/* Email Address */}
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-[6px] border border-[#e6e6e6] bg-white py-2.5 pl-3.5 pr-9 text-[13px] text-[#111111] placeholder:text-[#8c8c8c] focus:border-[#d70000] focus:outline-none"
              />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>

            {/* Phone Number */}
            <div className="relative">
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-[6px] border border-[#e6e6e6] bg-white py-2.5 pl-3.5 pr-9 text-[13px] text-[#111111] placeholder:text-[#8c8c8c] focus:border-[#d70000] focus:outline-none"
              />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>

            {/* Service Type Select */}
            <div className="relative">
              <select
                aria-label="Service Type"
                value={formData.serviceType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    serviceType: e.target.value,
                  }))
                }
                className="w-full appearance-none rounded-[6px] border border-[#e6e6e6] bg-white py-2.5 pl-3.5 pr-9 text-[13px] text-[#333333] focus:border-[#d70000] focus:outline-none"
              >
                {allServices.map((svc) => (
                  <option key={svc.slug} value={svc.name}>
                    {svc.name}
                  </option>
                ))}
              </select>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {/* Message Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Write your message..."
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full rounded-[6px] border border-[#e6e6e6] bg-white py-2.5 pl-3.5 pr-9 text-[13px] text-[#111111] placeholder:text-[#8c8c8c] focus:border-[#d70000] focus:outline-none"
              />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden="true"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>

            {/* Error Feedback */}
            {error && (
              <p className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2] p-2.5 text-[12px] leading-snug text-[#991b1b]">
                {error}{" "}
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="font-semibold underline"
                >
                  {RECIPIENT_EMAIL}
                </a>
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="mt-1 w-full cursor-pointer rounded-[6px] bg-[#d70000] py-3 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#b50000] disabled:opacity-65"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>

      {/* =====================================================================
          SIDEBAR CARD 2: Dark Experience Promo CTA Card
          ===================================================================== */}
      <div className="relative overflow-hidden rounded-[6px] bg-[#0a0a0a] p-6 text-white sm:p-7">
        {/* Top-Left Decorative Red Radial Burst */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="pointer-events-none absolute left-0 top-0 h-16 w-16 text-[#d70000]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <line x1="8" y1="0" x2="18" y2="30" />
          <line x1="22" y1="0" x2="30" y2="26" />
          <line x1="0" y1="12" x2="26" y2="28" />
          <line x1="0" y1="26" x2="24" y2="36" />
          <line x1="36" y1="0" x2="40" y2="18" />
        </svg>

        {/* Bottom-Right Decorative Red Curved Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 110 80"
          className="pointer-events-none absolute bottom-0 right-0 h-16 w-24 text-[#d70000]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <ellipse cx="72" cy="64" rx="34" ry="18" transform="rotate(-24 72 64)" />
          <ellipse cx="78" cy="70" rx="28" ry="14" transform="rotate(-24 78 70)" />
          <ellipse cx="84" cy="76" rx="22" ry="10" transform="rotate(-24 84 76)" />
        </svg>

        <div className="relative z-10 pt-3">
          <h3 className="text-[19px] font-bold leading-[1.35] tracking-[-0.015em] text-white">
            We Have Over 10+ Years UAE Advisory Experience
          </h3>
          <p className="mt-2.5 text-[12.5px] leading-[1.65] text-white/75">
            Fast, compliant company formation, licensing, and PRO clearance across Dubai and the UAE.
          </p>

          <Link
            href="/contact"
            className="group mt-5 inline-flex items-center gap-4 rounded-[6px] bg-[#d70000] py-2 pl-5 pr-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#b50000]"
          >
            <span>Contact Us</span>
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
      </div>

      {/* =====================================================================
          SIDEBAR CARD 3: Service Inquiry / Consultation Form
          ===================================================================== */}
      <div className="rounded-[6px] bg-[#f6f6f6] p-5">
        <nav aria-label="Related Services" className="space-y-2.5">
          {relatedServices.map((item) => {
            const isCurrent = item.slug === activeService.slug;
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`group flex items-center justify-between gap-3 rounded-[6px] border bg-white px-4 py-2.5 text-[13.5px] transition-all duration-200 ${
                  isCurrent
                    ? "border-[#d70000] font-semibold text-[#0a0a0a] shadow-[0_2px_10px_rgba(215,0,0,0.08)]"
                    : "border-[#eaeaea] font-medium text-[#333333] hover:border-[#d70000]/60 hover:text-[#0a0a0a]"
                }`}
              >
                <span className="truncate">{item.name}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] transition-colors duration-200 ${
                    isCurrent
                      ? "bg-[#0a0a0a] text-white"
                      : "bg-[#d70000] text-white group-hover:bg-[#b50000]"
                  }`}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H9M17 7V15" />
                  </svg>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* =====================================================================
          SIDEBAR CARD 4: Service Brochure & Checklist Downloads
          ===================================================================== */}
      <div className="rounded-[6px] bg-[#f6f6f6] p-5 sm:p-6">
        <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[#0a0a0a]">
          Service Brochure
        </h3>
        <div className="mt-2 h-[2px] w-10 rounded-[6px] bg-[#d70000]" />

        <p className="mt-3 text-[12.5px] leading-[1.65] text-[#666666]">
          View our 2026 UAE corporate prospectus and service brochure for an easy-to-read guide on fees, timelines, and requirements.
        </p>

        <div className="mt-4 space-y-2.5">
          {/* PDF Brochure Download */}
          <button
            type="button"
            onClick={() => handleDownloadGuide("brochure")}
            className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] border border-[#e6e6e6] bg-white px-4 py-3 text-left transition-colors duration-200 hover:border-[#d70000]"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#d70000] text-white">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </span>
              <span className="text-[13px] font-semibold text-[#111111] group-hover:text-[#d70000]">
                PDF Download
              </span>
            </span>

            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#d4d4d4] text-[#555555] transition-colors group-hover:border-[#d70000] group-hover:text-[#d70000]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </span>
          </button>

          {/* Checklist Document Download */}
          <button
            type="button"
            onClick={() => handleDownloadGuide("checklist")}
            className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] border border-[#e6e6e6] bg-white px-4 py-3 text-left transition-colors duration-200 hover:border-[#0a0a0a]"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#0a0a0a] text-white">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              </span>
              <span className="text-[13px] font-semibold text-[#111111]">
                Document
              </span>
            </span>

            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#d4d4d4] text-[#555555] transition-colors group-hover:border-[#0a0a0a] group-hover:text-[#0a0a0a]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
