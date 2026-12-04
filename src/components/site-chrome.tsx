import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import mountFooterWatermark from "@/assets/mount-footer-watermark.png";
import mountJudiNavLogo from "@/assets/Mountjudilogo-nav.jpg";
import faviconIcon from "@/assets/favicon.png";

type NavRoute =
  | "/"
  | "/portfolio"
  | "/thesis"
  | "/funds"
  | "/team"
  | "/about"
  | "/media"
  | "/contact";

type PortfolioFundSearch = { fund?: "ALL" | "MJIGF" | "MJIMF" };

type NavSection = {
  id: string;
  label: string;
  search?: PortfolioFundSearch;
};

const nav: readonly {
  to: NavRoute;
  label: string;
  sections: readonly NavSection[];
}[] = [
  {
    to: "/",
    label: "Home",
    sections: [
      { id: "home-hero", label: "Overview" },
      { id: "home-stats", label: "Portfolio Corridor" },
      { id: "founder-voices", label: "Founder Voices" },
    ],
  },
  {
    to: "/portfolio",
    label: "Portfolio",
    sections: [
      { id: "portfolio-directory", label: "All Companies", search: {} },
      { id: "portfolio-directory", label: "MJIGF", search: { fund: "MJIGF" } },
      { id: "portfolio-directory", label: "MJIMF", search: { fund: "MJIMF" } },
    ],
  },
  {
    to: "/thesis",
    label: "Thesis",
    sections: [
      { id: "thesis-overview", label: "Our Investment Thesis" },
      { id: "consumer", label: "Consumer Brands" },
      { id: "consumer-enablers", label: "Consumer Enablers" },
      { id: "disruptive-tech", label: "Disruptive Tech" },
    ],
  },
  {
    to: "/funds",
    label: "Funds",
    sections: [
      { id: "fund-vehicles", label: "SEBI Registered AIFs" },
      { id: "statutory-notice", label: "Statutory Risk Notice" },
    ],
  },
  {
    to: "/team",
    label: "Team",
    sections: [
      { id: "executive-team", label: "Executive Team" },
      { id: "general-partners", label: "General Partners & IC" },
      { id: "advisory-board", label: "Advisory Board" },
    ],
  },
  {
    to: "/about",
    label: "About",
    sections: [
      { id: "about-hero", label: "Why MJV Exists" },
      { id: "investment-thesis", label: "Core Pillars" },
      { id: "value-system", label: "MJV Principles" },
    ],
  },
  {
    to: "/media",
    label: "Media",
    sections: [
      { id: "portfolio-milestones", label: "Portfolio Milestones" },
      { id: "youtube-presence", label: "YouTube Presence" },
      { id: "portfolio-news-insights", label: "Portfolio News & Insights" },
    ],
  },
  {
    to: "/contact",
    label: "Contact",
    sections: [],
  },
];

function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  return false;
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<NavRoute | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<NavRoute | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    // Always scroll to top — whether same page or new page
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleSectionClick = useCallback(
    (to: NavRoute, section: NavSection) => {
      setOpenMenu(null);
      setMobileOpen(false);
      if (to === "/portfolio" && section.search !== undefined) {
        const isSamePath = location.pathname === "/portfolio";
        void navigate({ to: "/portfolio", search: section.search, hash: section.id }).then(() => {
          if (isSamePath) {
            window.requestAnimationFrame(() => scrollToSectionId(section.id));
          }
        });
      } else if (location.pathname === to && !location.searchStr) {
        window.history.replaceState(null, "", `${to}#${section.id}`);
        scrollToSectionId(section.id);
      } else {
        void navigate({ to, hash: section.id }).then(() => {
          window.requestAnimationFrame(() => scrollToSectionId(section.id));
        });
      }
    },
    [location.pathname, location.searchStr, navigate],
  );

  // Scroll smoothly when navigating to a route with a hash fragment
  useEffect(() => {
    const hash = location.hash?.replace(/^#/, "");
    if (!hash) return;
    let attempts = 0;
    const maxAttempts = 18;
    let timer = 0;

    const tryScroll = () => {
      if (scrollToSectionId(hash) || attempts >= maxAttempts) return;
      attempts += 1;
      timer = window.setTimeout(tryScroll, 60);
    };

    timer = window.setTimeout(tryScroll, 30);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY.current;

        setScrolled(currentScrollY > 10);

        // Always show when near the very top of the page
        if (currentScrollY <= 20) {
          setVisible(true);
        } else if (delta > 8 && currentScrollY > 80) {
          // Scrolling down -> hide navbar
          setVisible(false);
        } else if (delta < -8) {
          // Scrolling up -> reveal navbar
          setVisible(true);
        }

        lastScrollY.current = currentScrollY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const hasProfileOpen = Boolean(
    (location.search as { profile?: unknown } | undefined)?.profile ||
      location.searchStr?.includes("profile="),
  );
  const isVisible = visible || mobileOpen || hasProfileOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-transform duration-300 ease-in-out border-b border-neutral-200/80 ${scrolled ? "shadow-sm" : ""
          } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 h-16 sm:h-[76px]">
          {/* Left: Brand logo */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none shrink-0"
            onClick={handleNavClick}
          >
            <img
              src={mountJudiNavLogo}
              alt="Mount Judi Ventures"
              fetchPriority="high"
              decoding="async"
              className="h-14 sm:h-[68px] w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Right: Clean inline links with dropdown chevrons */}
          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
              {nav.map((n) => {
                const hasDropdown = n.sections.length > 0;
                const isOpen = hasDropdown && openMenu === n.to;
                return (
                  <div
                    key={n.to}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenMenu(n.to)}
                    onMouseLeave={() => hasDropdown && setOpenMenu((cur) => (cur === n.to ? null : cur))}
                  >
                    <Link
                      to={n.to}
                      activeOptions={{ exact: n.to === "/" }}
                      className="inline-flex items-center gap-1 py-2 font-sans text-[13px] xl:text-[14px] font-normal text-neutral-800 hover:text-[#036089] transition-colors duration-150 focus:outline-none whitespace-nowrap"
                      activeProps={{
                        className: "!text-[#036089] !font-semibold",
                      }}
                      onClick={handleNavClick}
                      aria-haspopup={hasDropdown ? "true" : undefined}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                    >
                      <span>{n.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#036089]" : ""
                            }`}
                        />
                      )}
                    </Link>

                    {isOpen && (
                      <div className="absolute right-0 xl:left-0 xl:right-auto top-full pt-3 z-50 min-w-[235px]">
                        <div className="rounded-xl bg-white border border-neutral-200/90 shadow-[0_14px_36px_-10px_rgba(12,26,46,0.2)] p-2">
                          <div className="px-3 pt-1 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold border-b border-neutral-100 mb-1">
                            {n.label} Sections
                          </div>
                          <div className="flex flex-col gap-0.5">
                            {n.sections.map((section) => (
                              <button
                                key={`${section.id}-${section.label}`}
                                type="button"
                                onClick={() => handleSectionClick(n.to, section)}
                                className="w-full text-left px-3 py-2 rounded-lg font-sans text-[13px] font-medium text-neutral-700 hover:bg-[#f0f8ff] hover:text-[#036089] transition-colors flex items-center justify-between gap-2 group/item"
                              >
                                <span className="truncate">{section.label}</span>
                                <ArrowRight className="h-3 w-3 shrink-0 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#036089]" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Mobile/tablet menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              className="lg:hidden h-9 px-3.5 rounded-lg border border-neutral-200 text-neutral-900 font-sans text-xs font-semibold hover:bg-neutral-100 transition-colors"
            >
              {mobileOpen ? "Close ✕" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer (Desktop & Mobile) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-2xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            className="relative z-10 w-full max-w-md bg-white border-l border-neutral-200 shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-y-auto animate-fade-in h-full"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <img
                  src={mountJudiNavLogo}
                  alt="Mount Judi Ventures"
                  className="h-12 w-auto object-contain mix-blend-multiply"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="h-9 w-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {nav.map((n) => {
                  const hasDropdown = n.sections.length > 0;
                  const isExpanded = hasDropdown && mobileExpanded === n.to;
                  return (
                    <div key={n.to} className="rounded-xl border border-neutral-100 bg-neutral-50/50 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <Link
                          to={n.to}
                          activeOptions={{ exact: n.to === "/" }}
                          onClick={handleNavClick}
                          className="flex-1 py-3 px-4 font-sans text-base font-semibold text-neutral-900 hover:text-[#036089] transition-colors flex items-center justify-between"
                        >
                          <span>{n.label}</span>
                        </Link>
                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => setMobileExpanded((cur) => (cur === n.to ? null : n.to))}
                            aria-label={`Toggle ${n.label} sections`}
                            aria-expanded={isExpanded}
                            className="p-3 text-neutral-500 hover:text-neutral-900 transition-colors"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180 text-[#036089]" : ""
                                }`}
                            />
                          </button>
                        )}
                      </div>
                      {isExpanded && (
                        <div className="px-3 pb-2.5 pt-1 flex flex-col gap-1 border-t border-neutral-100 bg-white">
                          {n.sections.map((section) => (
                            <button
                              key={`${section.id}-${section.label}`}
                              type="button"
                              onClick={() => handleSectionClick(n.to, section)}
                              className="w-full text-left px-3 py-2 rounded-lg font-sans text-sm font-medium text-neutral-600 hover:bg-[#f0f8ff] hover:text-[#036089] transition-colors flex items-center justify-between"
                            >
                              <span>{section.label}</span>
                              <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Link
                  to="/perspective"
                  onClick={handleNavClick}
                  className="py-3 px-4 rounded-xl font-sans text-base font-semibold text-neutral-900 hover:bg-neutral-100 transition-all flex items-center justify-between group"
                >
                  <span>Perspectives</span>
                  <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1 transition-all" />
                </Link>
              </nav>
            </div>

            <div className="pt-6 space-y-4 border-t border-neutral-100 mt-6">
              <Link
                to="/contact"
                onClick={handleNavClick}
                className="w-full brutal-btn-primary justify-center text-center !py-3.5 font-sans font-semibold text-sm"
              >
                <span className="h-2 w-2 rounded-full bg-white" />
                Pitch your startup →
              </Link>
              <div className="font-mono text-[10px] text-[var(--ink-muted)] text-center tracking-wider">
                SEBI REG: IN/AIF2/18-19/0536 &amp; IN/AIF1/22-23/1068
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter({ hideCta = false }: { hideCta?: boolean } = {}) {
  return (
    <footer className="w-full bg-[var(--paper)] text-neutral-900 pt-12 sm:pt-16 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      {/* Mountain watermark overlapping the main footer */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none flex justify-center items-end select-none opacity-[0.26] overflow-hidden z-20">
        <img
          src={mountFooterWatermark}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[1900px] min-w-[1300px] h-[520px] sm:h-[640px] md:h-[740px] lg:h-[840px] object-contain object-bottom translate-y-3 sm:translate-y-4"
        />
      </div>

      <div className="mx-auto max-w-[1280px] relative z-10">
        {/* ── Main Rounded Container (Split Slate Navy/White Card) ── */}
        <div className="rounded-[32px] sm:rounded-[40px] border border-black/10 hover:border-[#1e6086] overflow-hidden bg-white shadow-xs transition-all duration-300">
          {/* Top Half: Left (Slate Navy) / Right (White) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Slate Navy Box */}
            <div className="lg:col-span-6 bg-[#1e6086] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                {/* Label */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b78c2d]" />
                  <span>Mount Judi | Investment Partners</span>
                </div>

                {/* Main Headline */}
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.08]">
                  Backing bold ideas. Building enduring companies.
                </h2>

                <p className="mt-4 max-w-md font-sans text-sm sm:text-base text-white/85 leading-relaxed">
                  We partner with ambitious founders building businesses that shape industries and create lasting impact.
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
                  >
                    Explore Our Portfolio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Bottom Left: Institutional Portals & Inquiries */}
              <div className="mt-10 sm:mt-14">
                <div className="font-sans text-xs text-white/75 mb-3 font-medium">
                  Institutional Portals &amp; Inquiries
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Founder Pitch Deck */}
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white hover:bg-[#f0f8ff] text-neutral-950 transition-all shadow-xs group"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#1e6086] text-white flex items-center justify-center text-xs">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-left leading-tight">
                      <span className="block font-mono text-[8.5px] uppercase tracking-wider text-[#1e6086]/75 font-bold">
                        FOR FOUNDERS
                      </span>
                      <span className="font-sans text-xs font-bold text-neutral-900 flex items-center gap-1">
                        Pitch Your Startup <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                      </span>
                    </span>
                  </Link>

                  {/* LP Allocation Data */}
                  <Link
                    to="/funds"
                    className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all shadow-xs group"
                  >
                    <span className="w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center text-xs">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-left leading-tight">
                      <span className="block font-mono text-[8.5px] uppercase tracking-wider text-white/70 font-bold">
                        FOR INVESTORS
                      </span>
                      <span className="font-sans text-xs font-bold text-white flex items-center gap-1">
                        SEBI AIF Funds <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: White 3-Column Link Grid */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div className="grid grid-cols-3 gap-6 sm:gap-10">
                {/* Col 1: FIRM */}
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 mb-6">
                    Firm
                  </h3>
                  <ul className="space-y-3 font-sans text-xs sm:text-[13px] text-neutral-700">
                    <li><Link to="/about" className="hover:text-black transition-colors">About MJV</Link></li>
                    <li><Link to="/team" search={{ profile: undefined }} className="hover:text-black transition-colors">Partners &amp; Team</Link></li>
                    <li><Link to="/thesis" className="hover:text-black transition-colors">Investment Thesis</Link></li>
                    <li><Link to="/media" className="hover:text-black transition-colors">Media Room</Link></li>
                    <li><Link to="/faq" className="hover:text-black transition-colors">FAQs</Link></li>
                  </ul>
                </div>

                {/* Col 2: VENTURES */}
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 mb-6">
                    Ventures
                  </h3>
                  <ul className="space-y-3 font-sans text-xs sm:text-[13px] text-neutral-700">
                    <li><Link to="/portfolio" className="hover:text-black transition-colors">Active Portfolio</Link></li>
                    <li><Link to="/perspective" className="hover:text-black transition-colors">Perspectives</Link></li>
                    <li><Link to="/funds" className="hover:text-black transition-colors">Funds</Link></li>
                    <li><Link to="/contact" className="hover:text-black transition-colors">Submit Pitch</Link></li>
                  </ul>
                </div>

                {/* Col 3: FOLLOW */}
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 mb-6">
                    Follow
                  </h3>
                  <ul className="space-y-3 font-sans text-xs sm:text-[13px] text-neutral-700">
                    <li>
                      <a
                        href="https://www.linkedin.com/company/mount-judi-ventures/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-black transition-colors"
                      >
                        LinkedIn
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.youtube.com/@mountjudiventures/featured"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-black transition-colors"
                      >
                        YouTube
                      </a>
                    </li>
                    <li>
                      <span className="block text-[11px] text-neutral-400 font-mono uppercase tracking-wider">Corporate Office</span>
                      <span className="block text-xs text-neutral-600 mt-0.5 leading-snug">
                        4th Fl, #85, Sheriff House, Richmond Rd, Bengaluru – 560025
                      </span>
                    </li>
                    <li>
                      <span className="block text-[11px] text-neutral-400 font-mono uppercase tracking-wider">Registered Address</span>
                      <span className="block text-xs text-neutral-600 mt-0.5 leading-snug">
                        Mount Judi Ventures LLP
                        <br />
                        1/1, The Presidency, #1, St. Marks Road,
                        <br />
                        Bengaluru – 560 001
                      </span>
                    </li>
                    <li>
                      <div className="text-xs text-neutral-700 font-mono flex flex-wrap items-center gap-1.5">
                        <a href="tel:+919699831366" className="hover:text-black hover:underline">+91 96998 31366</a>
                        <span className="text-neutral-400">/</span>
                        <a href="tel:+919880365936" className="hover:text-black hover:underline">+91 98803 65936</a>
                      </div>
                    </li>
                    <li>
                      <a
                        href="mailto:info@mountjudi.com"
                        className="font-bold text-neutral-900 underline underline-offset-4 hover:text-black transition-colors"
                      >
                        info@mountjudi.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Sub-Bar of Card: Legal Links + Stamps + Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-black/10 px-8 sm:px-12 py-6 bg-white">
            {/* Left: Legal Links */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-sans text-xs font-bold text-neutral-700">
              <Link to="/privacy" className="hover:text-black transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-black transition-colors">Terms</Link>
              <Link to="/disclosures" className="hover:text-black transition-colors">SEBI Disclosures</Link>
              <Link to="/faq" className="hover:text-black transition-colors">FAQs</Link>
              <Link to="/contact" className="hover:text-black transition-colors">Contact</Link>
              <Link to="/team" search={{ profile: undefined }} className="hover:text-black transition-colors">Careers</Link>
            </div>

            {/* Center: The Two Circular Stamps */}
            <div className="flex items-center gap-6">
              {/* SEBI AIFs */}
              <div className="flex flex-col items-center text-center">
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  SEBI
                </span>
                <div className="w-10 h-10 rounded-full border-2 border-neutral-900 bg-neutral-900 text-white flex flex-col items-center justify-center shadow-2xs">
                  <span className="font-mono font-black text-sm leading-none tracking-tight">||</span>
                  <span className="font-mono text-[5.5px] font-black uppercase tracking-tight leading-none mt-0.5">
                    AIFs
                  </span>
                </div>
                <span className="font-mono text-[7px] font-bold uppercase tracking-wider text-neutral-500 mt-1">
                  REGISTERED
                </span>
              </div>

              {/* UN PRI Signatory */}
              <div className="flex flex-col items-center text-center">
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  SIGNATORY
                </span>
                <div className="w-10 h-10 rounded-full border-2 border-neutral-900 bg-white text-neutral-950 flex flex-col items-center justify-center shadow-2xs">
                  <span className="font-mono font-black text-[11px] leading-none">PRI</span>
                  <span className="font-mono text-[5px] font-bold uppercase tracking-tight leading-none text-neutral-600 mt-0.5">
                    ETHICAL
                  </span>
                </div>
                <span className="font-mono text-[7px] font-bold uppercase tracking-wider text-neutral-500 mt-1">
                  PRINCIPLES
                </span>
              </div>
            </div>

            {/* Right: Copyright */}
            <div className="font-sans text-xs text-neutral-600 font-medium">
              ©{new Date().getFullYear()} Mount Judi Ventures LLP
            </div>
          </div>

          {/* Regulatory Non-Offer Disclaimer Strip */}
          <div className="border-t border-black/10 px-8 sm:px-12 py-4 bg-neutral-50/80 font-sans text-[11px] leading-relaxed text-neutral-600">
            Informational only: Nothing on this site constitutes an offer to sell or solicitation of an offer to buy units in any Alternative Investment Fund, nor investment, legal, or tax advice. AIF participation is restricted to eligible investors via confidential Private Placement Memorandum under SEBI (AIF) Regulations, 2012. Venture investments carry capital-loss and illiquidity risk; past performance does not indicate future returns.{" "}
            <Link to="/disclosures" className="font-semibold text-[#1e6086] underline underline-offset-2 hover:text-neutral-950">
              Read full SEBI &amp; Risk Disclosures
            </Link>
            .
          </div>
        </div>

        {/* ── Giant Architectural Brand Title (Directly underneath the card on the canvas) ── */}
        <div className="pt-12 sm:pt-16 pb-4 text-center select-none overflow-hidden">
          <div className="inline-flex items-start justify-center flex-nowrap relative">
            <h2 className="font-display font-black text-5xl sm:text-8xl md:text-9xl lg:text-[130px] uppercase tracking-[-0.03em] leading-none">
              <span className="text-[#036089]">MOUNT JUDI</span>
            </h2>
            <img
              src={faviconIcon}
              alt="Mount Judi ship emblem"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="w-7 sm:w-11 md:w-16 lg:w-20 xl:w-24 h-auto object-contain -mt-1.5 sm:-mt-3 md:-mt-5 lg:-mt-7 xl:-mt-8 ml-1.5 sm:ml-2.5 md:ml-3 shrink-0 pointer-events-none select-none"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
