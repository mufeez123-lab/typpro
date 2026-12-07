import Image from "next/image";
import Link from "next/link";

interface SetupCard {
  title: string;
  description: string;
  image: string;
  href: string;
  spanClass: string;
}

const BUSINESS_SETUP_CARDS: SetupCard[] = [
  {
    title: "Mainland Company Formation",
    description:
      "Establish your business across Dubai, Sharjah, Ajman, and Abu Dhabi Mainland with 100% foreign ownership and unrestricted UAE market access.",
    image: "/images/business-setup/setup-1.webp",
    href: "#contact",
    spanClass: "lg:col-span-7",
  },
  {
    title: "Free Zone Business Setup",
    description:
      "Tax-efficient jurisdictions, rapid company registration, 100% capital repatriation, and flexible licensing options.",
    image: "/images/business-setup/setup-2.webp",
    href: "#contact",
    spanClass: "lg:col-span-5",
  },
  {
    title: "Offshore Company Setup",
    description:
      "Secure asset protection, confidential international business structures, and seamless global trading facilitation.",
    image: "/images/business-setup/setup-3.webp",
    href: "#contact",
    spanClass: "lg:col-span-5",
  },
  {
    title: "PRO & Corporate Licensing",
    description:
      "End-to-end visa & immigration processing, Emirates ID, MOHRE clearance, license amendments, and document clearing.",
    image: "/images/business-setup/setup-4.webp",
    href: "#contact",
    spanClass: "lg:col-span-7",
  },
];



export default function BusinessSetup() {
  return (
    <section
      id="business-setup"
      className="relative bg-[#faf6f6] py-8 sm:py-18"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Header Row: Heading Left + CTA Right */}
        <div className="mb-8 flex flex-col gap-6 sm:mb-12 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-full bg-[#d70000]"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#d70000]">
                BUSINESS SETUP.
              </span>
            </div>

            <h2 className="mt-5 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#1a1112] sm:text-[42px] lg:text-[48px]">
              Tailored Solutions for Your <br/> Business
            </h2>
          </div>

          <div className="shrink-0 hidden md:block">
            <Link
              href="#services"
              className="inline-flex h-[42px] items-center justify-center rounded-[6px] bg-[#d70000] px-6 text-[14px] font-medium text-white shadow-[0_8px_22px_rgba(158,20,34,0.22)] transition-all duration-200 hover:bg-[#820f1b] hover:shadow-[0_12px_28px_rgba(158,20,34,0.3)]"
            >
              More Services
            </Link>
          </div>
        </div>

        {/* Asymmetric 2x2 Bento Grid (59% / 41% on Row 1, 41% / 59% on Row 2) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {BUSINESS_SETUP_CARDS.map((card) => (
            <article
              key={card.title}
              className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[15px] bg-[#1e0a0c] sm:min-h-[430px] lg:min-h-[390px] ${card.spanClass}`}
            >
              {/* Full-bleed background photography */}
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Base dark gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#d70000]/90 via-[#d70000]/35 to-transparent transition-opacity duration-500"
              />

              {/* Hover-from-bottom deep crimson gradient layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-[#d70000]/90 via-[#d70000]/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-y-0"
              />

              {/* Bottom-aligned card content with smooth upward lift on hover */}
              <div className="relative z-10 p-5 transition-transform duration-500 ease-out lg:group-hover:-translate-y-3 sm:p-7 sm:px-9 lg:px-10">
                <h3 className="text-[20px] font-medium leading-[1.25] tracking-[-0.015em] text-white sm:text-[26px]">
                  {card.title}
                </h3>

                <p
                  title={card.description}
                  className="mt-2 max-w-full line-clamp-2 text-[13.5px] font-normal leading-[1.6] text-white/85 sm:mt-2.5 sm:line-clamp-none sm:truncate sm:text-[15px]"
                >
                  {card.description}
                </p>

                <div className="grid grid-rows-[1fr] opacity-100 transition-all duration-500 ease-out lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <div className="pt-3 translate-y-0 transition-transform duration-500 ease-out lg:pt-5 lg:translate-y-3 lg:group-hover:translate-y-0">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors duration-200 hover:text-white/85"
                      >
                        <span>Learn More</span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        >
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="8 7 17 7 17 16" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* Second Asymmetric Bento Grid (Smaller Box First: 41% / 59%, then 59% / 41%) */}
      
      </div>
    </section>
  );
}
