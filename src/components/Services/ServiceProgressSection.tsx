import type { ServiceProgressStep } from "@/data/servicesData";

interface ServiceProgressSectionProps {
  steps: [
    ServiceProgressStep,
    ServiceProgressStep,
    ServiceProgressStep,
    ServiceProgressStep,
  ];
}

export default function ServiceProgressSection({
  steps,
}: ServiceProgressSectionProps) {
  return (
    <section aria-label="Working Progress" className="w-full">
      <h2 className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0a0a0a] sm:text-[26px] lg:text-[28px]">
        Working Progress
      </h2>

      {/* 2x2 Step Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {steps.map((step) => {
          const isRed = step.accent === "red";
          return (
            <div
              key={step.stepNumber}
              className="group flex overflow-hidden rounded-[6px] bg-[#f7f7f7] transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              {/* Left Vertical Step Strip */}
              <div
                className={`relative flex w-[46px] shrink-0 items-center justify-center overflow-hidden sm:w-[50px] ${
                  isRed ? "bg-[#d70000]" : "bg-[#0a0a0a]"
                }`}
              >
                {/* Subtle Geometric Line Accent at Top of Red Strips (Reference Design) */}
                {isRed && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 56 80"
                    className="pointer-events-none absolute left-0 top-0 h-20 w-full text-black/20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M0 10 L42 36 L14 68 L0 54" />
                    <path d="M12 0 L52 28 L26 60" />
                    <line x1="0" y1="26" x2="36" y2="14" />
                  </svg>
                )}

                <span className="relative z-10 rotate-180 text-[15px] font-bold tracking-[0.04em] text-white [writing-mode:vertical-rl]">
                  {step.stepNumber}
                </span>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 p-5 sm:p-6">
                <h3 className="text-[15.5px] font-bold leading-snug text-[#0a0a0a]">
                  {step.title}
                </h3>

                <p className="mt-2 text-[13px] font-normal leading-[1.68] text-[#555555]">
                  {step.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {step.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-[12.5px] leading-[1.5] text-[#4b5563]"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#d70000"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
