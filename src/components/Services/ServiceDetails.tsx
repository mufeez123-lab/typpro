import Image from "next/image";
import {
  SERVICES_DATA,
  ServiceItem,
  getServiceBySlug,
  getServiceDetailContent,
  getServiceExtendedSections,
  getSidebarServices,
} from "@/data/servicesData";
import ServiceBottomCtaSection from "./ServiceBottomCtaSection";
import ServiceFaqSection from "./ServiceFaqSection";
import ServiceFeaturesSection from "./ServiceFeaturesSection";
import ServiceHighlightsSection from "./ServiceHighlightsSection";
import ServiceOverviewSection from "./ServiceOverviewSection";
import ServiceProgressSection from "./ServiceProgressSection";
import ServiceShowcaseSection from "./ServiceShowcaseSection";
import ServiceSidebar from "./ServiceSidebar";
import ServiceSupportSection from "./ServiceSupportSection";

export interface ServiceDetailsProps {
  slug?: string;
  service?: ServiceItem;
}

export default function ServiceDetails({ slug, service }: ServiceDetailsProps) {
  const activeService =
    service ?? (slug ? getServiceBySlug(slug) : undefined) ?? SERVICES_DATA[0];

  const detailContent = getServiceDetailContent(activeService);
  const extendedSections = getServiceExtendedSections(activeService);
  const relatedServices = getSidebarServices(activeService);

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* =====================================================================
          SECTION 1: Service Hero Header
          ===================================================================== */}
      <section aria-label={activeService.name} className="w-full bg-white">
        {/* Upper Hero Area */}
        <div className="relative overflow-hidden">
          {/* Right-Side Decorative Curved Quarter Round */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 200"
            className="pointer-events-none select-none absolute bottom-0  right-0 z-0 h-auto w-[140px] sm:w-[200px] lg:w-[265px] xl:w-[295px]"
          >
            <path
              d="M 260 65 A 180 180 0 0 0 101.1 160.5"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="54"
              strokeLinecap="butt"
            />
          </svg>

          {/* Main 2-Column Content Container */}
          <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24 lg:px-16 lg:pt-32 lg:pb-28">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Column: Infinite-Rotating Ring Image + Service Title */}
              <div className="relative lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -left-8 top-[22px] z-0 h-[120px] w-[120px] -translate-y-1/2 sm:-left-11 sm:top-[28px] sm:h-[150px] sm:w-[150px] lg:-left-14 lg:top-[32px] lg:h-[172px] lg:w-[172px]"
                >
                  <Image
                    src="/images/icon.png"
                    alt=""
                    width={182}
                    height={182}
                    priority
                    className="animate-spin-slow h-full w-full object-contain"
                  />
                </div>

                <h1 className="relative z-10 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0a0a0a] sm:text-[46px] lg:text-[52px] xl:text-[56px]">
                  {activeService.name}
                </h1>
              </div>

              {/* Right Column: Service Intro Paragraph */}
              <div className="relative z-10 lg:col-span-5 lg:col-start-8 lg:pt-5">
                <p className="max-w-[440px] text-[14.5px] font-normal leading-[1.78] text-[#3a3a3a] sm:text-[15.5px]">
                  {activeService.heroDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: Service Details Body (Left Scrollable Sections + Right Sticky Grid)
          ===================================================================== */}
      <section
        aria-label={`${activeService.name} Details`}
        className="w-full bg-white pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column: Modular Sections */}
            <div className="space-y-10 sm:space-y-12 lg:col-span-8">
              {/* Sub-Section 2.1: Featured Image + Main Overview */}
              <ServiceOverviewSection
                heroImage={activeService.heroImage}
                serviceName={activeService.name}
                heading={detailContent.overviewHeading}
                paragraphs={detailContent.overviewParagraphs}
              />

              {/* Sub-Section 2.2: 2-Column Gallery + Key Focus */}
              <ServiceHighlightsSection
                galleryImages={detailContent.galleryImages}
                heading={detailContent.highlightHeading}
                description={detailContent.highlightDescription}
              />

              {/* Sub-Section 2.3: Wide Video / Walkthrough Showcase */}
              <ServiceShowcaseSection
                image={detailContent.showcaseImage}
                title={detailContent.showcaseTitle}
                highlights={detailContent.showcaseHighlights}
                serviceName={activeService.name}
              />

              {/* Sub-Section 2.4: Bottom Split Image + Ongoing Support */}
              <ServiceSupportSection
                image={detailContent.supportImage}
                serviceName={activeService.name}
                paragraphs={detailContent.supportParagraphs}
              />

              {/* Sub-Section 2.5: Key Features and Benefits (2x2 Grid) */}
              <ServiceFeaturesSection features={extendedSections.features} />

              {/* Sub-Section 2.6: Working Progress (4-Step Cards) */}
              <ServiceProgressSection steps={extendedSections.progressSteps} />

              {/* Sub-Section 2.7: Bottom Red CTA Banner */}
              <ServiceBottomCtaSection heading={extendedSections.ctaHeading} />

              {/* Sub-Section 2.8: FAQ Accordion */}
              <ServiceFaqSection />
            </div>

            {/* Right Sidebar Column: Sticky & Non-Scrollable */}
            <ServiceSidebar
              activeService={activeService}
              relatedServices={relatedServices}
              allServices={SERVICES_DATA}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
