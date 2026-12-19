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

const SLIDE_CARDS_COUNT = 2; // Auto-slide 2 boxes at a time
const AUTO_SLIDE_INTERVAL_MS = 3200; // Interval between 2-box slides

function wrapPosition(pos: number, width: number): number {
  if (width <= 0) return pos;
  let wrapped = pos;
  while (wrapped < width) wrapped += width;
  while (wrapped >= width * 2) wrapped -= width;
  return wrapped;
}

export default function Services() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const isDraggingRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isUserScrollingRef = useRef(false);

  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const hasMovedRef = useRef(false);

  const loopWidthRef = useRef(0);
  const virtualScrollRef = useRef(0);
  const velocityRef = useRef(0);
  const targetScrollRef = useRef<number | null>(null);
  const lastAutoSlideAtRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isReadyRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Three identical sets for seamless infinite sliding
  const extendedServices = [...SERVICES, ...SERVICES, ...SERVICES];

  // Update active pagination dot from current scroll position
  const updateActiveIndex = useCallback((scrollPos: number) => {
    const width = loopWidthRef.current;
    if (!width) return;

    const cardStep = width / SERVICES.length;
    if (!cardStep) return;

    let offset = (scrollPos - width) % width;
    if (offset < 0) offset += width;

    const index = Math.round(offset / cardStep) % SERVICES.length;
    setActiveIndex((prev) => (prev === index ? prev : index));
  }, []);

  // Measure the exact distance between set 1 and set 2 for a zero-seam loop
  const measureLoop = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.children[0] as HTMLElement | undefined;
    const secondSetFirstCard = slider.children[SERVICES.length] as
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
      const relative =
        (((virtualScrollRef.current - prevLoopWidth) % prevLoopWidth) +
          prevLoopWidth) %
        prevLoopWidth;
      const scaledPos =
        nextLoopWidth + (relative / prevLoopWidth) * nextLoopWidth;
      virtualScrollRef.current = scaledPos;
      targetScrollRef.current = null;
      slider.scrollLeft = scaledPos;
    }
  }, []);

  // Initialize and keep loop measurements accurate on resize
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

  // Auto-slide 2 cards at a time + smooth ease-out tweening + mouse drag momentum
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
          const cardStep = width / SERVICES.length;

          const isInteracting =
            isDraggingRef.current ||
            isTouchingRef.current ||
            isUserScrollingRef.current;

          if (isInteracting) {
            lastAutoSlideAtRef.current = time;
          } else {
            let needsWrite = false;

            if (targetScrollRef.current !== null) {
              // Smooth ease-out glide to target card position
              const diff = targetScrollRef.current - virtualScrollRef.current;
              if (Math.abs(diff) <= 0.6) {
                virtualScrollRef.current = targetScrollRef.current;
                targetScrollRef.current = null;
                lastAutoSlideAtRef.current = time;
              } else {
                virtualScrollRef.current +=
                  diff * Math.min(1, (delta / 16.67) * 0.13);
              }
              needsWrite = true;
            } else if (Math.abs(velocityRef.current) > 0.025) {
              // Smooth momentum inertia after mouse drag release
              virtualScrollRef.current += velocityRef.current * delta;
              velocityRef.current *= Math.pow(0.92, delta / 16.67);
              lastAutoSlideAtRef.current = time;
              needsWrite = true;
            } else {
              velocityRef.current = 0;
              // Trigger next 2-box slide when interval elapses
              if (time - lastAutoSlideAtRef.current >= AUTO_SLIDE_INTERVAL_MS) {
                const offsetInSet = virtualScrollRef.current - width;
                const currentCardIndex = Math.round(offsetInSet / cardStep);
                targetScrollRef.current =
                  width + (currentCardIndex + SLIDE_CARDS_COUNT) * cardStep;
                lastAutoSlideAtRef.current = time;
              }
            }

            if (needsWrite) {
              const wrapped = wrapPosition(virtualScrollRef.current, width);
              if (wrapped !== virtualScrollRef.current) {
                const shift = wrapped - virtualScrollRef.current;
                virtualScrollRef.current = wrapped;
                if (targetScrollRef.current !== null) {
                  targetScrollRef.current += shift;
                }
              }

              slider.scrollLeft = virtualScrollRef.current;
              updateActiveIndex(virtualScrollRef.current);
            }
          }
        }
        lastTime = time;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isReady, updateActiveIndex]);

  // Mouse drag start (touch uses native smooth scroll + sync)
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
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    lastAutoSlideAtRef.current = performance.now();

    slider.style.cursor = "grabbing";
  };

  // Global mouse drag tracking + release momentum calculation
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
        updateActiveIndex(nextPos);

        const instantVelocity = Math.max(-2.5, Math.min(2.5, -dx / dt));
        velocityRef.current =
          velocityRef.current * 0.55 + instantVelocity * 0.45;
      }

      lastXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDraggingRef.current || e.pointerType !== "mouse") return;

      isDraggingRef.current = false;
      lastAutoSlideAtRef.current = performance.now();

      if (performance.now() - lastMoveTimeRef.current > 90) {
        velocityRef.current = 0;
      }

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
  }, [updateActiveIndex]);

  // Native touch swipe coordination
  const handleTouchStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isTouchingRef.current = true;
    targetScrollRef.current = null;
    velocityRef.current = 0;
    lastAutoSlideAtRef.current = performance.now();
  };

  const handleTouchEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      const slider = sliderRef.current;
      if (slider) {
        virtualScrollRef.current = slider.scrollLeft;
      }
      isTouchingRef.current = false;
      isUserScrollingRef.current = false;
      lastAutoSlideAtRef.current = performance.now();
    }, 350);
  };

  // Sync native touch / trackpad wheel scrolling seamlessly into the infinite loop
  const handleScroll = () => {
    const slider = sliderRef.current;
    const width = loopWidthRef.current;
    if (!slider || !width || isDraggingRef.current) return;

    const current = slider.scrollLeft;

    // Ignore scroll events caused by our own rAF/drag writes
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
    velocityRef.current = 0;
    updateActiveIndex(wrapped);

    isUserScrollingRef.current = true;
    lastAutoSlideAtRef.current = performance.now();

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isUserScrollingRef.current = false;
      isTouchingRef.current = false;
      lastAutoSlideAtRef.current = performance.now();
    }, 260);
  };

  // Prevent accidental link clicks right after a mouse drag
  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMovedRef.current = false;
    }
  };

  // Smooth pagination dot navigation via shortest loop path
  const scrollToIndex = (index: number) => {
    const width = loopWidthRef.current;
    if (!width) return;

    const cardStep = width / SERVICES.length;
    const desiredInMiddle = width + index * cardStep;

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

    velocityRef.current = 0;
    isUserScrollingRef.current = false;
    targetScrollRef.current = bestTarget;
    lastAutoSlideAtRef.current = performance.now();
    setActiveIndex(index);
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
            <p className="text-[13.5px] font-medium leading-[1.68] text-[#5b6074] sm:text-[16px]">
              From setup to growth, we are your all-in-one partner for
              establishing and running a successful business in the UAE.
            </p>
          </div>
        </div>

        {/* Carousel / Infinite Slider */}
        <div
          className="relative mt-8"
          onPointerDown={handlePointerDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          {/* Scrollable Track */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto pb-6 pt-2 sm:gap-8 [&::-webkit-scrollbar]:hidden"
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
            {extendedServices.map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="group flex w-[86%] bg-[#d7dde8]/40 shrink-0 flex-col justify-between rounded-[18px] transition-all duration-300 hover:shadow-[0_12px_36px_rgba(15,23,42,0.08)] sm:w-[calc(50%-16px)] md:w-[calc(33.333%-21.33px)] lg:w-[calc(24.8%-10px)]"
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
                className={`h-2 cursor-pointer transition-all duration-300 rounded-full ${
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
