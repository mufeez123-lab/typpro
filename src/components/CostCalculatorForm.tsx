"use client";

import Link from "next/link";
import { useState } from "react";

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

export interface CostCalculatorFormProps {
  className?: string;
}

export default function CostCalculatorForm({
  className = "w-full rounded-[16px] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)] text-[#141724]",
}: CostCalculatorFormProps) {
  const [activeTab, setActiveTab] = useState<"mainland" | "freezone">(
    "mainland"
  );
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
    <div className={className}>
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
              <span className="text-[#646a80]">Licence ({jurisdiction})</span>
              <span className="shrink-0 font-semibold text-[#141724]">
                {formatAed(baseCost)}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 border-b border-[#f1f4f9] pb-2">
              <span className="text-[#646a80]">{activity}</span>
              <span className="shrink-0 font-semibold text-[#141724]">
                {activityCost === 0
                  ? "Included"
                  : `+${formatAed(activityCost)}`}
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
            *Indicative estimate including standard government &amp;
            registration fees.
          </p>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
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
            <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 py-4 transition-colors focus-within:border-[#e03a3e]">
              <label className="block text-[11px] font-medium text-[#717b96]">
                Business Activity
              </label>
              <div className="flex items-center justify-between">
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                >
                  <option value="Commercial & Trading">
                    Commercial &amp; Trading
                  </option>
                  <option value="Professional & Consultancy">
                    Professional &amp; Consultancy
                  </option>
                  <option value="Industrial & Manufacturing">
                    Industrial &amp; Manufacturing
                  </option>
                  <option value="E-Commerce & Digital Portal">
                    E-Commerce &amp; Digital Portal
                  </option>
                  <option value="General Trading">General Trading</option>
                  <option value="Tourism & Hospitality">
                    Tourism &amp; Hospitality
                  </option>
                  <option value="Logistics & Transport">
                    Logistics &amp; Transport
                  </option>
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
            <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 py-4 transition-colors focus-within:border-[#e03a3e]">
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
                      <option value="Dubai Mainland (DET)">
                        Dubai Mainland (DET)
                      </option>
                      <option value="Abu Dhabi Mainland (ADDED)">
                        Abu Dhabi Mainland (ADDED)
                      </option>
                      <option value="Sharjah Mainland (SEDD)">
                        Sharjah Mainland (SEDD)
                      </option>
                      <option value="Ajman Mainland">Ajman Mainland</option>
                    </>
                  ) : (
                    <>
                      <option value="IFZA Dubai Free Zone">
                        IFZA Dubai Free Zone
                      </option>
                      <option value="Meydan Free Zone">Meydan Free Zone</option>
                      <option value="DMCC Free Zone">DMCC Free Zone</option>
                      <option value="Dubai South (DWC)">
                        Dubai South (DWC)
                      </option>
                      <option value="SHAMS Sharjah Free Zone">
                        SHAMS Sharjah Free Zone
                      </option>
                      <option value="RAKEZ (Ras Al Khaimah)">
                        RAKEZ (Ras Al Khaimah)
                      </option>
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
            <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 py-4 transition-colors focus-within:border-[#e03a3e]">
              <label className="block text-[11px] font-medium text-[#717b96]">
                Visas Required
              </label>
              <div className="flex items-center justify-between">
                <select
                  value={visas}
                  onChange={(e) => setVisas(e.target.value)}
                  className="w-full text-[13.5px] font-medium text-[#141724] bg-transparent focus:outline-none cursor-pointer appearance-none pr-3"
                >
                  <option value="0 Visas (License Only)">
                    0 Visas (License Only)
                  </option>
                  <option value="1 Visa (Investor / Partner)">
                    1 Visa (Investor / Partner)
                  </option>
                  <option value="2 Visas (Partner + Employee)">
                    2 Visas (Partner + Employee)
                  </option>
                  <option value="3 Visas">3 Visas</option>
                  <option value="4 Visas">4 Visas</option>
                  <option value="5+ Visas (Corporate Quota)">
                    5+ Visas (Corporate Quota)
                  </option>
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
            <div className="relative rounded-[8px] border border-[#e2e8f0] bg-white px-3.5 py-4 transition-colors focus-within:border-[#e03a3e]">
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
  );
}
