import {
  SERVICES_DATA,
  ServiceItem,
  getServiceBySlug,
  getServiceDetailContent,
  getSidebarServices,
} from "@/data/servicesData";
import ServiceHighlightsSection from "./ServiceHighlightsSection";
import ServiceOverviewSection from "./ServiceOverviewSection";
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
  const relatedServices = getSidebarServices(activeService);

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* =====================================================================
          SECTION 1: Service Hero Header
          ===================================================================== */}
      <section aria-label={activeService.name} className="w-full bg-white">
        {/* Upper Hero Area */}
        <div className="relative overflow-hidden">
          {/* Right-Side Decorative Rotating 90° Quarter Circle */}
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
              className="animate-spin-slow "
              style={{ transformOrigin: "200px 200px" }}
            />
          </svg>

          {/* Main 2-Column Content Container */}
          <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-12 pb-10 sm:px-10 sm:pt-28 sm:pb-24 lg:px-16 lg:pt-32 lg:pb-28">
            <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Column: Infinite-Rotating Ring Image + Service Title */}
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
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10 lg:px-16">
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
