"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import WhyChooseUs from "./WhyChooseUs";
import Stack from "./Stack";
import BusinessSetup from "./BusinessSetup";
import Setup from "./Setup";
import FaqSection from "./FaqSection";

export interface AboutProps {
  extraClassName?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}




const FAQS: FaqItem[] = [
  {
    question: "How can consulting help my business grow?",
    answer:
      "Our specialized UAE business setup and PRO consulting simplifies company formation, ensures 100% legal compliance with DET and Free Zone authorities, expedites investor visas and corporate banking approvals, and saves up to 40% in operational setup costs.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We specialize in commercial trading, professional consultancy, industrial manufacturing, e-commerce, digital technology, tourism, freight forwarding, and general trading across Dubai Mainland, Abu Dhabi, and over 40 UAE Free Zones.",
  },
  {
    question: "How long does a typical consulting project take?",
    answer:
      "Initial trade name reservation and initial approvals can be secured within 24 to 48 hours. Full trade licensing, Ejari office registration, and establishment card issuance typically take 3 to 5 business days.",
  },
  {
    question: "How much does business consulting cost?",
    answer:
      "Our transparent packages start from AED 9,500 for Free Zone setups and AED 14,500 for Mainland entities, inclusive of government fees, name reservation, initial approvals, and virtual desk tenancy with zero hidden fees.",
  },
];

export default function About({ extraClassName = "" }: AboutProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div id="About" className={`w-full  text-[#111827] ${extraClassName}`}>
      {/* =========================================================================
          SECTION 1: Top Hero Header
          ========================================================================= */}
      <section className="px-6 pt-10 pb-12 sm:px-10 sm:pt-14 lg:px-22 h-auto min-h-[340px] sm:min-h-[58vh] bg-[#d70000] -mt-[120px]">
        {/* Small uppercase tag with diagonal arrow */}
      

        {/* 2-Column Header Grid */}
        <div className="mt-28 sm:mt-38 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12 lg:items-start">
          {/* Main Large Headline */}
          <div className="relative lg:col-span-6">
              <Link
          href="#form"
          className="inline-flex items-center mt-[-24px] group absolute gap-1.5 text-[12px] font-bold tracking-wider text-white uppercase hover:opacity-80 transition-opacity"
        >
          <span>ABOUT US</span>
          <svg
            className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
          </svg>
        </Link>
            <h1 className="text-[26px] font-bold leading-[1.18] tracking-[-0.03em] text-white sm:text-[48px] ">
Your trusted partner for business success in the UAE.            </h1>
          </div>

          {/* Right Explanatory Paragraph */}
          <div className="lg:col-span-5 lg:pt-2 items-center">
            <p className="text-[13.5px] font-normal leading-[1.7] text-white sm:text-[16px] mt-1 sm:mt-5">
           We simplify business setup with expert guidance and trusted UAE solutions, making your business journey seamless and successful.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: Automatically moving horizontal image gallery
          ========================================================================= */}
      <section
        aria-label="Our team and creative process"
        className="w-full overflow-hidden py-6 sm:py-0"
      >
        <div className="flex  w-full items-center overflow-hidden sm:h-[78vh]">
          <div className="gallery-auto-track flex w-max">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
                aria-hidden={copy === 1}
              >
                <figure className="relative h-[48vh] w-[82vw] shrink-0 overflow-hidden rounded-[12px] sm:h-[68vh] sm:w-[58vw] lg:w-[39vw]">
                  <img
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=85"
                    alt={copy === 0 ? "Creative team collaborating around a table" : ""}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </figure>

                <figure className="relative h-[48vh] w-[82vw] shrink-0 overflow-hidden rounded-[12px] sm:h-[68vh] sm:w-[58vw] lg:w-[39vw]">
                  <img
                    src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1500&q=85"
                    alt={copy === 0 ? "Modern creative studio workspace" : ""}
                    className="h-full w-full object-cover grayscale"
                    loading="lazy"
                  />
                </figure>

                <figure className="relative h-[48vh] w-[82vw] shrink-0 overflow-hidden rounded-[12px] sm:h-[68vh] sm:w-[58vw] lg:w-[39vw]">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=85"
                    alt={copy === 0 ? "Team sharing ideas in a creative meeting" : ""}
                    className="h-full w-full object-cover grayscale"
                    loading="lazy"
                  />
                </figure>

                <figure className="relative h-[48vh] w-[82vw] shrink-0 overflow-hidden rounded-[12px] sm:h-[68vh] sm:w-[58vw] lg:w-[39vw]">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1500&q=85"
                    alt={copy === 0 ? "Colleagues working together on a project" : ""}
                    className="h-full w-full object-cover grayscale"
                    loading="lazy"
                  />
                </figure>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .gallery-auto-track {
            animation: gallery-auto-scroll 38s linear infinite;
            will-change: transform;
          }

          .gallery-auto-track:hover {
            animation-play-state: paused;
          }

          @keyframes gallery-auto-scroll {
            from {
              transform: translate3d(0, 0, 0);
            }
            to {
              transform: translate3d(-50%, 0, 0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .gallery-auto-track {
              animation: none;
            }
          }
        `}</style>
      </section>

      {/* =========================================================================
          SECTION 3: Interactive Google Map + SEND A MESSAGE Form Box
          ========================================================================= */}       

      {/* =========================================================================
          SECTION 3: Our Strength - Government Departments
          ========================================================================= */}

      {/* =========================================================================
          SECTION 3: Our Strength - Government Departments Auto Marquee
          ========================================================================= */}
<section
        id="form"
        className="w-full overflow-hidden bg-white px-6 py-7 pb-10 sm:px-10  lg:px-12"
      >
        <div className="mx-auto max-w-[1500px]">

          {/* Section Heading */}
          <div className="text-center">
          

            <h2 className="mx-auto mt-3 max-w-[1250px] text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] lg:text-[32px]">
              Trusted PRO Services Partner Across All Dubai &amp; UAE Government Departments
            </h2>
          </div>

          {/* Auto Scrolling Logos */}
          <div className="relative mt-14 w-full overflow-hidden lg:mt-20">

          <div className="logo-marquee flex w-max items-center">

  {/* First Logo Group */}
  <div className="flex shrink-0 items-center gap-12 px-6 sm:gap-20 lg:gap-24">

    {[1, 2, 3, 4, 5, 6].map((logo) => (
      <div
        key={logo}
        className="flex min-w-[160px] items-center justify-center"
      >
        <img
          src={`/images/uae/${logo}.png`}
          alt={`UAE Government Department ${logo}`}
          className="h-[95px] w-[150px] object-contain"
          loading="lazy"
        />
      </div>
    ))}

  </div>

  {/* Duplicate Logo Group - Seamless Loop */}
  <div
    className="flex shrink-0 items-center gap-12 px-6 sm:gap-20 lg:gap-24"
    aria-hidden="true"
  >

    {[1, 2, 3, 4, 5, 6].map((logo) => (
      <div
        key={logo}
        className="flex min-w-[160px] items-center justify-center"
      >
        <img
          src={`/images/uae/${logo}.png`}
          alt=""
          className="h-[95px] w-[150px] object-contain"
          loading="lazy"
        />
      </div>
    ))}

  </div>

</div>
          </div>
        </div>

        {/* Marquee Animation */}
        <style jsx>{`
          .logo-marquee {
            animation: logo-scroll 30s linear infinite;
            will-change: transform;
          }

          .logo-marquee:hover {
            animation-play-state: paused;
          }

          @keyframes logo-scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-50%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .logo-marquee {
              animation: none;
            }
          }
        `}</style>
      </section>


<WhyChooseUs />

      {/* Our Projects section directly after WhyChooseUs */}
      <OurProjects />


<Stack/>
<BusinessSetup/>
<Setup/>
      {/* =========================================================================
          SECTION 4: FAQ'S ("Everything You Need to Know") Accordion
          ========================================================================= */}
      <FaqSection ctaHref="/contact" />
    </div>
  );
}


/* =========================================================================
   OUR PROJECTS - INTERACTIVE HORIZONTAL ACCORDION
   ========================================================================= */

type ProjectItem = {
  number: string;
  title: string;
  heading: string;
  description: string;
  image: string;
  href: string;
  panelClass: string;
};
const PROJECT_ITEMS: ProjectItem[] = [
  {
    number: "01.",
    title: "Our Mission",
    heading: "Delivering Excellence Through Innovation",
    description:
      "Our mission is to deliver reliable, high-quality UAE business setup and PRO solutions through technical expertise and a commitment to excellence.",
    image: "/images/contact-bg-1.jpg",
    href: "/services",
    panelClass: "project-panel-red",
  },
  {
    number: "02.",
    title: "Our Vision",
    heading: "Building A Better Business Future",
    description:
      "Our vision is to be the UAE's most trusted corporate advisory partner, recognized for quality, speed, and lasting client success.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    href: "/services",
    panelClass: "project-panel-white",
  },
  {
    number: "03.",
    title: "Our Core Values",
    heading: "The Principles That Define Us",
    description:
      "Integrity, transparency, operational accuracy, and client-first dedication are at the heart of every approval we deliver.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    href: "/services",
    panelClass: "project-panel-dark",
  },
  {
    number: "04.",
    title: "Our Core Values",
    heading: "The Principles That Define Us",
    description:
      "Integrity, transparency, operational accuracy, and client-first dedication are at the heart of every approval we deliver.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    href: "/services",
    panelClass: "project-panel-red",
  },
];

function OurProjects() {
  const [activeProject, setActiveProject] = useState(0);
  const accordionRef = useRef<HTMLDivElement>(null);

  // Measure exact open content width so inner text/image unmask smoothly without reflowing
  useEffect(() => {
    const el = accordionRef.current;
    if (!el) return;

    const syncContentWidth = () => {
      const containerW = el.clientWidth;
      const isTablet = window.innerWidth <= 1023;
      const tabW = isTablet ? 64 : 76;
      const panelCount = PROJECT_ITEMS.length;
      const gaps = (panelCount - 1) * 8;
      const contentW = Math.max(220, containerW - tabW * panelCount - gaps);
      el.style.setProperty("--panel-content-w", `${contentW}px`);
    };

    syncContentWidth();
    const observer = new ResizeObserver(syncContentWidth);
    observer.observe(el);
    window.addEventListener("resize", syncContentWidth);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncContentWidth);
    };
  }, []);

  return (
    <section className="our-projects-section w-full overflow-hidden bg-[#181818] px-5 py-16 sm:px-10 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1490px] grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:items-stretch lg:gap-10">
        {/* Left: section introduction */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="flex items-center gap-2 text-[14px] font-semibold text-white">
              <span className="h-3.5 w-[2px] bg-[#d70000]" />
              Our Project
            </p>

            <h2 className="mt-3 text-[28px] font-semibold uppercase leading-[1.05] tracking-[-1px] text-white sm:text-[48px] sm:tracking-[-1.7px]">
              Comprehensive
              <br />
              Industry Solution
            </h2>
          </div>

          <div className="mt-10 lg:mt-24">
            <p className="max-w-[480px] text-[13.5px] font-normal leading-[1.85] text-white/80 sm:text-[16px]">
              We don&apos;t just deliver services — we deliver confidence. With
              decades of hands-on experience and a commitment to quality, we
              empower businesses with reliable, efficient solutions.
            </p>

            <Link
              href="/services"
              className="group mt-10 inline-flex items-center gap-3 rounded-[5px] bg-[#d70000] py-2 pl-5 pr-2 text-[13.5px] font-bold text-white transition-colors hover:bg-[#b50000]"
            >
              <span>View all Services</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-white text-[18px] font-normal text-[#d70000] transition-transform duration-300 group-hover:translate-x-0.5">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right: expandable horizontal curtain accordion panels */}
        <div ref={accordionRef} className="project-accordion flex gap-2">
          {PROJECT_ITEMS.map((project, index) => {
            const isActive = activeProject === index;
            const isRedPanel = project.panelClass === "project-panel-red";

            return (
              <article
                key={project.number}
                onClick={() => {
                  if (!isActive) setActiveProject(index);
                }}
                className={`project-panel ${project.panelClass} ${
                  isActive ? "is-active" : ""
                }`}
              >
                {/* Persistent Vertical Tab Strip (stays visible even when active) */}
                <button
                  type="button"
                  className="project-panel-tab"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProject(index);
                  }}
                  aria-expanded={isActive}
                  aria-label={`Show ${project.title}`}
                >
                  <span className="project-panel-number">{project.number}</span>
                  <span className="project-panel-vertical-title">
                    {project.title}
                  </span>
                </button>

                {/* Horizontal Curtain-Reveal Content Drawer */}
                <div
                  className="project-panel-content"
                  aria-hidden={!isActive}
                >
                  <div className="project-panel-content-inner">
                    <div>
                      <h3>{project.heading}</h3>
                      <p>{project.description}</p>
                    </div>

                    <img
                      src={project.image}
                      alt={project.heading}
                      className="project-panel-image"
                      loading="lazy"
                    />

                    <div className="mt-5">
                      <Link
                        href={project.href}
                        onClick={(e) => e.stopPropagation()}
                        tabIndex={isActive ? 0 : -1}
                        className={`group inline-flex items-center gap-3 rounded-[5px] py-2 pl-4 pr-2 text-[13px] font-bold transition-colors ${
                          isRedPanel
                            ? "bg-white text-[#171717] hover:bg-[#171717] hover:text-white"
                            : "bg-[#d70000] text-white hover:bg-[#b50000]"
                        }`}
                      >
                        <span>View all Services</span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-[4px] text-[16px] font-normal transition-transform duration-300 group-hover:translate-x-0.5 ${
                            isRedPanel
                              ? "bg-[#d70000] text-white"
                              : "bg-white text-[#d70000]"
                          }`}
                        >
                          ↗
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .project-accordion {
          --panel-content-w: 440px;
          width: 100%;
          height: 520px;
          overflow: hidden;
        }

        .project-panel {
          position: relative;
          display: flex;
          flex: 0 0 76px;
          min-width: 0;
          height: 100%;
          overflow: hidden;
          border-radius: 10px;
          cursor: pointer;
          transition: flex 720ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: flex;
        }

        .project-panel.is-active {
          flex: 1 1 0%;
          cursor: default;
        }

        .project-panel-red {
          color: #ffffff;
          background: #d70000;
        }

        .project-panel-white {
          color: #171717;
          background: #ffffff;
        }

        .project-panel-dark {
          color: #ffffff;
          background: #262626;
        }

        .project-panel-tab {
          position: relative;
          display: flex;
          flex: 0 0 76px;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 26px 10px 28px;
          border: 0;
          border-right: 1px solid transparent;
          background: transparent;
          color: inherit;
          cursor: pointer;
          z-index: 2;
          transition: border-color 450ms ease;
        }

        .project-panel.is-active.project-panel-red .project-panel-tab,
        .project-panel.is-active.project-panel-dark .project-panel-tab {
          border-right-color: rgba(255, 255, 255, 0.16);
        }

        .project-panel.is-active.project-panel-white .project-panel-tab {
          border-right-color: rgba(0, 0, 0, 0.08);
        }

        .project-panel-number {
          font-size: 29px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        /* Vertical title stays visible on ALL tabs (active & inactive) like the recording */
        .project-panel-vertical-title {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          white-space: nowrap;
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        /* Curtain reveal: never hides abruptly — unmasks smoothly with panel flex width */
        .project-panel-content {
          flex: 1 1 0%;
          min-width: 0;
          height: 100%;
          overflow: hidden;
        }

        .project-panel-content-inner {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: var(--panel-content-w);
          min-width: var(--panel-content-w);
          height: 100%;
          padding: 23px 28px 32px;
          box-sizing: border-box;
        }

        .project-panel-content h3 {
          max-width: 420px;
          font-size: clamp(22px, 2vw, 32px);
          font-weight: 700;
          line-height: 1.18;
          letter-spacing: -0.02em;
        }

        .project-panel-content p {
          max-width: 420px;
          margin-top: 14px;
          font-size: 16px;
          line-height: 1.65;
          opacity: 0.88;
        }

        .project-panel-image {
          display: block;
          width: 85%;
          height: 215px;
          margin-top: 22px;
          border-radius: 8px;
          object-fit: cover;
        }

        @media (max-width: 1023px) {
          .project-accordion {
            height: 480px;
          }

          .project-panel {
            flex: 0 0 64px;
          }

          .project-panel-tab {
            flex: 0 0 64px;
            padding: 22px 8px;
          }

          .project-panel-vertical-title {
            font-size: 14px;
          }

          .project-panel-content-inner {
            padding: 26px 20px;
          }

          .project-panel-image {
            height: 180px;
          }
        }

        @media (max-width: 767px) {
          .project-accordion {
            height: auto;
            flex-direction: column;
            overflow: visible;
            gap: 10px;
          }

          .project-panel,
          .project-panel.is-active {
            flex: none;
            width: 100%;
            height: auto;
            flex-direction: column;
          }

          .project-panel-tab {
            flex: 0 0 auto;
            width: 100%;
            min-height: 60px;
            flex-direction: row;
            justify-content: flex-start;
            gap: 16px;
            padding: 16px 20px;
            border-right: 0;
          }

          .project-panel.is-active .project-panel-tab {
            border-right-color: transparent;
          }

          .project-panel-number {
            font-size: 18px;
          }

          .project-panel-vertical-title {
            writing-mode: horizontal-tb;
            transform: none;
            font-size: 15px;
            text-align: left;
          }

          .project-panel-content {
            display: grid;
            grid-template-rows: 0fr;
            height: auto;
            opacity: 0;
            transition:
              grid-template-rows 520ms cubic-bezier(0.22, 1, 0.36, 1),
              opacity 380ms ease;
          }

          .project-panel.is-active .project-panel-content {
            grid-template-rows: 1fr;
            opacity: 1;
          }

          .project-panel-content-inner {
            width: 100%;
            min-width: 0;
            height: auto;
            overflow: hidden;
            padding: 0 20px;
            transition: padding 420ms ease;
          }

          .project-panel.is-active .project-panel-content-inner {
            padding: 4px 20px 22px;
          }

          .project-panel-content h3 {
            font-size: 22px;
          }

          .project-panel-content p {
            margin-top: 10px;
            font-size: 13.5px;
          }

          .project-panel-image {
            width: 100%;
            height: 165px;
            margin-top: 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .project-panel,
          .project-panel-content,
          .project-panel-tab {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

