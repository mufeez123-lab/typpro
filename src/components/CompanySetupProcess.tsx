"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProcessStep {
  number: string;
  title: string;
  description: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Finalize Business Activity",
    description:
      "Select from DET-approved activities or a combination that suits you. Share your business idea with our experts and they will suggest the appropriate business activity.",
  },
  {
    number: "02",
    title: "Pick Right Jurisdiction",
    description:
      "You can start on either UAE mainland, free zone, or offshore, based on your specific needs. Each jurisdiction offers unique benefits.",
  },
  {
    number: "03",
    title: "Decide Legal Structure",
    description:
      "Choose the appropriate structure, such as LLC, Sole Proprietorship, FZC, FZE, or another option. Structure impacts the ownership and taxation of business.",
  },
  {
    number: "04",
    title: "Register Trade Name",
    description:
      "Your company name should be unique and compliant with UAE regulations. You can tell us your favorite options and most suitable will get registered.",
  },
  {
    number: "05",
    title: "Choose Office Space",
    description:
      "Lease the right workspace for your business and complete the Ejari registration. TYPPRO business centers offer luxurious office space at prime locations.",
  },
  {
    number: "06",
    title: "Apply For Trade License",
    description: (
      <>
        We will get your <span className="font-semibold text-[#e04f2d]">NOC</span> if UAE
        resident from DET or free zone along with other external approvals for business
        license, ensuring smooth application.
      </>
    ),
  },
  {
    number: "07",
    title: "Get Your Visa",
    description:
      "Next, we will get your residency visa. This includes medical tests and Emirates ID processing. You can then sponsor your family and staff.",
  },
  {
    number: "08",
    title: "Set Up Banking",
    description:
      "TYPPRO has partnered with the best UAE banks. We will open your corporate bank account and get you operational faster.",
  },
];

const JURISDICTION_BASE_COST: Record<string, number> = {
  "Dubai Mainland (DET)": 10000,
  "Abu Dhabi Mainland (ADDED)": 9500,
  "Sharjah Mainland (SEDD)": 8800,
  "Ajman Mainland": 8000,
  "IFZA Dubai Free Zone": 12900,
  "Meydan Free Zone": 12500,
  "DMCC Free Zone": 20500,
  "Dubai South (DWC)": 14500,
  "SHAMS Sharjah Free Zone": 5750,
  "RAKEZ (Ras Al Khaimah)": 6500,
};

const ACTIVITY_COST: Record<string, number> = {
  "Commercial & Trading": 0,
  "Professional & Consultancy": 0,
  "E-Commerce & Digital Portal": 500,
  "Logistics & Transport": 2000,
  "Tourism & Hospitality": 3000,
  "General Trading": 3500,
  "Industrial & Manufacturing": 4500,
};

const VISA_COST: Record<string, number> = {
  "0 Visas (License Only)": 0,
  "1 Visa (Investor / Partner)": 4500,
  "2 Visas (Partner + Employee)": 8800,
  "3 Visas": 13000,
  "4 Visas": 17200,
  "5+ Visas (Corporate Quota)": 22500,
};

const OFFICE_COST: Record<string, number> = {
  "Virtual Office / Flexi Desk (Included)": 0,
  "Dedicated Coworking Desk": 6500,
  "Physical Commercial Office (Ejari)": 18000,
  "Warehouse / Industrial Unit": 35000,
};

const AED_TO_USD_RATE = 3.6725;

function formatAed(amount: number) {
  return `AED ${amount.toLocaleString("en-US")}`;
}

export default function CompanySetupProcess() {
  const [activeTab, setActiveTab] = useState<"mainland" | "freezone">("mainland");
  const [activity, setActivity] = useState("Commercial & Trading");
  const [jurisdiction, setJurisdiction] = useState("Dubai Mainland (DET)");
  const [visas, setVisas] = useState("1 Visa (Investor / Partner)");
  const [office, setOffice] = useState("Virtual Office / Flexi Desk (Included)");
  const [showEstimate, setShowEstimate] = useState(false);

  const baseCost = JURISDICTION_BASE_COST[jurisdiction] ?? 10000;
  const activityCost = ACTIVITY_COST[activity] ?? 0;
  const visaCost = VISA_COST[visas] ?? 0;
  const officeCost = OFFICE_COST[office] ?? 0;
  const totalAed = baseCost + activityCost + visaCost + officeCost;
  const totalUsd = Math.round(totalAed / AED_TO_USD_RATE);
  const turnaround =
    activeTab === "mainland" ? "2–4 Business Days" : "3–5 Business Days";

  return (
    <section className="relative w-full bg-[#d70000]">
      {/* Top White Strip Background (so the top portion of the banner rests on white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-[240px] sm:h-[280px] lg:h-[300px] bg-white"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] sm:max-w-[1540px] px-5 pt-6 sm:px-10 sm:pt-10 lg:px-12 lg:pt-12 pb-16 sm:pb-32">
        {/* PART 1: Top Hero / Flight Booking Banner with Overhanging Widget */}
        <div className="relative w-full">
          {/* Banner Main Container */}
          <div className="relative min-h-[360px] sm:min-h-[480px] lg:min-h-[550px] w-full overflow-hidden rounded-[10px] ">
            {/* Background Photography: Dubai Skyline / Business Center */}
            <div className="pointer-events-none absolute inset-0 z-0 select-none">
              <Image
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80"
                alt="Dubai modern commercial center and business district"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
                unoptimized
              />
              {/* Dark warm gradient scrim for legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#d70000]/100 via-[#d70000]/20 to-black/20"
              />
            </div>

            {/* Left Column Content: Play Button, Heading, CTA */}
            <div className="relative z-10 flex min-h-[360px] sm:min-h-[480px] lg:min-h-[470px] flex-col justify-center p-6 sm:p-12 lg:w-[60%] lg:p-18">
              {/* Play Button */}
              <button
                type="button"
                aria-label="Watch video"
                className="group/play mb-6 sm:mb-8 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-white/30 focus:outline-none"
              >
                <svg
                  className="ml-0.5 h-5 w-5 fill-[#e03a3e] text-[#e03a3e] transition-transform duration-200 group-hover/play:scale-110"
                  viewBox="0 0 24 24"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </button>

              {/* Banner Heading */}
              <h3 className="max-w-[460px] text-[26px] font-semibold  tracking-[-0.02em] text-white sm:text-[55px] sm:leading-[1.05]">
                Business Setup
                
                in UAE-Calculate
                
                Your Cost Now
              </h3>

              {/* Get Started Button */}
              <div className="mt-8">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-white px-7 py-3 text-[13px] font-bold uppercase tracking-wider text-[#d70000] hover:text-white shadow-[0_6px_20px_rgba(224,58,62,0.4)] transition-all duration-200 hover:bg-[#d70000] hover:shadow-[0_8px_24px_rgba(224,58,62,0.5)]"
                >
                  <span>GET STARTED</span>
                  <span aria-hidden="true">&gt;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Floating White Booking Widget (protruding past the bottom of the banner on desktop) */}
          <div className="mt-8 lg:mt-0 lg:absolute lg:right-12 lg:top-8 lg:w-[500px] lg:z-20">
            <div className="w-full rounded-[16px] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)] text-[#141724]">
              {/* Tabs: Mainland | Free Zone */}
              <div className="flex items-center justify-between border-b border-[#edf0f5]">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("mainland");
                      setJurisdiction("Dubai Mainland (DET)");
                      setShowEstimate(false);
                    }}
                    className={`relative cursor-pointer pb-3 text-[14px] font-semibold transition-colors duration-200 ${
                      activeTab === "mainland"
                        ? "text-[#141724]"
                        : "text-[#8a91a5] hover:text-[#141724]"
                    }`}
                  >
                    <span>Mainland</span>
                    {activeTab === "mainland" && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#d70000]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("freezone");
                      setJurisdiction("IFZA Dubai Free Zone");
                      setShowEstimate(false);
                    }}
                    className={`ml-8 relative cursor-pointer pb-3 text-[14px] font-semibold transition-colors duration-200 ${
                      activeTab === "freezone"
                        ? "text-[#141724]"
                        : "text-[#8a91a5] hover:text-[#141724]"
                    }`}
                  >
                    <span>Free Zone</span>
                    {activeTab === "freezone" && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#d70000]" />
                    )}
                  </button>
                </div>

                {showEstimate && (
                  <button
                    type="button"
                    onClick={() => setShowEstimate(false)}
                    className="cursor-pointer pb-3 text-[12px] font-semibold text-[#d70000] transition-colors hover:text-[#990000]"
                  >
                    ← Edit
                  </button>
                )}
              </div>

              {showEstimate ? (
                /* Calculated Cost Breakdown View */
                <div className="mt-5">
                  <div className="rounded-[10px] border border-[#d70000]/15 bg-[#fff6f6] p-4 text-center">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#d70000]">
                      Estimated Setup Cost
                    </span>
                    <p className="mt-1 text-[30px] font-bold leading-tight tracking-tight text-[#141724]">
                      {formatAed(totalAed)}
                    </p>
                    <p className="mt-0.5 text-[12px] font-medium text-[#646a80]">
                      Approx. USD ${totalUsd.toLocaleString("en-US")} • {turnaround}
                    </p>
                  </div>

                  {/* Itemized Breakdown */}
                  <div className="mt-4 space-y-2.5 text-[12.5px]">
                    <div className="flex items-start justify-between gap-3 border-b border-[#f1f4f9] pb-2">
                      <span className="text-[#646a80]">
                        Licence ({jurisdiction})
                      </span>
                      <span className="shrink-0 font-semibold text-[#141724]">
                        {formatAed(baseCost)}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 border-b border-[#f1f4f9] pb-2">
                      <span className="text-[#646a80]">{activity}</span>
                      <span className="shrink-0 font-semibold text-[#141724]">
                        {activityCost === 0 ? "Included" : `+${formatAed(activityCost)}`}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 border-b border-[#f1f4f9] pb-2">
                      <span className="text-[#646a80]">{visas}</span>
                      <span className="shrink-0 font-semibold text-[#141724]">
                        {visaCost === 0 ? "AED 0" : `+${formatAed(visaCost)}`}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 pb-1">
                      <span className="text-[#646a80]">{office}</span>
                      <span className="shrink-0 font-semibold text-[#141724]">
                        {officeCost === 0 ? "Included" : `+${formatAed(officeCost)}`}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] leading-snug text-[#8a91a5]">
                    *Indicative estimate including standard government &amp; registration fees.
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowEstimate(false)}
                      className="cursor-pointer rounded-[6px] border border-[#e2e8f0] px-4 py-3 text-[12.5px] font-bold uppercase tracking-wider text-[#141724] transition-colors hover:bg-[#f8fafc]"
                    >
                      Edit
                    </button>
                    <Link
                      href="/contact"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-[6px] bg-[#d70000] py-3 text-[12.5px] font-bold uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(224,58,62,0.35)] transition-all duration-200 hover:bg-[#c62828] hover:shadow-[0_6px_18px_rgba(224,58,62,0.45)]"
                    >
                      <span>GET EXACT QUOTE</span>
                      <span aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Form Fields Stack */}
                  <div className="mt-5 space-y-3.5">
                    {/* Business Activity */}
                    <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-2 sm:py-4 py-4 transition-colors focus-within:border-[#e03a3e]">
                      <label className="block text-[11px] font-medium text-[#717b96]">
                        Business Activity
                      </label>
                      <div className="flex items-center justify-between">
                        <select
                          value={activity}
                          onChange={(e) => setActivity(e.target.value)}
                          className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                        >
                          <option value="Commercial & Trading">Commercial &amp; Trading</option>
                          <option value="Professional & Consultancy">Professional &amp; Consultancy</option>
                          <option value="Industrial & Manufacturing">Industrial &amp; Manufacturing</option>
                          <option value="E-Commerce & Digital Portal">E-Commerce &amp; Digital Portal</option>
                          <option value="General Trading">General Trading</option>
                          <option value="Tourism & Hospitality">Tourism &amp; Hospitality</option>
                          <option value="Logistics & Transport">Logistics &amp; Transport</option>
                        </select>
                        <svg
                          className="h-4 w-4 shrink-0 text-[#8a91a5] pointer-events-none"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Jurisdiction */}
                    <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 sm:py-4 py-4 transition-colors focus-within:border-[#e03a3e]">
                      <label className="block text-[11px] font-medium text-[#717b96]">
                        Jurisdiction
                      </label>
                      <div className="flex items-center justify-between">
                        <select
                          value={jurisdiction}
                          onChange={(e) => setJurisdiction(e.target.value)}
                          className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                        >
                          {activeTab === "mainland" ? (
                            <>
                              <option value="Dubai Mainland (DET)">Dubai Mainland (DET)</option>
                              <option value="Abu Dhabi Mainland (ADDED)">Abu Dhabi Mainland (ADDED)</option>
                              <option value="Sharjah Mainland (SEDD)">Sharjah Mainland (SEDD)</option>
                              <option value="Ajman Mainland">Ajman Mainland</option>
                            </>
                          ) : (
                            <>
                              <option value="IFZA Dubai Free Zone">IFZA Dubai Free Zone</option>
                              <option value="Meydan Free Zone">Meydan Free Zone</option>
                              <option value="DMCC Free Zone">DMCC Free Zone</option>
                              <option value="Dubai South (DWC)">Dubai South (DWC)</option>
                              <option value="SHAMS Sharjah Free Zone">SHAMS Sharjah Free Zone</option>
                              <option value="RAKEZ (Ras Al Khaimah)">RAKEZ (Ras Al Khaimah)</option>
                            </>
                          )}
                        </select>
                        <svg
                          className="h-4 w-4 shrink-0 text-[#8a91a5] pointer-events-none"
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
                    </div>

                    {/* Visas Required */}
                    <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 sm:py-4 py-4 transition-colors focus-within:border-[#e03a3e]">
                      <label className="block text-[11px] font-medium text-[#717b96]">
                        Visas Required
                      </label>
                      <div className="flex items-center justify-between">
                        <select
                          value={visas}
                          onChange={(e) => setVisas(e.target.value)}
                          className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                        >
                          <option value="0 Visas (License Only)">0 Visas (License Only)</option>
                          <option value="1 Visa (Investor / Partner)">1 Visa (Investor / Partner)</option>
                          <option value="2 Visas (Partner + Employee)">2 Visas (Partner + Employee)</option>
                          <option value="3 Visas">3 Visas</option>
                          <option value="4 Visas">4 Visas</option>
                          <option value="5+ Visas (Corporate Quota)">5+ Visas (Corporate Quota)</option>
                        </select>
                        <svg
                          className="h-4 w-4 shrink-0 text-[#8a91a5] pointer-events-none"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Office Space */}
                    <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 sm:py-4 py-4 transition-colors focus-within:border-[#e03a3e]">
                      <label className="block text-[11px] font-medium text-[#717b96]">
                        Office Space
                      </label>
                      <div className="flex items-center justify-between">
                        <select
                          value={office}
                          onChange={(e) => setOffice(e.target.value)}
                          className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                        >
                          <option value="Virtual Office / Flexi Desk (Included)">
                            Virtual Office / Flexi Desk (Included)
                          </option>
                          <option value="Dedicated Coworking Desk">
                            Dedicated Coworking Desk
                          </option>
                          <option value="Physical Commercial Office (Ejari)">
                            Physical Commercial Office (Ejari)
                          </option>
                          <option value="Warehouse / Industrial Unit">
                            Warehouse / Industrial Unit
                          </option>
                        </select>
                        <svg
                          className="h-4 w-4 shrink-0 text-[#8a91a5] pointer-events-none"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Calculate Button */}
                  <button
                    type="button"
                    onClick={() => setShowEstimate(true)}
                    className="mt-5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[6px] bg-[#d70000] py-3.5 text-[13.5px] font-bold uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(224,58,62,0.35)] transition-all duration-200 hover:bg-[#c62828] hover:shadow-[0_6px_18px_rgba(224,58,62,0.45)]"
                  >
                    <span>CALCULATE NOW</span>
                    <span aria-hidden="true">&gt;</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* PART 2: Simplified Process of Company Setup in UAE (3x3 Grid) */}
        <div className="mt-14 sm:mt-24 lg:mt-28">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-2 lg:grid-cols-3">
            {/* Slot 1: Section Title Block */}
            <div className="flex flex-col justify-center pb-2 pr-4 md:pb-0 ">
              <h2 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-white sm:text-[38px] ">
                Simplified Process of
                <br />
                Company Setup in
                <br />
                UAE
              </h2>

              <p className="mt-4  text-[13.5px] sm:text-[15px] font-medium leading-[1.68] text-white">
                If you choose our Dubai business setup services, this is how we will assist
                you:
              </p>
            </div>

            {/* Slots 2 - 9: Process Step Cards 01 to 08 */}
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="group flex flex-col justify-between rounded-[10px] border border-white/[0.07] bg-white py-6 px-2 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-xl sm:py-10 sm:px-5"
              >
                <div>
                  {/* Card Top: Number (Orange-Red) + Diagonal Arrow (Top Right) */}
                  <div className="flex items-center justify-between">
                    <span className="text-[22px] font-semibold text-[#d70000] sm:text-[35px]">
                      {step.number}
                    </span>

                    <span className="text-[#828ca4] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d70000]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </div>

                  {/* Card Title */}
                  <h4 className="mt-4 text-[18.5px] font-bold leading-snug tracking-[-0.015em] transition-colors duration-200 text-[#d70000] sm:text-[17px]">
                    {step.title}
                  </h4>

                  {/* Card Description */}
                  <p className="mt-2.5 text-[12.4px] font-medium leading-[1.68] text-[#d70000] sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
