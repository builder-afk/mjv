import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { companies, type Company } from "../lib/portfolio-data";
import { PortfolioNewsScrollytelling } from "@/components/portfolio-scrollytelling";
import { formatMmmYy } from "@/lib/utils";
import skyeairWebp from "@/assets/skyeair.jpg";
import billPng from "@/assets/bill.jpg";
import narayanJpg from "@/assets/narayan.jpg";

const PORTFOLIO_ACTION_IMAGES = [
  {
    src: skyeairWebp,
    title: "Skye Air Mobility",
    alt: "Skye Air Mobility Autonomous Drone Logistics",
    objectClass: "object-center",
    href: "https://yourstory.com/2026/03/drone-skye-air-9-million-funding-ian-alpha-fund",
  },
  {
    src: billPng,
    title: "InnAccel × Bill Gates",
    alt: "Bill Gates showcasing InnAccel Fetal Lite technology",
    objectClass: "object-center",
    href: "https://www.gatesfoundation.org/about/committed-grants/2025/11/inv-092355",
  },
  {
    src: narayanJpg,
    title: "4baseCare Lab",
    alt: "N. R. Narayana Murthy inaugurating 4baseCare facility",
    objectClass: "object-top",
    href: "https://economictimes.indiatimes.com/tech/funding/infosys-backed-4basecare-raises-rs-128-crore-plans-to-take-its-cancer-testing-platform-global/articleshow/131638999.cms",
  },
] as const;

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      {
        title: "Media & Press Coverage | Mount Judi Ventures",
      },
      {
        name: "description",
        content:
          "Verified press coverage and commercial milestones across the Mount Judi Ventures portfolio. Deep-tech logistics, precision oncology, and computer vision records.",
      },
      {
        property: "og:title",
        content: "Media & Press Coverage | Mount Judi Ventures",
      },
      { property: "og:url", content: "/media" },
    ],
    links: [{ rel: "canonical", href: "/media" }],
  }),
  component: MediaPage,
});

function MediaPage() {
  const [showAllCompanyPress, setShowAllCompanyPress] = useState(false);
  const [actionIndex, setActionIndex] = useState(0);

  const activeAction = PORTFOLIO_ACTION_IMAGES[actionIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActionIndex((prev) => (prev + 1) % PORTFOLIO_ACTION_IMAGES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [actionIndex]);

  /* Quick map to lookup full company profiles & official logos */
  const companyMap = useMemo(() => {
    return new Map(companies.map((c) => [c.slug, c]));
  }, []);

  /* Aggregate all milestones from portfolio data for the full archive */
  const allPortfolioPress = useMemo(() => {
    return companies
      .flatMap((company) =>
        (company.milestones || []).map((m) => ({
          company: company.name,
          slug: company.slug,
          sector: company.sector,
          title: m.title,
          url: m.url,
          image: m.image,
        })),
      )
      .filter((m) => m.url && m.url !== "#");
  }, []);

  const visiblePress = showAllCompanyPress ? allPortfolioPress : allPortfolioPress.slice(0, 12);

  const totalMentions = allPortfolioPress.length;
  const uniqueSources = new Set(
    allPortfolioPress.map((p) => {
      const parts = p.title.split(/[-–:]/);
      return parts[0]?.trim() || "Unknown";
    }),
  ).size;
  const companiesCovered = new Set(allPortfolioPress.map((p) => p.company)).size;

  return (
    <div className="bg-[var(--paper)] text-[var(--ink)] min-h-screen">
      {/* ═══════════════════════════════════════════════════════════
          0. LEAD HERO - 3-COLUMN PORTFOLIO DOSSIER & MEDIA HIGHLIGHTS
      ═══════════════════════════════════════════════════════════ */}
      <section id="press-releases" className="scroll-mt-24 relative overflow-hidden bg-white pt-4 pb-4 sm:pt-6 sm:pb-6">
        <div className="container-tight">

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[0.98] text-neutral-950 mb-8 sm:mb-10">
            Press Releases
          </h1>

          {/* 3-Column Dossier Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 items-start">
            {/* ──────────────────────────────────────────────────────────
                COLUMN 1: PORTFOLIO MILESTONES
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between pb-4">
                <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                  Portfolio Milestones
                </h2>
              </div>

              <div className="space-y-4">
                {/* Card 1: 4baseCare & Cancer Institute (WIA) */}
                <div className="rounded-[24px] bg-white border border-neutral-300/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#036089] text-white text-[11px] font-bold tracking-wide">
                      2024–Present
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-neutral-400 mt-3 mb-1 uppercase tracking-wider">
                    Clinical Lab Ecosystem
                  </div>
                  <p className="text-sm font-bold text-neutral-900 leading-snug">
                    Partnership of{" "}
                    <a
                      href="https://www.linkedin.com/company/4basecare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#036089] hover:text-[#C78D1E] hover:underline inline-flex items-center gap-0.5"
                    >
                      4baseCare
                    </a>{" "}
                    with{" "}
                    <a
                      href="https://www.linkedin.com/company/cancer-institute-wia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#036089] hover:text-[#C78D1E] hover:underline inline-flex items-center gap-0.5"
                    >
                      Cancer Institute (WIA)
                    </a>
                    , Adyar, Chennai is an important step. The partnership will add Comprehensive
                    Genomic Profiling (CGP) to the institute’s laboratory ecosystem.
                  </p>
                  <div className="mt-4 pt-1">
                    <div className="relative flex items-center w-full">
                      <div className="w-full h-[2px] bg-neutral-200 rounded-full" />
                      <div className="absolute left-0 w-2 h-2 rounded-full bg-neutral-900" />
                      <div className="absolute right-0 w-2 h-2 rounded-full bg-neutral-900" />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-1">
                      <span>Adyar</span>
                      <span>Present</span>
                    </div>
                  </div>
                </div>

                {/* Card 2: Skye Air Mobility in Ericsson Innovation Challenge */}
                <div className="rounded-[24px] bg-white border border-neutral-300/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#036089] text-white text-[11px] font-bold tracking-wide">
                      2024–Present
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-neutral-400 mt-3 mb-1 uppercase tracking-wider">
                    Autonomous Drone Logistics
                  </div>
                  <p className="text-sm font-bold text-neutral-900 leading-snug">
                    <a
                      href="https://www.linkedin.com/company/skye-air-mobility/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#036089] hover:text-[#C78D1E] hover:underline inline-flex items-center gap-0.5"
                    >
                      Skye Air Mobility
                    </a>{" "}
                    emerged as one of the six winning startups globally at the{" "}
                    <a
                      href="https://www.linkedin.com/company/ericsson/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#036089] hover:text-[#C78D1E] hover:underline inline-flex items-center gap-0.5"
                    >
                      Ericsson
                    </a>{" "}
                    Innovation Challenge for autonomous beyond-visual-line-of-sight drone logistics networks.
                  </p>
                  <div className="mt-4 pt-1">
                    <div className="relative flex items-center w-full">
                      <div className="w-full h-[2px] bg-neutral-200 rounded-full" />
                      <div className="absolute left-0 w-2 h-2 rounded-full bg-neutral-900" />
                      <div className="absolute right-0 w-2 h-2 rounded-full bg-neutral-900" />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-1">
                      <span>Nov</span>
                      <span>Present</span>
                    </div>
                  </div>
                </div>

                {/* Card 3: 4baseCare Series B */}
                <div className="rounded-[24px] bg-white border border-neutral-300/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C78D1E] text-white text-[11px] font-bold tracking-wide">
                      2021–2024
                    </span>
                    <div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-neutral-400 mt-3 mb-1 uppercase tracking-wider">
                    Series B / Institutional Scale
                  </div>
                  <p className="text-sm font-bold text-neutral-900 leading-snug">
                    <a
                      href="https://www.linkedin.com/company/4basecare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#036089] hover:text-[#C78D1E] hover:underline inline-flex items-center gap-0.5"
                    >
                      4baseCare
                    </a>{" "}
                    closed ₹128 Cr ($15M+) Series B led by Infosys Technology Trust to expand South Asian cancer genomics testing across APAC &amp; global clinical research centers.
                  </p>
                  <div className="mt-4 pt-1">
                    <div className="relative flex items-center w-full">
                      <div className="w-full h-[2px] bg-neutral-200 rounded-full" />
                      <div className="absolute left-0 w-2 h-2 rounded-full bg-neutral-900" />
                      <div className="absolute right-0 w-2 h-2 rounded-full bg-neutral-900" />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-1">
                      <span>Sept</span>
                      <span>Aug</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                COLUMN 2: SECTOR FOCUS / IN THE FIELD / THESIS TAGS
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col lg:border-x border-neutral-300/70 lg:px-6">
              {/* Block 1: Sector Focus */}
              <div className="pb-6 border-b border-neutral-300/70">
                <div className="flex items-center justify-between pb-3">
                  <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                    Sector Focus
                  </h2>
                </div>
                <p className="text-neutral-700 text-sm sm:text-base leading-relaxed font-medium">
                  Precision Oncology, Autonomous Drone Corridors, Vision AI &amp; Video Intelligence, Clinical Bio-Informatics, Cross-Border Trade Infrastructure
                </p>
              </div>

              {/* Block 2: Portfolio in Action */}
              <div className="py-6 border-b border-neutral-300/70">
                <div className="flex items-center justify-between gap-3 pb-3">
                  <h2 className="min-w-0 truncate text-2xl sm:text-[26px] xl:text-3xl font-display font-black text-neutral-950 tracking-tight transition-opacity duration-300">
                    {activeAction.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setActionIndex((prev) => (prev + 1) % PORTFOLIO_ACTION_IMAGES.length)
                    }
                    aria-label="Next portfolio photo"
                    title="Next photo"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-neutral-300 bg-white text-neutral-700 hover:border-[#036089] hover:bg-[#036089] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <a
                  href={activeAction.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read news: ${activeAction.title}`}
                  title={`Read news: ${activeAction.title}`}
                  className="group block relative rounded-[24px] overflow-hidden border border-neutral-300/80 shadow-xs bg-white aspect-[16/10] cursor-pointer"
                >
                  {PORTFOLIO_ACTION_IMAGES.map((img, idx) => (
                    <img
                      key={img.alt}
                      src={img.src}
                      alt={img.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className={`absolute inset-0 w-full h-full object-cover ${img.objectClass} transition-all duration-500 group-hover:scale-[1.02] ${idx === actionIndex
                          ? "opacity-100 z-10"
                          : "opacity-0 z-0 pointer-events-none"
                        }`}
                    />
                  ))}
                  <span className="absolute bottom-3 right-3 z-20 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-white font-mono text-[10px] uppercase tracking-wider font-bold border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    Read News ↗
                  </span>
                </a>
              </div>

              {/* Block 3: Thesis Tags */}
              <div className="pt-6">
                <div className="flex items-center justify-between pb-3">
                  <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                    Thesis
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {/* Consumer Brands — gold */}
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#b78c2d] text-white text-xs font-semibold shadow-xs">
                    Consumer Brands
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#b78c2d] text-[#b78c2d] text-xs font-medium shadow-xs">
                    Category Creation
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#b78c2d] text-[#b78c2d] text-xs font-medium shadow-xs">
                    Unit Economics
                  </span>
                  {/* Consumer Enablers — cyan */}
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0ab1d7] text-white text-xs font-semibold shadow-xs">
                    Consumer Enablers
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#0ab1d7] text-[#0ab1d7] text-xs font-medium shadow-xs">
                    Supply Chain Rails
                  </span>
                  {/* Disruptive Tech — navy */}
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1e6086] text-white text-xs font-semibold shadow-xs">
                    Disruptive Tech
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#1e6086] text-[#1e6086] text-xs font-medium shadow-xs">
                    Proprietary IP
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#1e6086] text-[#1e6086] text-xs font-medium shadow-xs">
                    Hard Engineering
                  </span>
                  {/* Cross-cutting */}
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-neutral-300 text-neutral-600 text-xs font-medium shadow-xs">
                    Seed → Series A
                  </span>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-neutral-300 text-neutral-600 text-xs font-medium shadow-xs">
                    Operator-Led
                  </span>
                </div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                COLUMN 3: KEY ACHIEVEMENTS
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between pb-4">
                <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                  Key Achievements
                </h2>
              </div>

              <div className="space-y-4">
                {/* Card 1: Ericsson Innovation */}
                <a
                  href="https://www.ericsson.com/en/press-releases/2/2026/ericsson-showcases-whats-next-in-5g-ai-and-innovation-at-india-mobile-congress-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[24px] bg-[#1a1a1a] text-white p-5 border border-neutral-800 shadow-md flex flex-col justify-between hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-neutral-950 text-xs font-bold">
                      2026
                    </span>
                    <div className="w-6 h-6 rounded-full bg-neutral-700 group-hover:bg-[#036089] text-white flex items-center justify-center text-xs font-bold transition-colors">
                      <Check className="w-3.5 h-3.5 group-hover:hidden" />
                      <ArrowUpRight className="w-3.5 h-3.5 hidden group-hover:block" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-medium text-neutral-400">Ericsson Global Laureate</div>
                    <div className="text-base font-bold text-white mt-0.5 leading-snug group-hover:text-[#0ab1d7] transition-colors">
                      Innovation Challenge Winner
                    </div>
                    <div className="text-xs text-neutral-400 font-mono mt-1">
                      (Selected Among Top 6 Startups Globally)
                    </div>
                  </div>
                </a>
                <div className="h-[1px] bg-neutral-300/70" />

                {/* Card 2: Cancer Institute CGP */}
                <a
                  href="https://www.digitalhealthnews.com/4basecare-partners-with-cancer-institute-to-expand-precision-oncology-access-across-chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[24px] bg-[#1a1a1a] text-white p-5 border border-neutral-800 shadow-md flex flex-col justify-between hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-neutral-950 text-xs font-bold">
                      2024–2025
                    </span>
                    <div className="w-6 h-6 rounded-full bg-neutral-700 group-hover:bg-[#036089] text-white flex items-center justify-center text-xs font-bold transition-colors">
                      <Check className="w-3.5 h-3.5 group-hover:hidden" />
                      <ArrowUpRight className="w-3.5 h-3.5 hidden group-hover:block" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-medium text-neutral-400">Cancer Institute (WIA), Adyar</div>
                    <div className="text-base font-bold text-white mt-0.5 leading-snug group-hover:text-[#0ab1d7] transition-colors">
                      Comprehensive Genomic Profiling
                    </div>
                    <div className="text-xs text-neutral-400 font-mono mt-1">
                      (Laboratory Ecosystem Integration)
                    </div>
                  </div>
                </a>
                <div className="h-[1px] bg-neutral-300/70" />

                {/* Card 3: Infosys Technology Trust */}
                <a
                  href="https://economictimes.indiatimes.com/tech/funding/infosys-backed-4basecare-raises-rs-128-crore-plans-to-take-its-cancer-testing-platform-global/articleshow/131638999.cms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[24px] bg-[#1a1a1a] text-white p-5 border border-neutral-800 shadow-md flex flex-col justify-between hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-neutral-950 text-xs font-bold">
                      2021–2024
                    </span>
                    <div className="w-6 h-6 rounded-full bg-neutral-700 group-hover:bg-[#036089] text-white flex items-center justify-center text-xs font-bold transition-colors">
                      <Check className="w-3.5 h-3.5 group-hover:hidden" />
                      <ArrowUpRight className="w-3.5 h-3.5 hidden group-hover:block" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-medium text-neutral-400">Infosys Technology Trust</div>
                    <div className="text-base font-bold text-white mt-0.5 leading-snug group-hover:text-[#0ab1d7] transition-colors">
                      ₹128 Crore Institutional Series B
                    </div>
                    <div className="text-xs text-neutral-400 font-mono mt-1">
                      (Global Precision Oncology Scaling)
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PORTFOLIO NEWS AND INSIGHTS - STICKY SCROLLYTELLING
          - Sticky Split-Screen Layout (Left visual fixed, Right content scrolling)
          - Scroll-Triggered Image Switching via IntersectionObserver
          - Scrollytelling storytelling with live telemetry, metrics, and press links
      ═══════════════════════════════════════════════════════════ */}
      <PortfolioNewsScrollytelling />
    </div>
  );
}
