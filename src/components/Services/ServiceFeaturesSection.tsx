import type { ServiceFeatureItem } from "@/data/servicesData";

interface ServiceFeaturesSectionProps {
  features: [
    ServiceFeatureItem,
    ServiceFeatureItem,
    ServiceFeatureItem,
    ServiceFeatureItem,
  ];
}

function FeatureIcon({ iconKey }: { iconKey: ServiceFeatureItem["iconKey"] }) {
  switch (iconKey) {
    case "quality":
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#111111]"
          aria-hidden="true"
        >
          <path d="M18 4L6 9v8c0 7.4 5.1 13.6 12 15 6.9-1.4 12-7.6 12-15V9L18 4Z" />
          <path d="M13 18l3.5 3.5L23.5 14.5" />
        </svg>
      );
    case "experts":
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#111111]"
          aria-hidden="true"
        >
          <circle cx="18" cy="12" r="5" />
          <path d="M8 29c0-5 4.5-8.5 10-8.5s10 3.5 10 8.5" />
          <path d="M13 8.5c1.2-2.2 3.1-3.5 5-3.5s3.8 1.3 5 3.5" />
          <line x1="18" y1="20.5" x2="18" y2="29" />
        </svg>
      );
    case "delivery":
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#111111]"
          aria-hidden="true"
        >
          <rect x="6" y="8" width="24" height="22" rx="2.5" />
          <line x1="12" y1="5" x2="12" y2="10" />
          <line x1="24" y1="5" x2="24" y2="10" />
          <line x1="6" y1="14" x2="30" y2="14" />
          <path d="M18 18v5l3 2" />
        </svg>
      );
    case "cost":
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#111111]"
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="12" />
          <path d="M14.5 14.5c0-1.6 1.6-2.8 3.5-2.8s3.5 1.1 3.5 2.7c0 1.7-1.4 2.3-3.5 2.9-2.1.6-3.5 1.3-3.5 3 0 1.6 1.6 2.8 3.5 2.8s3.5-1.2 3.5-2.8" />
          <line x1="18" y1="9.5" x2="18" y2="11.7" />
          <line x1="18" y1="23.1" x2="18" y2="26" />
        </svg>
      );
  }
}

export default function ServiceFeaturesSection({
  features,
}: ServiceFeaturesSectionProps) {
  return (
    <section aria-label="Key Features and Benefits" className="w-full">
      <h2 className="text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0a0a0a] sm:text-[26px] lg:text-[28px]">
        Key Features and Benefits
      </h2>

      {/* 2x2 Divided Border Grid */}
      <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#e5e5e5] bg-white sm:grid-cols-2">
        {features.map((feature, index) => {
          const borderClasses = [
            "border-b border-[#e5e5e5] sm:border-r",
            "border-b border-[#e5e5e5]",
            "border-b border-[#e5e5e5] sm:border-b-0 sm:border-r",
            "",
          ][index];

          return (
            <div
              key={feature.number}
              className={`group p-6 transition-colors duration-200 hover:bg-[#fafafa] sm:p-7 ${borderClasses}`}
            >
              <div className="inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <FeatureIcon iconKey={feature.iconKey} />
              </div>

              <h3 className="mt-4 text-[15.5px] font-bold leading-snug text-[#0a0a0a]">
                {feature.number}. {feature.title}
              </h3>

              <p className="mt-2.5 text-[13.5px] font-normal leading-[1.75] text-[#555555]">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
