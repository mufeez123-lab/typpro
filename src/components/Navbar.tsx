"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BUSINESS_SETUP_MENU,
  SERVICES_MENU,
  RESOURCES_DROPDOWN,
  MenuColumn,
} from "./navData";

interface NavLinkItem {
  label: string;
  href: string;
  type: "link" | "mega" | "dropdown";
  columns?: MenuColumn[];
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: "Home", href: "/", type: "link" },
  { label: "About", href: "/about", type: "link" },
  {
    label: "Business Setup",
    href: "/#",
    type: "mega",
    columns: BUSINESS_SETUP_MENU,
  },
  {
    label: "Services",
    href: "/services",
    type: "mega",
    columns: SERVICES_MENU,
  },
  {
    label: "Resources",
    href: "#",
    type: "dropdown",
  },
  { label: "Contact Us", href: "/contact", type: "link" },
];

function TypproLogo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center focus:outline-none"
      aria-label="TYPPRO Home"
    >
      <Image
        src="/images/typpro-logo.png"
        alt="TYPPRO Logo"
        width={1024}
        height={652}
        priority
        className="h-[60px] sm:h-[62px] w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [activeLink, setActiveLink] = useState(() => {
    if (pathname.startsWith("/services")) return "Services";
    if (pathname.startsWith("/blogs") || pathname.startsWith("/cost-calculator"))
      return "Resources";
    const matched = NAV_ITEMS.find((item) => item.href === pathname);
    return matched ? matched.label : "Home";
  });
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    "Business Setup": false,
    Services: false,
    Resources: false,
  });

  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll detection matching printlabdubai.com sticky slide-down animation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 160) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHoveredMenu(label);
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 180);
  };

  // Close dropdown on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const toggleMobileAccordion = (label: string) => {
    setMobileExpanded((prev) => {
      const nextOpen = !prev[label];
      return {
        "Business Setup": false,
        Services: false,
        Resources: false,
        [label]: nextOpen,
      };
    });
  };

  const isSubpage = pathname !== "/";

  return (
    <>
      <header
        className={
          isSticky
            ? "fixed inset-x-0 top-0 z-50 bg-[#d70000] shadow-[0_8px_30px_rgba(0,0,0,0.18)] border-b border-[#b50000] animate-navbar-slide-down"
            : isSubpage
            ? "absolute inset-x-0 top-0 z-40 bg-[#d70000] border-b border-white/20 shadow-sm"
            : "absolute inset-x-0 top-0 z-40 bg-transparent border-b border-white/25"
        }
      >
      <div className="relative mx-auto flex h-[86px] sm:max-w-[1440px] lg:max-w-[1750px] items-center justify-between px-4 sm:px-10 lg:px-14">
        {/* Left: Brand Logo */}
        <div className="flex shrink-0 items-center">
          <TypproLogo />
        </div>

        {/* Center: Primary Navigation with Mega Menu & Dropdown */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeLink === item.label;
            const isHovered = hoveredMenu === item.label;
            const hasFlyout = item.type === "mega" || item.type === "dropdown";

            return (
              <div
                key={item.label}
                className={item.type === "dropdown" ? "relative" : undefined}
                onMouseEnter={() => {
                  if (hasFlyout) handleMouseEnter(item.label);
                  else handleMouseLeave();
                }}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  onClick={() => {
                    setActiveLink(item.label);
                    setHoveredMenu(null);
                  }}
                  className={`group relative flex h-[86px] items-center gap-1.5 whitespace-nowrap text-[13px] font-medium tracking-[0.01em] ${
                    isHovered || isActive ? "text-white" : "text-white/95 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Dropdown / Mega Menu Chevron Caret */}
                  {hasFlyout && (
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-200 ${
                        isHovered
                          ? "rotate-180 text-white"
                          : "text-white/70 group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}

                  {/* Hairline indicator */}
                  <span
                    className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-white transition-all duration-200 ${
                      isActive || isHovered
                        ? "w-6 opacity-100"
                        : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-90"
                    }`}
                  />
                </Link>

                {/* =========================================================
                    DESKTOP: RESOURCES DROPDOWN (Image 4)
                   ========================================================= */}
                {item.type === "dropdown" && isHovered && (
                  <div
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                    className="absolute left-1/2 top-[82px] z-50 w-72 -translate-x-1/2 pt-2 animate-in fade-in slide-in-from-top-2 duration-150 transition-all duration-300"
                  >
                    {/* Hover Bridge */}
                    <div className="absolute -top-3 left-0 right-0 h-3" />

                    <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                      <div className="space-y-1">
                        {RESOURCES_DROPDOWN.map((res) => (
                          <Link
                            key={res.title}
                            href={res.href}
                            onClick={() => {
                              setHoveredMenu(null);
                              setActiveLink(item.label);
                            }}
                            className="group/res flex items-start gap-3 rounded-xl p-2.5 text-slate-700 transition-all duration-150 hover:bg-[#faf6f6] hover:translate-x-1"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f4f5f7] text-slate-500 transition-colors group-hover/res:bg-[#b5121d]/10 group-hover/res:text-[#b5121d]">
                              {res.icon}
                            </span>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-semibold text-[#1a1112] transition-colors group-hover/res:text-[#b5121d]">
                                {res.title}
                              </span>
                              {res.description && (
                                <span className="text-[11px] text-slate-500">
                                  {res.description}
                                </span>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Golden Visa & Phone CTAs */}
        <div className="ml-auto mr-3 hidden shrink-0 items-center gap-2.5 md:flex lg:ml-0 lg:mr-0 lg:gap-3">
          <Link
            href="/services/golden-visa"
            className="inline-flex h-[38px] items-center gap-2 whitespace-nowrap rounded-[6px] bg-white px-4 text-[12.5px] font-semibold tracking-[0.005em] text-[#1c1c1c] shadow-sm transition-all duration-200 hover:bg-white/90 hover:shadow-md xl:px-5"
          >
            {/* Minimal visa/ID card icon */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#222222]"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2.5" />
              <line x1="10" y1="10" x2="22" y2="10" />
              <line x1="6" y1="15" x2="10" y2="15" />
            </svg>
            <span>Golden Visa</span>
          </Link>

          <a
            href="tel:+971568204558"
            className="inline-flex h-[38px] items-center whitespace-nowrap rounded-[6px] border border-white/80 bg-white/[0.04] px-4 text-[13px] font-bold tracking-[0.02em] text-white backdrop-blur-[2px] transition-all duration-200 hover:border-white hover:bg-white/15 xl:px-5"
          >
            +971 56 820 4558
          </a>
        </div>

        {/* Mobile Menu Trigger (Animated Hamburger -> X) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative z-[70] inline-flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[6px] border border-white/35 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:border-white/75 hover:bg-white/20 active:scale-95 lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
        >
          <span
            className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ease-in-out ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-200 ease-in-out ${
              mobileOpen ? "scale-x-0 opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ease-in-out ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* ===================================================================
          DESKTOP: MEGA MENU FLYOUT (Image 1 reference design)
          Centered relative to the navbar header
         =================================================================== */}
      {(hoveredMenu === "Business Setup" || hoveredMenu === "Services") && (
        <div
          onMouseEnter={() => {
            if (hoveredMenu) handleMouseEnter(hoveredMenu);
          }}
          onMouseLeave={handleMouseLeave}
          className="absolute left-1/2 top-[82px] z-50 w-[calc(100vw-3rem)] max-w-[1360px] -translate-x-1/2 pt-2 transition-all duration-300"
        >
          {/* Hover Bridge to keep cursor connected between header and menu */}
          <div className="absolute -top-3 left-0 right-0 h-3" />

          {/* Mega Menu White Card Container */}
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.22)] lg:p-7">
            {(() => {
              const currentItem = NAV_ITEMS.find((i) => i.label === hoveredMenu);
              const columns = currentItem?.columns || [];

              return (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                  {columns.map((col, idx) => (
                    <div
                      key={col.category + idx}
                      className="flex flex-col justify-between rounded-xl  bg-[#F8F9FA] p-4.5 transition-colors hover:border-slate-300/80 lg:p-1.5"
                    >
                      <div>
                        {/* Category Heading Box (Refer to Image 1) */}
                        <div className="mb-3.5 flex items-center justify-between rounded-lg border border-slate-200 bg-[#d70000] px-4 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                          <h3 className="text-[13.5px] font-bold tracking-tight text-white">
                            {col.category}
                          </h3>
                        </div>

                        {/* List of services / formation items with icons */}
                        <ul className="space-y-1">
                          {col.items.map((subItem) => (
                            <li key={subItem.title}>
                              <Link
                                href={subItem.href}
                                onClick={() => {
                                  setHoveredMenu(null);
                                  if (currentItem) setActiveLink(currentItem.label);
                                }}
                                className="group/item flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-slate-700 transition-all duration-400 hover:translate-x-2  hover:text-[#b5121d] "
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center text-slate-400 transition-colors group-hover/item:text-[#b5121d]">
                                  {subItem.icon}
                                </span>
                                <span className="flex-1 leading-snug">
                                  {subItem.title}
                                </span>
                                {subItem.badge && (
                                  <span className="rounded-full bg-[#b5121d]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#b5121d]">
                                    {subItem.badge}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      </header>

      {/* ===================================================================
          MOBILE: SLIDE-OVER NAVIGATION DRAWER (Outside <header> so fixed
          positioning works even when sticky navbar has CSS transform)
         =================================================================== */}
      {/* Click-Outside Blurred Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[80] bg-black/55 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Slide-Over Panel */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
        className={`fixed bottom-0 right-0 top-0 z-[90] flex w-full max-w-[400px] flex-col bg-white text-[#0a0a0a] shadow-[0_24px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Brand Header Bar matching 86px Navbar height */}
        <div className="flex h-[86px] shrink-0 items-center justify-between border-b border-[#b50000] bg-[#d70000] px-6">
          <div onClick={() => setMobileOpen(false)}>
            <TypproLogo />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border border-white/35 bg-white/10 text-white transition-all duration-200 hover:border-white hover:bg-white/20 active:scale-95"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Scrollable Navigation Links & Accordions */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p className="mb-3 px-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#8c8c8c]">
            Navigation
          </p>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const expandable =
                item.type === "mega" || item.type === "dropdown";
              const expanded = mobileExpanded[item.label];
              const isActive = activeLink === item.label;

              if (expandable) {
                return (
                  <div
                    key={item.label}
                    className={`overflow-hidden rounded-[6px] border transition-colors duration-200 ${
                      expanded
                        ? "border-[#d70000]/30 bg-[#fafafa]"
                        : "border-transparent bg-white hover:bg-[#f7f7f7]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggleMobileAccordion(item.label)}
                      className="flex w-full cursor-pointer items-center justify-between px-3.5 py-3.5 text-left"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            expanded || isActive
                              ? "bg-[#d70000]"
                              : "bg-[#d4d4d4]"
                          }`}
                        />
                        <span
                          className={`text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                            expanded ? "text-[#d70000]" : "text-[#0a0a0a]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>

                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-[6px] transition-all duration-300 ${
                          expanded
                            ? "rotate-180 bg-[#d70000] text-white"
                            : "bg-[#f2f2f2] text-[#555555]"
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </button>

                    {/* Smooth Grid-Row Animated Submenu */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                        expanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-3 px-3 pb-3.5 pt-1">
                          {item.type === "mega" &&
                            item.columns?.map((col) => (
                              <div
                                key={col.category}
                                className="rounded-[6px] bg-[#f2f3f5] p-3"
                              >
                                <h4 className="mb-2 px-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d70000]">
                                  {col.category}
                                </h4>

                                <div className="space-y-1">
                                  {col.items.map((sub) => (
                                    <Link
                                      key={sub.title}
                                      href={sub.href}
                                      tabIndex={expanded ? 0 : -1}
                                      onClick={() => {
                                        setActiveLink(item.label);
                                        setMobileOpen(false);
                                      }}
                                      className="group flex items-center justify-between gap-2.5 rounded-[6px] border border-[#e9eaec] bg-white px-3 py-2.5 text-[13px] font-medium text-[#222222] transition-all duration-200 hover:border-[#d70000]/45 hover:text-[#d70000]"
                                    >
                                      <span className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#777777] transition-colors group-hover:text-[#d70000]">
                                          {sub.icon}
                                        </span>
                                        <span className="truncate">
                                          {sub.title}
                                        </span>
                                      </span>

                                      <span className="flex shrink-0 items-center gap-1.5">
                                        {sub.badge && (
                                          <span className="rounded-[4px] bg-[#d70000]/10 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#d70000]">
                                            {sub.badge}
                                          </span>
                                        )}
                                        <svg
                                          width="12"
                                          height="12"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.2"
                                          className="text-[#aaaaaa] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#d70000]"
                                          aria-hidden="true"
                                        >
                                          <path d="M9 18l6-6-6-6" />
                                        </svg>
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}

                          {item.type === "dropdown" && (
                            <div className="space-y-1.5">
                              {RESOURCES_DROPDOWN.map((res) => (
                                <Link
                                  key={res.title}
                                  href={res.href}
                                  tabIndex={expanded ? 0 : -1}
                                  onClick={() => {
                                    setActiveLink(item.label);
                                    setMobileOpen(false);
                                  }}
                                  className="group flex items-start gap-3 rounded-[6px] border border-[#eaeaea] bg-white p-3 transition-colors duration-200 hover:border-[#d70000]/45"
                                >
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#f5f5f5] text-[#555555] transition-colors group-hover:bg-[#d70000]/10 group-hover:text-[#d70000]">
                                    {res.icon}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-semibold text-[#111111] transition-colors group-hover:text-[#d70000]">
                                      {res.title}
                                    </span>
                                    {res.description && (
                                      <span className="mt-0.5 block text-[11.5px] leading-snug text-[#666666]">
                                        {res.description}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveLink(item.label);
                    setMobileOpen(false);
                  }}
                  className={`group flex items-center justify-between rounded-[6px] px-3.5 py-3.5 transition-colors duration-200 ${
                    isActive
                      ? "bg-[#fff5f5] text-[#d70000]"
                      : "text-[#0a0a0a] hover:bg-[#f7f7f7]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#d70000]" : "bg-[#d4d4d4]"
                      }`}
                    />
                    <span className="text-[15px] font-semibold tracking-[-0.01em]">
                      {item.label}
                    </span>
                  </span>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? "text-[#d70000]" : "text-[#999999]"
                    }`}
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H9M17 7V15" />
                  </svg>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Pinned Bottom Action Area */}
        <div className="shrink-0 border-t border-[#ececec] bg-[#f8f8f8] px-5 py-4">
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="group flex h-11 w-full items-center justify-between rounded-[6px] bg-[#d70000] pl-4 pr-2 text-[13px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#b50000] active:scale-[0.99]"
          >
            <span>Book Free Consultation</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-white text-[#0a0a0a] transition-transform duration-200 group-hover:translate-x-0.5">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M17 7H9M17 7V15" />
              </svg>
            </span>
          </Link>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <Link
              href="/services/golden-visa"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 items-center justify-center gap-1.5 rounded-[6px] border border-[#e2e2e2] bg-white px-3 text-[12px] font-semibold text-[#111111] transition-colors hover:border-[#0a0a0a]"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d70000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="2.5" />
                <line x1="10" y1="10" x2="22" y2="10" />
                <line x1="6" y1="15" x2="10" y2="15" />
              </svg>
              <span>Golden Visa</span>
            </Link>

            <a
              href="tel:+971568204558"
              className="flex h-10 items-center justify-center gap-1.5 rounded-[6px] border border-[#e2e2e2] bg-white px-3 text-[12px] font-semibold text-[#111111] transition-colors hover:border-[#d70000] hover:text-[#d70000]"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d70000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
