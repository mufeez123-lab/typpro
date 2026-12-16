"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface EmptyLegDeal {
  id: string;
  from: string;
  to: string;
  image: string;
  description: string;
  pax: number;
  date: string;
  time: string;
  price: string;
  aircraft: string;
}

const DEALS: EmptyLegDeal[] = [
  {
    id: "pkg-1",
    from: "Dubai Mainland",
    to: "Commercial License",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    description:
      "Complete Dubai mainland LLC formation with 100% foreign ownership, virtual office Ejari, DED approvals, and 1 investor visa included.",
    pax: 1,
    date: "Mainland LLC",
    time: "24-48 Hours",
    price: "From AED 12,500",
    aircraft: "Commercial",
  },
  {
    id: "pkg-2",
    from: "UAE Free Zone",
    to: "Starter Package",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description:
      "Zero corporate tax under statutory threshold, 100% capital repatriation, flexible desk workspace, and fast-track registration.",
    pax: 2,
    date: "Free Zone FZE",
    time: "3-5 Days",
    price: "From AED 9,999",
    aircraft: "Free Zone",
  },
  {
    id: "pkg-3",
    from: "UAE Golden Visa",
    to: "10-Year Residency",
    image:
      "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80",
    description:
      "Long-term self-sponsored residency for real estate investors, entrepreneurs, and skilled executives with full family sponsorship.",
    pax: 10,
    date: "Self-Sponsored",
    time: "5-7 Days",
    price: "From AED 4,500",
    aircraft: "Residency",
  },
  {
    id: "pkg-4",
    from: "Corporate PRO",
    to: "Annual Clearance",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Comprehensive government document clearing, MOHRE labour quotas, trade license renewal management, and banking coordination.",
    pax: 1,
    date: "Annual Retainer",
    time: "24/7 Support",
    price: "Custom Quote",
    aircraft: "PRO Support",
  },
];

const AUTO_SLIDE_INTERVAL_MS = 4000;

function wrapPosition(pos: number, width: number): number {
  if (width <= 0) return pos;
  let wrapped = pos;
  while (wrapped < width) wrapped += width;
  while (wrapped >= width * 2) wrapped -= width;
  return wrapped;
}

export default function EmptyLegs() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const isDraggingRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isUserScrollingRef = useRef(false);
  const isHoveredRef = useRef(false);

  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const lastXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const hasMovedRef = useRef(false);
  const velocityRef = useRef(0);

  const loopWidthRef = useRef(0);
  const virtualScrollRef = useRef(0);
  const targetScrollRef = useRef<number | null>(null);
  const lastAutoSlideAtRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isReadyRef = useRef(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Three identical copies for seamless infinite 1-box sliding
  const extendedDeals = [...DEALS, ...DEALS, ...DEALS];

  const updateCurrentIndex = useCallback((scrollPos: number) => {
    const width = loopWidthRef.current;
    if (!width) return;

    const cardStep = width / DEALS.length;
    if (!cardStep) return;

    let offset = (scrollPos - width) % width;
    if (offset < 0) offset += width;

    const idx = Math.round(offset / cardStep) % DEALS.length;
    setCurrentIndex((prev) => (prev === idx ? prev : idx));
  }, []);

  const measureLoop = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.children[0] as HTMLElement | undefined;
    const secondSetFirstCard = slider.children[DEALS.length] as
      | HTMLElement
      | undefined;

    if (!firstCard || !secondSetFirstCard) return;

    const nextLoopWidth =
      secondSetFirstCard.offsetLeft - firstCard.offsetLeft;
    if (nextLoopWidth <= 0) return;

    const prevLoopWidth = loopWidthRef.current;
    loopWidthRef.current = nextLoopWidth;

    if (!isReadyRef.current) {
      virtualScrollRef.current = nextLoopWidth;
      slider.scrollLeft = nextLoopWidth;
      lastAutoSlideAtRef.current = performance.now();
      isReadyRef.current = true;
      setIsReady(true);
    } else if (prevLoopWidth > 0 && prevLoopWidth !== nextLoopWidth) {
      const cardStep = nextLoopWidth / DEALS.length;
      const snappedPos = nextLoopWidth + currentIndex * cardStep;
      virtualScrollRef.current = snappedPos;
      targetScrollRef.current = null;
      slider.scrollLeft = snappedPos;
    }
  }, [currentIndex]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const observer = new ResizeObserver(() => {
      measureLoop();
    });

    observer.observe(slider);
    measureLoop();

    return () => {
      observer.disconnect();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [measureLoop]);

  const slideByCards = useCallback((deltaCards: number) => {
    const width = loopWidthRef.current;
    if (!width) return;

    const cardStep = width / DEALS.length;
    const basePos = targetScrollRef.current ?? virtualScrollRef.current;
    const currentCard = Math.round((basePos - width) / cardStep);

    targetScrollRef.current = width + (currentCard + deltaCards) * cardStep;
    lastAutoSlideAtRef.current = performance.now();
  }, []);

  const nextSlide = useCallback(() => {
    slideByCards(1);
  }, [slideByCards]);

  const prevSlide = useCallback(() => {
    slideByCards(-1);
  }, [slideByCards]);

  const goToIndex = useCallback((idx: number) => {
    const width = loopWidthRef.current;
    if (!width) return;

    const cardStep = width / DEALS.length;
    const desiredInMiddle = width + idx * cardStep;
    const candidates = [
      desiredInMiddle - width,
      desiredInMiddle,
      desiredInMiddle + width,
    ];

    let bestTarget = desiredInMiddle;
    let smallestDist = Infinity;
    for (const candidate of candidates) {
      const dist = Math.abs(candidate - virtualScrollRef.current);
      if (dist < smallestDist) {
        smallestDist = dist;
        bestTarget = candidate;
      }
    }

    targetScrollRef.current = bestTarget;
    lastAutoSlideAtRef.current = performance.now();
    setCurrentIndex(idx);
  }, []);

  // Auto-slide 1 box at a time + smooth ease-out snap tweening
  useEffect(() => {
    if (!isReady) return;

    let frameId = 0;
    let lastTime = 0;

    const animate = (time: number) => {
      const slider = sliderRef.current;
      const width = loopWidthRef.current;

      if (slider && width > 0) {
        if (lastTime !== 0) {
          const delta = Math.min(time - lastTime, 48);
          const cardStep = width / DEALS.length;

          const isInteracting =
            isDraggingRef.current ||
            isTouchingRef.current ||
            isUserScrollingRef.current;

          if (isInteracting) {
            lastAutoSlideAtRef.current = time;
          } else if (targetScrollRef.current !== null) {
            const diff = targetScrollRef.current - virtualScrollRef.current;
            if (Math.abs(diff) <= 0.6) {
              virtualScrollRef.current = targetScrollRef.current;
              targetScrollRef.current = null;
              lastAutoSlideAtRef.current = time;
            } else {
              virtualScrollRef.current +=
                diff * Math.min(1, (delta / 16.67) * 0.16);
            }

            const wrapped = wrapPosition(virtualScrollRef.current, width);
            if (wrapped !== virtualScrollRef.current) {
              const shift = wrapped - virtualScrollRef.current;
              virtualScrollRef.current = wrapped;
              if (targetScrollRef.current !== null) {
                targetScrollRef.current += shift;
              }
            }

            slider.scrollLeft = virtualScrollRef.current;
            updateCurrentIndex(virtualScrollRef.current);
          } else if (isHoveredRef.current) {
            lastAutoSlideAtRef.current = time;
          } else if (time - lastAutoSlideAtRef.current >= AUTO_SLIDE_INTERVAL_MS) {
            const currentCard = Math.round(
              (virtualScrollRef.current - width) / cardStep
            );
            targetScrollRef.current = width + (currentCard + 1) * cardStep;
            lastAutoSlideAtRef.current = time;
          }
        }
        lastTime = time;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isReady, updateCurrentIndex]);

  // Mouse drag start
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const slider = sliderRef.current;
    if (!slider) return;

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

    isDraggingRef.current = true;
    isUserScrollingRef.current = false;
    hasMovedRef.current = false;
    targetScrollRef.current = null;
    velocityRef.current = 0;

    virtualScrollRef.current = slider.scrollLeft;
    startScrollRef.current = slider.scrollLeft;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    lastAutoSlideAtRef.current = performance.now();

    slider.style.cursor = "grabbing";
  };

  // Global mouse drag tracking + smart 1-box snap on release
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || e.pointerType !== "mouse") return;

      const slider = sliderRef.current;
      const width = loopWidthRef.current;
      if (!slider || !width) return;

      const now = performance.now();
      const dt = Math.max(now - lastMoveTimeRef.current, 1);
      const dx = e.clientX - lastXRef.current;

      if (Math.abs(e.clientX - startXRef.current) > 4) {
        hasMovedRef.current = true;
      }

      if (hasMovedRef.current) {
        e.preventDefault();
        const nextPos = wrapPosition(virtualScrollRef.current - dx, width);
        virtualScrollRef.current = nextPos;
        slider.scrollLeft = nextPos;
        updateCurrentIndex(nextPos);

        const instantVelocity = Math.max(-3, Math.min(3, -dx / dt));
        velocityRef.current =
          velocityRef.current * 0.5 + instantVelocity * 0.5;
      }

      lastXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDraggingRef.current || e.pointerType !== "mouse") return;

      isDraggingRef.current = false;
      lastAutoSlideAtRef.current = performance.now();

      const width = loopWidthRef.current;
      if (sliderRef.current) {
        sliderRef.current.style.cursor = "grab";
      }

      if (width > 0 && hasMovedRef.current) {
        const cardStep = width / DEALS.length;
        const startCard = Math.round((startScrollRef.current - width) / cardStep);
        const totalDragPx = startXRef.current - e.clientX;
        const threshold = cardStep * 0.16;
        const recentVelocity =
          performance.now() - lastMoveTimeRef.current > 90
            ? 0
            : velocityRef.current;

        let targetCard = startCard;
        if (totalDragPx > threshold || recentVelocity > 0.35) {
          targetCard = startCard + 1;
        } else if (totalDragPx < -threshold || recentVelocity < -0.35) {
          targetCard = startCard - 1;
        } else {
          targetCard = Math.round((virtualScrollRef.current - width) / cardStep);
        }

        targetScrollRef.current = width + targetCard * cardStep;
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
  }, [updateCurrentIndex]);

  // Native touch swipe coordination with smooth snap-to-card on release
  const handleTouchStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isTouchingRef.current = true;
    targetScrollRef.current = null;
    lastAutoSlideAtRef.current = performance.now();
  };

  const snapToNearestCard = useCallback(() => {
    const slider = sliderRef.current;
    const width = loopWidthRef.current;
    if (!slider || !width) return;

    const cardStep = width / DEALS.length;
    const wrapped = wrapPosition(slider.scrollLeft, width);
    if (Math.abs(wrapped - slider.scrollLeft) > 1) {
      slider.scrollLeft = wrapped;
    }
    virtualScrollRef.current = wrapped;

    const nearestCard = Math.round((wrapped - width) / cardStep);
    targetScrollRef.current = width + nearestCard * cardStep;
    isTouchingRef.current = false;
    isUserScrollingRef.current = false;
    lastAutoSlideAtRef.current = performance.now();
  }, []);

  const handleTouchEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(snapToNearestCard, 220);
  };

  const handleScroll = () => {
    const slider = sliderRef.current;
    const width = loopWidthRef.current;
    if (!slider || !width || isDraggingRef.current) return;

    const current = slider.scrollLeft;

    if (
      !isTouchingRef.current &&
      Math.abs(current - virtualScrollRef.current) <= 2
    ) {
      return;
    }

    const wrapped = wrapPosition(current, width);
    if (Math.abs(wrapped - current) > 1) {
      slider.scrollLeft = wrapped;
    }

    virtualScrollRef.current = wrapped;
    targetScrollRef.current = null;
    updateCurrentIndex(wrapped);

    isUserScrollingRef.current = true;
    lastAutoSlideAtRef.current = performance.now();

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(snapToNearestCard, 200);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMovedRef.current = false;
    }
  };

  return (
    <section
      id="empty-legs"
      className="relative overflow-hidden bg-white py-8 sm:py-20 "
    >
      <div className="relative z-10 mx-auto max-w-[1240px] lg:max-w-[1490px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading, Copy & Dotted World Map with Glowing Pins */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="text-[24px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141724] sm:text-[48px] ">
                Popular Business
                
                Setup Packages &amp;
                
                Special Offers
              </h2>

              <p className="mt-4 sm:mt-5 max-w-[480px] text-[13px] font-medium leading-[1.72] text-[#555a6d] sm:text-[15px]">
                Take advantage of our transparent, all-inclusive company formation and licensing packages tailored to your commercial goals in Dubai and across the UAE.
              </p>
            </div>

            {/* Dotted World Map Illustration with Pins */}
            <div className="relative mt-7 h-[190px] w-full max-w-[620px] select-none sm:mt-10 sm:h-[280px]">
              {/* Semi-transparent Dotted Map Vector */}
              <div className="absolute inset-0 flex items-center invert justify-center ">
                <Image
                  src="/images/map.png"
                  alt="Global Flight Routes World Map"
                  fill
                  className="object-contain object-left  "
                />
              </div>

            
            </div>
          </div>

          {/* Right Column: Draggable 1-Box Auto-Sliding Deal Carousel */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
          >
            {/* Draggable Viewport Track */}
            <div
              onPointerDown={handlePointerDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              onClickCapture={handleClickCapture}
              onDragStart={(e) => e.preventDefault()}
            >
              <div
                ref={sliderRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto py-3 -my-3 [&::-webkit-scrollbar]:hidden"
                style={{
                  scrollBehavior: "auto",
                  scrollSnapType: "none",
                  scrollbarWidth: "none",
                  cursor: "grab",
                  userSelect: "none",
                  WebkitOverflowScrolling: "touch",
                  touchAction: "pan-x pan-y",
                }}
              >
                {extendedDeals.map((deal, idx) => (
                  <div
                    key={`${deal.id}-${idx}`}
                    className="w-full shrink-0 px-0.5"
                  >
                    {/* The Flight Deal Card */}
                    <div className="overflow-hidden rounded-[6px]  border border-[#e8ecf4] bg-white shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-all duration-300">
                      {/* Top Card Image: Setup Package Featured Image */}
                      <div className="relative aspect-[19/10] w-full rounded-[6px] overflow-hidden bg-[#eef1f6]">
                        <Image
                          src={deal.image}
                          alt={`${deal.from} - ${deal.to} setup package`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                          unoptimized
                          draggable={false}
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-4 sm:p-8">
                        {/* Route Row */}
                        <div className="flex items-center justify-between gap-2 sm:gap-3">
                          {/* Origin City */}
                          <span className="text-[13.5px] font-bold tracking-tight text-[#141724] sm:text-[18px]">
                            {deal.from}
                          </span>

                          {/* Connecting Line with Globe & Plane Icon */}
                          <div className="relative flex flex-1 items-center justify-center min-w-[44px]">
                            <div className="h-[1px] w-full bg-[#e3e7f0]" />
                            <div className="absolute flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white px-1 text-[#e03a3e]">
                              <svg
                                className="h-6 w-6 sm:h-8 sm:w-8"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M3.6 9h16.8M3.6 15h16.8" />
                                <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                                {/* Mini Airplane Silhouette */}
                                <path
                                  d="M10.5 13.5L12 7.5L13.5 13.5L18.5 14.5L12 16.5L5.5 14.5Z"
                                  fill="currentColor"
                                  stroke="none"
                                />
                              </svg>
                            </div>
                          </div>

                          {/* Destination City */}
                          <span className="text-right text-[13.5px] font-bold tracking-tight text-[#141724] sm:text-[18px]">
                            {deal.to}
                          </span>
                        </div>

                        {/* Flight Tagline Description */}
                        <p className="mt-5 text-[12px] sm:text-[15px] font-medium leading-[1.65] text-[#60657b] ">
                          {deal.description}
                        </p>

                        {/* Metadata Row: Pax, Date, Time */}
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-[12.5px] font-medium text-[#646a80] sm:gap-6">
                          {/* Pax */}
                          <div className="inline-flex items-center gap-1.5">
                            <svg
                              className="h-4 w-4 text-[#8a91a5]"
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
                            <span>Visas: {deal.pax}</span>
                          </div>

                          {/* Date */}
                          <div className="inline-flex items-center gap-1.5">
                            <svg
                              className="h-4 w-4 text-[#8a91a5]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <span>{deal.date}</span>
                          </div>

                          {/* Time */}
                          <div className="inline-flex items-center gap-1.5">
                            <svg
                              className="h-4 w-4 text-[#8a91a5]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <span>{deal.time}</span>
                          </div>
                        </div>

                        {/* Bottom Row: Price + Book Now Button */}
                        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0f3f8] pt-5 sm:pt-6">
                          {/* Price */}
                          <span className="text-[17px] font-bold tracking-tight text-[#141724] sm:text-[22px]">
                            {deal.price}
                          </span>

                          {/* Book Now Button */}
                          <Link
                            href="#contact"
                            draggable={false}
                            className="inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#d70000] px-4 py-2 sm:px-6 sm:py-2.5 text-[12px] sm:text-[12.5px] font-bold uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(224,58,62,0.35)] transition-all duration-200 hover:bg-[#c62828] hover:shadow-[0_6px_18px_rgba(224,58,62,0.45)]"
                          >
                            <span>ENQUIRE NOW</span>
                            <span aria-hidden="true">&gt;</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots with Custom Center Target Indicator */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Deal"
                className="cursor-pointer p-1 text-[#8a91a5] hover:text-[#d8232a] transition-colors"
              >
                <span className="sr-only">Previous</span>
              </button>

              {DEALS.map((deal, idx) => {
                const isActive = idx === currentIndex;

                return (
                  <button
                    key={deal.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-label={`Go to deal ${idx + 1}`}
                    className="flex cursor-pointer items-center justify-center focus:outline-none"
                  >
                    {isActive ? (
                      /* Active indicator: ring with center red dot (as seen in screenshot) */
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#d8232a]/40 bg-white">
                        <span className="h-2 w-2 rounded-full bg-[#d8232a]" />
                      </span>
                    ) : (
                      /* Inactive dot */
                      <span className="h-2 w-2 rounded-full bg-[#cbd2e1] transition-colors duration-200 hover:bg-[#9aa2b6]" />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Deal"
                className="cursor-pointer p-1 text-[#8a91a5] hover:text-[#d8232a] transition-colors"
              >
                <span className="sr-only">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
