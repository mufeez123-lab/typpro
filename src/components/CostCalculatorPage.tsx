import CostCalculatorForm from "@/components/CostCalculatorForm";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import ServiceBottomCtaSection from "@/components/Services/ServiceBottomCtaSection";
import ServiceFeaturesSection from "@/components/Services/ServiceFeaturesSection";
import ServiceProgressSection from "@/components/Services/ServiceProgressSection";
import ServiceSidebar from "@/components/Services/ServiceSidebar";
import {
  SERVICES_DATA,
  type ServiceFeatureItem,
  type ServiceProgressStep,
  getSidebarServices,
} from "@/data/servicesData";

const CALCULATOR_FEATURES: [
  ServiceFeatureItem,
  ServiceFeatureItem,
  ServiceFeatureItem,
  ServiceFeatureItem,
] = [
  {
    number: "1",
    title: "Transparent Government Fees",
    description:
      "Every estimate reflects real DET Mainland and UAE Free Zone authority schedules with clear, itemized licence, visa, and workspace breakdowns.",
    iconKey: "quality",
  },
  {
    number: "2",
    title: "Jurisdiction Comparison",
    description:
      "Instantly compare Dubai, Abu Dhabi, Sharjah, and top Free Zones like IFZA, Meydan, DMCC, and RAKEZ side by side before committing.",
    iconKey: "experts",
  },
  {
    number: "3",
    title: "Fast 2–5 Day Issuance",
    description:
      "Once your package is confirmed, our PRO team handles trade name reservation, initial approvals, and final licence issuance without delays.",
    iconKey: "delivery",
  },
  {
    number: "4",
    title: "Zero Hidden Setup Charges",
    description:
      "No surprise typing fees or hidden sponsorships. Receive an all-inclusive written quotation tailored to your exact activity and visa quota.",
    iconKey: "cost",
  },
];

const CALCULATOR_STEPS: [
  ServiceProgressStep,
  ServiceProgressStep,
  ServiceProgressStep,
  ServiceProgressStep,
] = [
  {
    stepNumber: "Step 01",
    title: "Configure Your Setup",
    description:
      "Choose Mainland or Free Zone, pick your business activity, visa allocation, and workspace option in the calculator.",
    bullets: [
      "Select DET Mainland or leading UAE Free Zones",
      "Match your exact commercial or consultancy activity",
      "Estimate investor and employee visa quotas",
      "Choose between flexi desk, office, or warehouse",
    ],
    accent: "dark",
  },
  {
    stepNumber: "Step 02",
    title: "Review Itemized Estimate",
    description:
      "View your instant indicative breakdown in both AED and USD along with expected government turnaround time.",
    bullets: [
      "Base licence & registration fee breakdown",
      "Activity & external approval adjustments",
      "Office space, Ejari, or flexi-desk inclusion",
      "Instant AED & USD totals with estimated timeline",
    ],
    accent: "red",
  },
  {
    stepNumber: "Step 03",
    title: "Confirm Exact Quotation",
    description:
      "Share your estimate with a TYPPRO setup specialist to lock in promotions and confirm any activity-specific approvals.",
    bullets: [
      "Verify 100% foreign ownership eligibility",
      "Apply active Free Zone & Mainland promotions",
      "Confirm external ministry clearances if needed",
      "Receive a formal written invoice & timeline",
    ],
    accent: "red",
  },
  {
    stepNumber: "Step 04",
    title: "Launch Your UAE Company",
    description:
      "We execute trade name reservation, MOA signing, licence issuance, residency visas, and corporate bank introductions.",
    bullets: [
      "Trade licence & establishment card issuance",
      "Medical test, Emirates ID & residency stamping",
      "Dedicated UAE corporate banking assistance",
      "Ongoing PRO, VAT & corporate tax support",
    ],
    accent: "dark",
  },
];

const CALCULATOR_FAQS: FaqItem[] = [
  {
    question: "How accurate is the UAE business setup cost calculator?",
    answer:
      "Our calculator uses current Dubai DET Mainland and leading UAE Free Zone fee schedules to give you a reliable indicative budget in AED and USD. Final exact pricing depends on specific activity codes, number of shareholders, and any third-party ministry approvals.",
  },
  {
    question: "What is included in the estimated business setup cost?",
    answer:
      "The estimate covers your base trade licence registration, selected business activity category, investor or employee visa allocation, and your chosen workspace option (from included Flexi Desk to physical Ejari office or warehouse).",
  },
  {
    question: "What is the cheapest way to start a company in the UAE?",
    answer:
      "Zero-visa Free Zone packages in authorities such as SHAMS or RAKEZ start from around AED 5,750–6,500, while Dubai Mainland licences with 100% foreign ownership start from AED 10,000 depending on your activity.",
  },
  {
    question: "Are there any hidden fees when setting up through TYPPRO?",
    answer:
      "No. Before you pay anything, our consultants provide a fully itemized written quotation detailing every government voucher, typing charge, and PRO fee so there are zero surprises.",
  },
];

export default function CostCalculatorPage() {
  const packageService =
    SERVICES_DATA.find((s) => s.slug === "trade-licence-application") ??
    SERVICES_DATA[0];
  const relatedServices = getSidebarServices(packageService);

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* =====================================================================
          SECTION 1: Hero Header (Matches Services Page Template)
          ===================================================================== */}
      <section
        aria-label="UAE Business Setup Cost Calculator"
        className="w-full bg-white"
      >
        <div className="relative overflow-hidden">
          {/* Right-Side Decorative Rotating Quarter Circle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 150 150"
            className="pointer-events-none select-none absolute bottom-0 right-0 z-0 h-auto w-[140px] sm:w-[200px] lg:w-[265px] xl:w-[295px]"
          >
            <circle
              cx="200"
              cy="200"
              r="180"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="54"
              strokeDasharray="267 267"
              strokeLinecap="butt"
              className="animate-spin-slow"
              style={{ transformOrigin: "200px 200px" }}
            />
          </svg>

          {/* Main 2-Column Content Container */}
          <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-12 pb-10 sm:px-10 sm:pt-28 sm:pb-24 lg:px-16 lg:pt-32 lg:pb-28">
            <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Column: Infinite-Rotating Ring Image + Title */}
              <div className="relative lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none opacity-55 select-none absolute -left-4 top-[18px] z-0 h-[88px] w-[88px] -translate-y-1/2 sm:-left-11 sm:top-[28px] sm:h-[150px] sm:w-[150px] lg:-left-14 lg:top-[32px] lg:h-[172px] lg:w-[172px]"
                >
                  <div
                    className="animate-spin-slow h-full w-full bg-[#f0f0f0]"
                    style={{
                      WebkitMaskImage: "url('/images/icon.png')",
                      maskImage: "url('/images/icon.png')",
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                </div>

                <h1 className="relative z-10 text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0a0a0a] sm:text-[46px] lg:text-[52px] xl:text-[56px]">
                  Cost Calculator
                </h1>
              </div>

              {/* Right Column: Intro Paragraph */}
              <div className="relative z-10 lg:col-span-5 lg:col-start-8 lg:pt-5">
                <p className="max-w-[440px] text-[14.5px] font-normal leading-[1.78] text-[#3a3a3a] sm:text-[15.5px]">
                  Estimate your Dubai Mainland or UAE Free Zone company setup
                  cost in seconds. Choose your business activity, jurisdiction,
                  visa quota, and workspace to get an instant, transparent
                  breakdown with zero hidden fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: Main Body (Left Calculator & Sections + Right Sticky Sidebar)
          ===================================================================== */}
      <section
        aria-label="Business Setup Cost Calculator Tool"
        className="w-full bg-white pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="space-y-10 sm:space-y-12 lg:col-span-8">
              {/* Sub-Section 2.1: Interactive Cost Calculator Form (Same as Homepage) */}
              <section aria-label="Calculate Your Setup Cost" className="w-full">
                <div className="overflow-hidden rounded-[6px] border border-[#eaeaea] bg-[#f7f7f7] p-5 sm:p-8 lg:p-10">
                 

                  {/* Same Cost Calculator Form Component as Homepage */}
                  <CostCalculatorForm className="w-full rounded-[6px] border border-[#e5e7eb] bg-white p-6 sm:p-7 shadow-[0_12px_36px_rgba(15,23,42,0.06)] text-[#141724]" />
                </div>

                {/* Overview Narrative Below Calculator (Matching ServiceOverviewSection Rhythm) */}
                <h2 className="mt-8 text-[24px] font-bold leading-[1.24] tracking-[-0.02em] text-[#0a0a0a] sm:text-[28px] lg:text-[32px]">
                  Plan Your UAE Company Formation Budget with Full Clarity
                </h2>

                <div className="mt-4 space-y-4 text-[14.5px] font-normal leading-[1.82] text-[#4a4a4a] sm:text-[15px]">
                  <p>
                    Launching a company in Dubai or any UAE emirate involves
                    several moving parts—trade licence category, jurisdiction
                    authority fees, residency visa quotas, and workspace or
                    Ejari requirements. Our interactive cost calculator brings
                    these figures together so you can forecast your exact setup
                    investment before submitting a single application.
                  </p>
                  <p>
                    Whether you need 100% foreign-owned Mainland access across
                    the UAE market or a cost-effective Free Zone package with
                    flexi-desk facilities, TYPPRO&apos;s licensing specialists
                    validate your activity codes and secure all government
                    clearances swiftly with itemized official receipts.
                  </p>
                </div>
              </section>

              {/* Sub-Section 2.2: Key Features & Benefits */}
              <ServiceFeaturesSection features={CALCULATOR_FEATURES} />

              {/* Sub-Section 2.3: Working Progress */}
              <ServiceProgressSection steps={CALCULATOR_STEPS} />

              {/* Sub-Section 2.4: Bottom CTA Banner */}
              <ServiceBottomCtaSection heading="Ready to Lock In Your Exact UAE Setup Quote?" />

              {/* Sub-Section 2.5: Cost Calculator FAQs */}
              <FaqSection faqs={CALCULATOR_FAQS} variant="compact" />
            </div>

            {/* Right Sidebar Column: Sticky & Non-Scrollable */}
            <ServiceSidebar
              activeService={packageService}
              relatedServices={relatedServices}
              allServices={SERVICES_DATA}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
