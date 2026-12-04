import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Play,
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
    href: "https://inc42.com/buzz/meet-the-startups-that-won-the-ericsson-innovation-challenge-2026/",
  },
  {
    src: billPng,
    title: "InnAccel × Bill Gates",
    alt: "Bill Gates showcasing InnAccel Fetal Lite technology",
    objectClass: "object-center",
    href: "https://www.linkedin.com/posts/fetallite-ugcPost-7465249879204925441-28-6/",
  },
  {
    src: narayanJpg,
    title: "4baseCare Lab",
    alt: "N. R. Narayana Murthy inaugurating 4baseCare facility",
    objectClass: "object-top",
    href: "https://economictimes.indiatimes.com/tech/funding/infosys-backed-4basecare-raises-rs-128-crore-plans-to-take-its-cancer-testing-platform-global/articleshow/131638999.cms",
  },
] as const;

const PORTFOLIO_YOUTUBE_VIDEOS = [
  {
    id: "iOdYlCsH9Ys",
    url: "https://youtu.be/iOdYlCsH9Ys?si=1c4uSEjvtig60_xG",
    company: "Hexalog",
    channel: "Hexalog",
    title: "The New Role of Logistics for MSMEs | Hexalog x YourStory",
  },
  {
    id: "1chKn8nsIqQ",
    url: "https://youtu.be/1chKn8nsIqQ?si=Egt_UMQ_zQLfagMM",
    company: "4baseCare",
    channel: "Art of Healing Cancer",
    title: "How AI & Genomics Are Shaping Personalized Cancer Treatment | Hitesh Goswami",
  },
  {
    id: "1gfz3R_VcRQ",
    url: "https://youtu.be/1gfz3R_VcRQ?si=EXLJK3migAfRXCGs",
    company: "4baseCare",
    channel: "4baseCare",
    title: "A Real Patient Story: The Power of Precision Oncology",
  },
  {
    id: "USbdBKYfhTY",
    url: "https://youtu.be/USbdBKYfhTY?si=4pfsVEWBr2dHeIYI",
    company: "4baseCare",
    channel: "4baseCare",
    title: "Future of Healthcare is Personal",
  },
  {
    id: "LBNrSYHDUiM",
    url: "https://youtu.be/LBNrSYHDUiM?si=NYSvrgxfziWMsPyn",
    company: "4baseCare",
    channel: "4baseCare",
    title: "Same Cancer, Different DNA, Different Treatment?",
  },
  {
    id: "cykaTBQ_HmA",
    url: "https://youtu.be/cykaTBQ_HmA?si=kJ2n8N-UF5Ml7yQT",
    company: "Protein Chef",
    channel: "Protein Chef India",
    title: "Inside a ₹200 Cr D2C Brand | New Product Development Secrets",
  },
  {
    id: "A5ZY9vv4eSg",
    url: "https://youtu.be/A5ZY9vv4eSg?si=PbjRjeu1ZU2MudGL",
    company: "Skye Air",
    channel: "AIM Network",
    title: "Skye Air Has Done 4 Million Drone Deliveries Without Using Cameras",
  },
  {
    id: "Fj4AigIADuU",
    url: "https://youtu.be/Fj4AigIADuU?si=VzvyOAk1JTGVt7q3",
    company: "InnAccel",
    channel: "CashBook",
    title: "This Medical Device Company Is Fighting 2 Lakh Newborn Deaths A Year | InnAccel",
  },
  {
    id: "6WdEhXOHVDo",
    url: "https://youtu.be/6WdEhXOHVDo?si=Bk_gcG6EcREoBHIq",
    company: "Dil Foods",
    channel: "SET India",
    title: "Shark Tank India 3 | New Shark Ritesh को पसंद आई 'Dil Foods' की Founder की Strategy",
  },
  {
    id: "pLU25fAtclc",
    url: "https://youtu.be/pLU25fAtclc?si=UA023Q-2qSZEEbqq",
    company: "Dil Foods",
    channel: "Sony LIV",
    title: "Sharks ने लिए 'Dil Foods' की Tamaatar Chaat के चटकारे | Shark Tank India 3 | 100 Crore Valuation",
  },
  {
    id: "gjUxX6Q8bmI",
    url: "https://youtu.be/gjUxX6Q8bmI?si=0ZAPTcFbHOTeqrB_",
    company: "Rubick.ai",
    channel: "JioGenNext",
    title: "JioGenNext Summit 2026 | Kiran Ramakrishna, founder & CEO of Rubick.ai",
  },
  {
    id: "wFh9sFF4vXc",
    url: "https://youtu.be/wFh9sFF4vXc?si=-GX2dfPr50g64epl",
    company: "Rubick.ai",
    channel: "JioGenNext",
    title: "Founder Talks | MAP Cohort 2025 | Kiran Ramakrishna of Rubick.ai",
  },
  {
    id: "8WlqeDUjOV8",
    url: "https://youtu.be/8WlqeDUjOV8?si=5lnyJ3yE8hi-SJbw",
    company: "Boingg!",
    channel: "Sony LIV",
    title: "Aman ने क्यों दिया इस Founder को 'D' Grade? | Shark Tank India S5 | Full Pitch",
  },
  {
    id: "SIh8r9ZN71Y",
    url: "https://youtu.be/SIh8r9ZN71Y?si=CjdzYK1OLJORFbe1",
    company: "InnAccel",
    channel: "Gates Foundation India",
    title: "AI-Powered Healthcare for Mothers and Newborns",
  },
  {
    id: "6hFoJ6JwpSs",
    url: "https://youtu.be/6hFoJ6JwpSs?si=AQPcMsppEqP6BbZj",
    company: "Staqu",
    channel: "JARVIS By Staqu Technologies",
    title: "The New Face of CCTV Surveillance | JARVIS featured on India Today",
  },
  {
    id: "t5MgD1FThzc",
    url: "https://youtu.be/t5MgD1FThzc?si=MUKqSROxJ5Qkn7qP",
    company: "Staqu",
    channel: "JARVIS By Staqu Technologies",
    title: "CNN Covers JARVIS AI at Chinnaswamy Stadium | How AI Is Changing Stadium Security",
  },
] as const;

type AwardBullet = {
  text: string;
  url: string;
};

type AwardItem = {
  company: string;
  slug: string;
  items: readonly AwardBullet[];
};

const PORTFOLIO_AWARDS: readonly AwardItem[] = [
  {
    company: "Skye Air",
    slug: "skye-air",
    items: [
      {
        text: "Startup World Cup India 2026",
        url: "https://electronicsera.in/skye-air-mobility-wins-startup-world-cup-india-at-imc-2026/",
      },
      {
        text: "Drone Tech Startup of the Year 2026.",
        url: "https://digitalterminal.in/startup/skye-air-mobility-bags-drone-tech-start-up-of-the-year-award",
      },
      {
        text: "SAFE STEPS D-Tech Award.",
        url: "https://www.prudentialplc.com/en/sustainability-social-impact/prudence-foundation/news-and-publications/safe-steps-d-tech-awards-2025-winners-announced/",
      },
    ],
  },
  {
    company: "InnAccel",
    slug: "innaccel",
    items: [
      {
        text: "Innovator of the Year (Nov 2025): Awarded at the Bengaluru Tech Summit / Smart Bio Awards for MedTech innovations.",
        url: "https://www.linkedin.com/posts/bengaluru-tech-summit_bts2025-btsfuturise-karnatakainnovation-activity-7396805107264294912-qSqU/",
      },
      {
        text: "Prix Galien India Award (Mar 2025): Won Best Startup / Digital Health Solution for its product portfolio.",
        url: "https://www.linkedin.com/posts/the-galien-foundation_innaccel-saans-vapcare-activity-7317766129647603714-Vw6V/",
      },
      {
        text: "Andhra Pradesh MedTech Innovation Challenge (Mar 2025): Named runners-up at the Ratan Tata Innovation Hub challenge.",
        url: "https://innaccel.com/news-and-awards/",
      },
      {
        text: "MIT Solve & UNITAID (Aug 2024): Honored in the Global Health Equity category and recognized by the WHO-hosted agency for the SAANS device.",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7251520475170758656/",
      },
    ],
  },
  {
    company: "4baseCare",
    slug: "4basecare",
    items: [
      {
        text: "Entrepreneur of the Year (2024–25) – BioSpectrum India Excellence Awards 2025.",
        url: "https://www.biospectrumindia.com/news/96/27028/biospectrum-india-excellence-awards-2025-celebrates-bio-innovation-leadership.html",
      },
      {
        text: "Exceptional Contribution in Precision Oncology – AIM 2023.",
        url: "https://analyticsindiamag.com/ai-startups/this-infosys-backed-bengaluru-startup-is-beating-cancer-with-genomics-ai",
      },
    ],
  },
  {
    company: "ConveGenius",
    slug: "convegenius",
    items: [
      {
        text: "Global EdTech Prize Finalist (2026).",
        url: "https://www.business-standard.com/content/press-releases-ani/swiftpal-from-convegenius-ai-in-india-named-in-top-25-shortlists-for-second-annual-global-edtech-prize-126072901074_1.html",
      },
      {
        text: "AI for Education Awards Global Finalist (2026)",
        url: "https://t4.education/blog/unveiling-the-top-25-shortlisted-for-the-second-global-edtech-prize/",
      },
      {
        text: "CIPS Innovation Award (2025)",
        url: "https://cips.org.in/public/innovations/pdf/pdfFile_1769765913_0.pdf",
      },
    ],
  },
  {
    company: "Dil Foods",
    slug: "dil-foods",
    items: [
      {
        text: "Cloud Kitchen of the Year (2023): Awarded at the 12th Indian Restaurant Congress & Awards",
        url: "https://www.restaurantindia.in/article/why-this-bangalore-based-virtual-restaurant-operator-wants-to-become-oyo-of-restaurant-biz.14395",
      },
    ],
  },
  {
    company: "Bajo Foods",
    slug: "protein-chef",
    items: [
      {
        text: "India Icon Award (2023) – Bajo Foods won in the category of Healthy Cloud Kitchen Chain of the Year",
        url: "https://lofoods.fit/blogs/in-the-news",
      },
    ],
  },
  {
    company: "Hexalog",
    slug: "hexalog",
    items: [
      {
        text: "CII SCALE Awards 2025: Received the Overall Excellence Award and the Digital Excellence Award",
        url: "https://www.linkedin.com/company/hexalog/",
      },
      {
        text: "India Cargo Awards 2026: Recognized with the DDP Game Changer Gold Award.",
        url: "https://www.indiacargoaward.com/",
      },
    ],
  },
  {
    company: "Flawsome",
    slug: "flawsome",
    items: [
      {
        text: "Forbes India Top 100 Startups 2025",
        url: "https://www.forbesindia.com/article/upfront/brand-connect/leap-to-unicorn-season-3-meet-the-six-startups-leading-indias-next-wave-of-innovation/2991007/1",
      },
    ],
  },
  {
    company: "Staqu",
    slug: "staqu",
    items: [
      {
        text: "MIT Sloan Management Review India (2026)",
        url: "https://mitsloanindia.com/tag/aistartups20/",
      },
      {
        text: "RTIH Innovation Awards (2025)",
        url: "https://retailtechinnovationhub.com/awards/rtih-innovation-awards-2025",
      },
    ],
  },
];

type AchievementItem = {
  company: string;
  tag: string;
  title: string;
  detail?: string;
  href?: string;
  slug: string;
};

const KEY_ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    company: "InnAccel",
    tag: "Gates Foundation · YouTube",
    title: "Fetal Lite | Bill & Melinda Gates Foundation #Goalkeepers2030",
    detail:
      "Recognised by the Gates Foundation as a breakthrough technology to reduce maternal and intrapartum mortality.",
    href: "https://www.youtube.com/watch?v=aAPywaCCcCg",
    slug: "innaccel",
  },
  {
    company: "4baseCare",
    tag: "BIRAC – RDI Fund",
    title: "Secured ₹100 Crore Under BIRAC–RDI Fund",
    detail:
      "The 4baseCare team secured ₹100 crore under the Biotechnology Industry Research Assistance Council (BIRAC)–RDI Fund.",
    href: "https://www.linkedin.com/company/4basecare/",
    slug: "4basecare",
  },
  {
    company: "Skye Air",
    tag: "IMC 2026",
    title: "IMC 2026 5G Innovation Hackathon",
    detail: "Showcased next-generation 5G-enabled autonomous drone logistics at India Mobile Congress 2026.",
    href: "https://www.ericsson.com/en/press-releases/2/2026/ericsson-showcases-whats-next-in-5g-ai-and-innovation-at-india-mobile-congress-2026",
    slug: "skye-air",
  },
  {
    company: "Skye Air",
    tag: "2026",
    title: "Ericsson Innovation Challenge 2026",
    detail: "Ericsson Global Laureate — selected among the Top 6 startups globally.",
    href: "https://www.ericsson.com/en/press-releases/2/2026/ericsson-showcases-whats-next-in-5g-ai-and-innovation-at-india-mobile-congress-2026",
    slug: "skye-air",
  },
  {
    company: "Dil Foods",
    tag: "2024",
    title: "Shark Tank India Season 3 Spotlight (2024)",
    detail: "Featured on national television in Season 3 spotlighting virtual restaurant scaling across India.",
    href: "https://youtu.be/6WdEhXOHVDo?si=Bk_gcG6EcREoBHIq",
    slug: "dil-foods",
  },
  {
    company: "4baseCare",
    tag: "2025 Cohort",
    title: "MSK iHub Challenge 2025 Cohort",
    detail: "Selected for the Memorial Sloan Kettering Cancer Center iHub Challenge 2025 Cohort.",
    href: "https://www.linkedin.com/company/4basecare/",
    slug: "4basecare",
  },
  {
    company: "Flawsome",
    tag: "Spotlight",
    title: "Adani Vande Bharatam",
    detail: "Featured under the Adani Vande Bharatam initiative celebrating homegrown Indian brands.",
    slug: "flawsome",
  },
  {
    company: "Staqu",
    tag: "AIM 2026",
    title: "Top 15 AI Startups Powering India's Self-Reliance Mission",
    detail: "Listed by Analytics India Magazine (AIM) 2026 among the Top 15 AI Startups Powering India's Self-Reliance Mission.",
    slug: "staqu",
  },
];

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
      <section id="portfolio-milestones" className="scroll-mt-24 relative overflow-hidden bg-white pt-4 pb-4 sm:pt-6 sm:pb-6">
        <div className="container-tight">

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[0.98] text-neutral-950 mb-8 sm:mb-10">
            Portfolio Milestones
          </h1>

          {/* 3-Column Dossier Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 items-start">
            {/* ──────────────────────────────────────────────────────────
                COLUMN 1: PORTFOLIO AWARDS & RECOGNITION (VERTICAL LOOP)
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between pb-4">
                <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                  Awards &amp; Recognition
                </h2>
              </div>

              <div className="relative h-[520px] sm:h-[580px] lg:h-[670px] overflow-hidden select-none">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white via-white/80 to-transparent z-10" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />

                <div className="flex flex-col gap-4 pb-4 animate-marquee-vertical [animation-duration:48s]">
                  {[...PORTFOLIO_AWARDS, ...PORTFOLIO_AWARDS].map((award, idx) => (
                    <div
                      key={`${award.company}-${idx}`}
                      className="rounded-[24px] bg-white border border-neutral-300/80 p-5 shadow-xs hover:shadow-md hover:border-[#036089]/40 transition-all"
                    >
                      <Link
                        to="/portfolio/$slug"
                        params={{ slug: award.slug }}
                        className="group flex items-center justify-between gap-2"
                      >
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#036089] text-white text-[11px] font-bold tracking-wide">
                          {award.company}
                        </span>
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100 text-neutral-500 group-hover:bg-[#036089] group-hover:text-white transition-colors">
                          <Award className="w-3.5 h-3.5 group-hover:hidden" />
                          <ArrowUpRight className="w-3.5 h-3.5 hidden group-hover:block" />
                        </span>
                      </Link>

                      <ul className="mt-3.5 space-y-2">
                        {award.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link flex items-start justify-between gap-2 text-[13px] font-semibold text-neutral-900 hover:text-[#036089] leading-snug transition-colors"
                            >
                              <span className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C78D1E] mt-1.5 shrink-0" />
                                <span className="group-hover/link:underline underline-offset-2">
                                  {item.text}
                                </span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-neutral-400 group-hover/link:text-[#036089] transition-colors" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                COLUMN 2: MJV / PORTFOLIO SPOTLIGHT / IN THE NEWS
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col lg:border-x border-neutral-300/70 lg:px-6">
              {/* Block 1: MJV */}
              <div className="pb-6 border-b border-neutral-300/70">
                <div className="flex items-center justify-between pb-3">
                  <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                    MJV
                  </h2>
                </div>
                <p className="text-neutral-700 text-sm sm:text-base leading-relaxed font-medium">
                  SEBI-registered venture capital firm backing high-integrity, tenacious founders from Seed to Series A across Disruptive Tech, Consumer Brands, and Consumer Enablers.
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

              {/* Block 3: In the News */}
              <div className="pt-6">
                <div className="flex items-center justify-between pb-3">
                  <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                    In the News
                  </h2>
                </div>
                <p className="text-neutral-700 text-sm sm:text-base leading-relaxed font-medium">
                  Coverage, global recognitions, and commercial milestones from Mount Judi Ventures portfolio founders building category-defining businesses in India and beyond.
                </p>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                COLUMN 3: KEY ACHIEVEMENTS (VERTICAL LOOP)
            ────────────────────────────────────────────────────────── */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between pb-4">
                <h2 className="text-3xl font-display font-black text-neutral-950 tracking-tight">
                  Key Achievements
                </h2>
              </div>

              <div className="relative h-[520px] sm:h-[580px] lg:h-[670px] overflow-hidden select-none">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white via-white/80 to-transparent z-10" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />

                <div className="flex flex-col gap-4 pb-4 animate-marquee-vertical-reverse [animation-duration:44s]">
                  {[...KEY_ACHIEVEMENTS, ...KEY_ACHIEVEMENTS].map((item, idx) => {
                    const cardInner = (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-neutral-950 text-xs font-bold">
                            {item.company}
                          </span>
                          <div className="w-6 h-6 rounded-full bg-neutral-700 group-hover:bg-[#036089] text-white flex items-center justify-center text-xs font-bold transition-colors shrink-0">
                            <Check className="w-3.5 h-3.5 group-hover:hidden" />
                            <ArrowUpRight className="w-3.5 h-3.5 hidden group-hover:block" />
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="text-xs font-medium text-neutral-400">{item.tag}</div>
                          <div className="text-base font-bold text-white mt-0.5 leading-snug group-hover:text-[#0ab1d7] transition-colors">
                            {item.title}
                          </div>
                          {item.detail && (
                            <div className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                              {item.detail}
                            </div>
                          )}
                        </div>
                      </>
                    );

                    const cardClass =
                      "group block rounded-[24px] bg-[#1a1a1a] text-white p-5 border border-neutral-800 shadow-md flex flex-col justify-between hover:border-neutral-600 transition-colors cursor-pointer";

                    return item.href ? (
                      <a
                        key={`${item.company}-${idx}`}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClass}
                      >
                        {cardInner}
                      </a>
                    ) : (
                      <Link
                        key={`${item.company}-${idx}`}
                        to="/portfolio/$slug"
                        params={{ slug: item.slug }}
                        className={cardClass}
                      >
                        {cardInner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          YOUTUBE PRESENCE LOOP - PORTFOLIO COMPANIES
      ═══════════════════════════════════════════════════════════ */}
      <section
        id="youtube-presence"
        className="scroll-mt-24 relative bg-white border-t border-black/10 py-10 sm:py-14 overflow-hidden"
      >
        <div className="container-tight mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/[0.08]">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-neutral-950 tracking-tight leading-none">
                Founder Presence
              </h2>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden select-none">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max animate-marquee [animation-duration:70s] gap-5 pr-5 py-2">
            {[...PORTFOLIO_YOUTUBE_VIDEOS, ...PORTFOLIO_YOUTUBE_VIDEOS].map((video, idx) => (
              <a
                key={`${video.id}-${idx}`}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${video.company}: ${video.title} on YouTube`}
                className="group w-[300px] sm:w-[340px] shrink-0 rounded-2xl border border-neutral-200/90 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-[#036089]/40 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-neutral-950 font-sans text-[11px] font-bold shadow-xs">
                    {video.company}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">

                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <h3 className="font-sans text-sm font-bold text-neutral-900 leading-snug line-clamp-2 group-hover:text-[#036089] transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-100 text-[11px] font-mono text-neutral-500">
                    <span className="truncate">{video.channel}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#036089] shrink-0">
                      Watch
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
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
