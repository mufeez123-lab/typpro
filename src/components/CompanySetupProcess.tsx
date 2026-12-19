"use client";

import Image from "next/image";
import Link from "next/link";
import CostCalculatorForm from "./CostCalculatorForm";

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

export default function CompanySetupProcess() {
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
            <div className="relative z-10 flex min-h-[360px] sm:min-h-[480px] lg:min-h-[470px] flex-col justify-center p-6 sm:p-12 lg:w-[52%] lg:p-12 xl:w-[60%] xl:p-18">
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
          <div className="mt-8 lg:mt-0 lg:absolute lg:right-6 lg:top-8 lg:w-[400px] xl:right-12 xl:w-[500px] lg:z-20">
            <CostCalculatorForm />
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
                  <p className="mt-2.5 text-[13.5px] sm:text-[16px] font-medium leading-[1.68] text-[#d70000] ">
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
