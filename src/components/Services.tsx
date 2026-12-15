
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

const SERVICES: ServiceCard[] = [
  {
    id: "pro-visa-services",
    title: "PRO & Visa Services",
    description:
      "Visa processing, Emirates ID, immigration clearance, and MOHRE approvals.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
    href: "/services/pro-visa-services",
  },
  {
    id: "business-licensing",
    title: "Business Licensing",
    description:
      "Trade license applications, renewals, amendments, and activity updates.",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=900&q=80",
    href: "/services/business-licensing",
  },
  {
    id: "tax-accounting",
    title: "Tax & Accounting",
    description:
      "VAT, corporate tax, bookkeeping, and financial compliance services.",
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=900&q=80",
    href: "/services/tax-accounting",
  },
  {
    id: "corporate-services",
    title: "Corporate Services & Clearing",
    description:
      "Government documentation, legal paperwork, and approval processing.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    href: "/services/corporate-services",
  },
  {
    id: "free-zone-setup",
    title: "Free Zone Company Formation",
    description:
      "Easy company setup with 100% foreign ownership across UAE Free Zones.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    href: "/services/free-zone-setup",
  },
  {
    id: "golden-visa",
    title: "UAE Golden Visa Solutions",
    description:
      "Long-term UAE residency solutions for investors, professionals, and families.",
    image:
      "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=900&q=80",
    href: "/services/golden-visa",
  },
];

export default function Services() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const lastX = useRef(0);
  const hasMoved = useRef(false);

  const loopWidth = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Three identical sets for seamless infinite marquee
  const extendedServices = [
    ...SERVICES,
    ...SERVICES,
    ...SERVICES,
  ];

  // Measure the width of one complete set of cards
  const measureLoop = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.children[0] as HTMLElement;
    const lastCard = slider.children[SERVICES.length - 1] as HTMLElement;

    if (!firstCard || !lastCard) return;

    const gap =
      parseFloat(getComputedStyle(slider).columnGap) || 0;

    loopWidth.current =
      lastCard.offsetLeft +
      lastCard.offsetWidth -
      firstCard.offsetLeft +
      gap;

    if (!isReady && loopWidth.current > 0) {
      slider.scrollLeft = loopWidth.current;
      setIsReady(true);
    }
  }, [isReady]);

  // Initialize and measure carousel
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const observer = new ResizeObserver(() => {
      measureLoop();
    });

    observer.observe(slider);

    measureLoop();

    return () => observer.disconnect();
  }, [measureLoop]);

  // Keep scroll position inside the middle copy
  const normalizeScroll = useCallback(() => {
    const slider = sliderRef.current;
    const width = loopWidth.current;

    if (!slider || !width) return;

    while (slider.scrollLeft < width) {
      slider.scrollLeft += width;
    }

    while (slider.scrollLeft >= width * 2) {
      slider.scrollLeft -= width;
    }
  }, []);

  // Update pagination based on current card
  const updateActiveIndex = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider || !loopWidth.current) return;

    const gap =
      parseFloat(getComputedStyle(slider).columnGap) || 0;

    const firstCard = slider.children[0] as HTMLElement;
    const cardStep = firstCard.offsetWidth + gap;

    if (!cardStep) return;

    let position =
      (slider.scrollLeft - loopWidth.current) % loopWidth.current;

    if (position < 0) position += loopWidth.current;

    const index =
      Math.round(position / cardStep) % SERVICES.length;

    setActiveIndex((previous) =>
      previous === index ? previous : index
    );
  }, []);

  // Continuous auto-slide + infinite loop
  useEffect(() => {
    if (!isReady) return;

    let frameId: number;
    let lastTime = 0;

    const speed = 28; // Pixels per second

    const animate = (time: number) => {
      const slider = sliderRef.current;

      if (slider) {
        if (lastTime !== 0) {
          const delta = Math.min(time - lastTime, 40);

          // Auto-slide always runs, including during manual dragging
          slider.scrollLeft += (speed * delta) / 1000;

          normalizeScroll();
          updateActiveIndex();
        }

        lastTime = time;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [isReady, normalizeScroll, updateActiveIndex]);

  // Free drag start
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isDragging.current = true;
    hasMoved.current = false;

    startX.current = e.clientX;
    lastX.current = e.clientX;

    if (sliderRef.current) {
      sliderRef.current.style.cursor = "grabbing";
    }
  };

  // Mouse and touch dragging
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;

      const slider = sliderRef.current;
      if (!slider) return;

      const movement = e.clientX - lastX.current;

      if (Math.abs(e.clientX - startX.current) > 4) {
        hasMoved.current = true;
      }

      if (hasMoved.current) {
        e.preventDefault();

        slider.scrollLeft -= movement;

        normalizeScroll();
        updateActiveIndex();
      }

      lastX.current = e.clientX;
    };

    const handlePointerUp = () => {
      isDragging.current = false;

      if (sliderRef.current) {
        sliderRef.current.style.cursor = "grab";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: false,
    });

    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [normalizeScroll, updateActiveIndex]);

  // Prevent accidental navigation after dragging
  const handleClickCapture = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (hasMoved.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMoved.current = false;
    }
  };

  // Manual pagination navigation
  const scrollToIndex = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.children[0] as HTMLElement;

    const gap =
      parseFloat(getComputedStyle(slider).columnGap) || 0;

    const cardStep = firstCard.offsetWidth + gap;

    slider.scrollLeft =
      loopWidth.current + index * cardStep;

    normalizeScroll();
    updateActiveIndex();
  };

  // Track manual scrolling
  const handleScroll = () => {
    normalizeScroll();
    updateActiveIndex();
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-6 sm:py-20"
    >
      <div className="mx-auto px-6 sm:px-10 lg:px-14">

        {/* Top Header Row */}
        <div className="flex flex-col mx-auto max-w-[1440px] gap-0 md:flex-row md:items-start md:justify-between lg:gap-10">

          {/* Left Heading */}
          <div className="">
            <h2 className="text-[24px] mb-2 sm:mb-0 font-semibold leading-[1.02] tracking-[-0.025em] text-[#191c28] sm:text-[48px]">
              Our Services <br />
              Business Made Simple.
            </h2>
          </div>

          {/* Right Description */}
          <div className="flex max-w-[440px] flex-col justify-between gap-6 md:pt-2">
            <p className="text-[13.5px] font-semibold leading-[1.68] text-[#5b6074] sm:text-[14px]">
              From setup to growth, we are your all-in-one partner for
              establishing and running a successful business in the UAE.
            </p>
          </div>
        </div>

        {/* Carousel / Infinite Marquee */}
        <div
          className="relative mt-8"
          onPointerDown={handlePointerDown}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >

          {/* Scrollable Track */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex gap-1 overflow-x-auto pb-6 pt-2 sm:gap-8 [&::-webkit-scrollbar]:hidden"
            style={{
              scrollBehavior: "auto",
              scrollSnapType: "none",
              scrollbarWidth: "none",
              cursor: "grab",
              userSelect: "none",
              WebkitOverflowScrolling: "touch",
              touchAction: "pan-y",
            }}
          >
            {extendedServices.map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="group flex w-[86%] bg-[#d7dde8]/40 shrink-0 flex-col justify-between rounded-[18px] transition-all duration-300 hover:shadow-[0_12px_36px_rgba(15,23,42,0.08)] sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(24.8%-10px)]"
              >

                {/* Image Section */}
                <div className="relative aspect-[3/3] w-full overflow-hidden rounded-[7px] bg-[#eef1f6]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 28vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    unoptimized
                    draggable={false}
                  />
                </div>

                {/* Card Content Section */}
                <div className="flex flex-1 flex-col justify-between py-3 sm:py-5 px-3 sm:px-8">
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#191c28] sm:text-[22px]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-[12.8px] font-normal leading-[1.6] text-[#63687c] sm:text-[15.2px]">
                      {service.description}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="mt-2 pt-1">
                    <Link
                      href={service.href}
                      draggable={false}
                      className="group/link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#191c28] transition-colors hover:text-[#d70000] sm:text-[11.5px]"
                    >
                      <span>READ MORE</span>

                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/link:translate-x-1"
                      >
                        &gt;
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Pagination */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {SERVICES.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => scrollToIndex(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
                className={`h-2 transition-all duration-300 rounded-full ${
                  activeIndex === dotIndex
                    ? "w-7 bg-[#191c28]"
                    : "w-2 bg-[#cbd2e1] hover:bg-[#9aa2b6]"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
