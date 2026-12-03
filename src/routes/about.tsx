import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { ShieldCheck, TrendingUp } from "lucide-react";
import aliPhoto from "@/assets/ali-panel.jpeg";
import ebaadPhoto from "@/assets/ebaad.jpg";
import sherifPhoto from "@/assets/sherif.jpeg";
import generalPhoto from "@/assets/general.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Mount Judi Ventures | Capital, Conviction, Character" },
      {
        name: "description",
        content:
          "Mount Judi Ventures was founded by successful entrepreneurs with a vision of creating long-term wealth through fair, ethical, and mutually beneficial venture capital investments.",
      },
      { property: "og:title", content: "About Mount Judi Ventures" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

/* ─── Mount Judi Value System Data ─── */
const valueSystemSteps = [
  {
    title: "Innovation First",
    detail: "Backing next-generation enterprises that engineer practical, high-impact, disruptive innovation.",
    offset: "translate-y-3 sm:translate-y-4",
  },
  {
    title: "Global Scalability",
    detail: "Deploying capital into robust Indian products / solutions that can expand to international markets.",
    offset: "-translate-y-2 sm:-translate-y-3",
  },
  {
    title: "Exceptional Founders",
    detail: "Partnering with deeply committed ideators leading high-conviction teams.",
    offset: "translate-y-2 sm:translate-y-3",
  },
  {
    title: "Strong Unit Economics",
    detail: "Prioritising medium-term financial viability and absolute stakeholder alignment.",
    offset: "-translate-y-3 sm:-translate-y-4",
  },
  {
    title: "Ethical Value Creation",
    detail: "Targeting sectors that drive positive social impact while delivering robust economic returns.",
    offset: "translate-y-3 sm:translate-y-4",
  },
  {
    title: "Fair and Equitable",
    detail: "Fostering mutually beneficial, transparent structures that protect both capital and founders.",
    offset: "-translate-y-2 sm:-translate-y-3",
  },
  {
    title: "Responsible Investing",
    detail: "Avoiding industries that exploit or cause systemic social harm.",
    offset: "translate-y-2 sm:translate-y-3",
  },
  {
    title: "Financial Prudence",
    detail: "Avoiding interest-bearing debt vulnerabilities to reduce vulnerability to economic cycles and safeguard investor capital.",
    offset: "-translate-y-3 sm:-translate-y-4",
  },
];

const sharedValues = [
  {
    title: "Ethics & Transparency",
    detail: "Integrity across all relationships, built on trust",
    cardClass: "bg-gradient-to-br from-[#b78c2d]/15 via-white to-[#b78c2d]/5",
    titleColor: "text-[#b78c2d]",
    arrowColor: "text-[#b78c2d]",
  },
  {
    title: "Teamwork & Ownership",
    detail: "Empowering stakeholders for collective success",
    cardClass: "bg-gradient-to-br from-[#0ab1d7]/15 via-white to-[#0ab1d7]/5",
    titleColor: "text-[#0ab1d7]",
    arrowColor: "text-[#0ab1d7]",
  },
  {
    title: "Participative with Value addition",
    detail: "Commitment to providing far more than just capital",
    cardClass: "bg-gradient-to-br from-[#1e6086]/15 via-white to-[#1e6086]/5",
    titleColor: "text-[#1e6086]",
    arrowColor: "text-[#1e6086]",
  },
  {
    title: "Patience with Perseverance",
    detail: "Intent to partner through every challenge",
    cardClass: "bg-gradient-to-br from-[#b78c2d]/15 via-white to-[#b78c2d]/5",
    titleColor: "text-[#b78c2d]",
    arrowColor: "text-[#b78c2d]",
  },
  {
    title: "Innovation with Impact",
    detail: "Solve problems uniquely to drive positive outcomes",
    cardClass: "bg-gradient-to-br from-[#0ab1d7]/15 via-white to-[#0ab1d7]/5",
    titleColor: "text-[#0ab1d7]",
    arrowColor: "text-[#0ab1d7]",
  },
] as const;

const timelineMilestones = [
  {
    y: "2018",
    tag: "FOUNDED",
    height: 24,
    t: "Mount Judi Ventures founded with a thesis on ethical, founder-led investing.",
  },
  {
    y: "2019",
    tag: "MJIGF",
    height: 38,
    t: "SEBI registration secured for Mount Judi India Growth Fund (MJIGF)",
  },
  {
    y: "2020",
    tag: "UN PRI",
    height: 52,
    t: "Became one of India's earliest VC signatories to the UN Principles for Responsible Investment. First investment done into InnAccel Technologies",
  },
  {
    y: "2023",
    tag: "MJIMF",
    height: 68,
    t: "Second fund Mount Judi India Micro Fund (MJIMF), a Category I Angel fund is launched",
  },
  {
    y: "2024",
    tag: "13 Companies",
    height: 84,
    t: "MJIGF completes deployment with 13 portfolio companies.",
  },
  {
    y: "2026",
    tag: "MJIGF II",
    height: 100,
    t: "Third fund Mount Judi India Growth Fund II (MJIGF II) approved",
  },
] as const;

function About() {
  const [activeYear, setActiveYear] = useState<string>("2026");
  return (
    <div className="bg-[var(--paper)] text-[var(--ink)] min-h-screen">
      {/* ── 1. SECTION 01: INSTITUTIONAL THESIS & CODE OF ETHICS (WHY MJV EXISTS HERO) ── */}
      <section
        id="about-hero"
        className="bg-white overflow-x-clip min-h-[calc(100svh-68px)] flex items-center py-8 sm:py-10 lg:py-12 scroll-mt-28"
      >
        <div className="container-tight">
          {/* Top Showcase: Why MJV Exists Narrative + Photo */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
            {/* Left Column: Heading & Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-col gap-3 mb-6 sm:mb-7">
                  {/* Handwritten script annotation with curvy arrow */}
                  <div className="inline-flex items-center gap-2 text-[#036089] -rotate-1 select-none self-start">
                    <svg
                      width="34"
                      height="22"
                      viewBox="0 0 38 24"
                      fill="none"
                      className="text-[#036089] shrink-0"
                    >
                      <path
                        d="M2 14 C 8 4, 18 20, 28 6 C 30 4, 34 5, 36 6 M30 3 L36 6 L34 12"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-serif italic text-base sm:text-lg text-[#036089] tracking-tight whitespace-nowrap">
                      Capital. Conviction. Character.
                    </span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-black tracking-tight text-neutral-950 leading-[0.98]">
                    Why MJV exists.
                  </h1>
                </div>

                {/* Bold Lead Paragraph */}
                <p className="font-sans text-lg sm:text-xl lg:text-[21px] font-medium text-neutral-900 leading-[1.42] tracking-tight mb-6">
                  India is in the middle of a once-in-a-century growth opportunity. New rails across
                  payments, brands, logistics, healthcare, energy and more are being laid at a
                  frenetic pace. The founders building on top of them are bolder, more global, and
                  more accountable than any generation before.
                </p>

                {/* Body Paragraphs */}
                <div className="space-y-5 font-sans text-[15px] sm:text-base lg:text-[16.5px] text-neutral-600 leading-[1.68]">
                  <p>
                    To match the scale of this opportunity, we are reimagining the venture capital
                    model itself. We believe India&apos;s next wave of industry-defining businesses
                    requires long-term horizons, founder-friendly alignment, and capital that cares
                    deeply about how enduring value is created.
                  </p>
                  <p>
                    We started Mount Judi Ventures to build wealth through symbiotic growth backing
                    Seed to Series A founders with an active, mentor-driven approach, investing into
                    founders and teams who are dreaming a better tomorrow for society, through
                    innovation, through honest effort. As one of India&apos;s earliest signatories
                    to the UN Principles for Responsible Investment, we believe investors and
                    entrepreneurs should share both the ups and the downs on fair and equitable
                    terms.
                  </p>
                  <p className="font-semibold text-base sm:text-lg text-neutral-950 pt-1 border-l-2 border-[#036089] pl-4">
                    Capital with conviction and character — because the companies India needs
                    deserve nothing less.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Photo */}
            <div className="lg:col-span-6 relative mt-6 lg:mt-0">
              <div className="relative sm:pl-4 lg:pl-8">
                {/* Image Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-[4/3] w-full bg-neutral-100">
                  <img
                    src={generalPhoto}
                    alt="Mount Judi Ventures Partners and Team"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white font-mono text-[10px] uppercase tracking-wider border border-white/20 font-bold">
                    Mount Judi Partners
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 02: CAPITAL, CONVICTION, CHARACTER / VISION, MISSION & TIMELINE ── */}
      <section
        id="capital-conviction-character"
        className="bg-white pt-10 pb-12 sm:pt-12 sm:pb-14 md:pt-14 md:pb-16 border-t border-black/[0.08] scroll-mt-28"
      >
        <div className="container-tight">
          {/* Top Header Row: Headline (Left) | Intro Narrative (Right) */}
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 xl:gap-12 items-end mb-8 sm:mb-10">
            <div className="lg:col-span-5">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-950 leading-[0.98]">
                Vision, Mission,{" "}
                <span className="text-[#036089]">Values.</span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl">
                Mount Judi Ventures was founded by successful entrepreneurs with a vision of
                creating long-term wealth through fair, ethical, and mutually beneficial venture
                capital investments. We invest from Seed to Series A, partnering with ambitious
                founders building businesses that solve meaningful problems at scale. Our
                conviction lies in backing visionary entrepreneurs creating the next generation of
                category-defining companies in New India.
              </p>
            </div>
          </div>

          {/* Aligned Same-Level Row: Vision & Mission Cards (Left) | Milestone Diagram (Right) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-stretch">
            {/* Left Column: Vision & Mission Cards */}
            <div className="lg:col-span-5 flex">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full">
                {/* Vision Box (Teal) */}
                <div className="rounded-[28px] bg-[#036089] p-5 sm:p-6 text-white flex flex-col justify-start h-full min-h-[250px] shadow-sm transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center justify-between mb-6 sm:mb-7">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/75 font-bold">
                      Founder-first
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight uppercase">
                      Vision
                    </div>
                    <p className="text-[13px] sm:text-[13.5px] xl:text-sm text-white mt-2.5 font-sans leading-relaxed">
                      To nurture and empower founders to build successful enterprises having strong
                      ethical foundation - solving large-scale problems through innovation and
                      perseverance to create lasting value for investors and benefit to society
                    </p>
                  </div>
                </div>

                {/* Mission Box (Gold) */}
                <div className="rounded-[28px] bg-[#b78c2d] p-5 sm:p-6 text-white flex flex-col justify-start h-full min-h-[250px] shadow-sm transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center justify-between mb-6 sm:mb-7">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/80 font-bold">
                      Long-term
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight uppercase">
                      Mission
                    </div>
                    <p className="text-[13px] sm:text-[13.5px] xl:text-sm text-white mt-2.5 font-sans leading-relaxed">
                      Provide capital, strategic insights, operational expertise, pragmatic guidance,
                      hands on support, and a valuable ecosystem - becoming the trusted and foremost
                      partner for exceptional founders building profitable companies
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Alternating Chevron Process Milestone Timeline */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              {/* Telemetry Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="px-3.5 py-1 rounded-full bg-[#036089] text-white font-mono text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold shadow-xs">
                  KEY MILESTONES
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-700 font-semibold">
                  A short timeline 2018 — 2026
                </span>
              </div>

              {/* Desktop Horizontal Interlocking Chevron Infographic */}
              <div className="hidden sm:block">
                {/* Top Callouts + Stems Locked to Odd Chevron Centers (2019 -> MJIGF, 2023 -> MJIMF, 2026 -> MJIGF II) */}
                <div className="grid grid-cols-12 w-full mb-1.5 items-end">
                  {timelineMilestones
                    .filter((_, idx) => idx % 2 === 1)
                    .map((m, oddIdx) => {
                      const isSelected = activeYear === m.y;
                      const spanClass =
                        oddIdx === 0
                          ? "col-start-2 col-end-6 px-2"
                          : oddIdx === 1
                            ? "col-start-6 col-end-10 px-2"
                            : "col-start-11 col-end-13";
                      return (
                        <button
                          key={m.y}
                          type="button"
                          onMouseEnter={() => setActiveYear(m.y)}
                          onFocus={() => setActiveYear(m.y)}
                          onClick={() => setActiveYear(m.y)}
                          className={`group flex flex-col items-center text-center justify-end cursor-pointer focus:outline-none ${spanClass}`}
                        >
                          <div className={oddIdx === 2 ? "w-[150px] xl:w-[170px]" : "w-full"}>
                            <div
                              className={`font-display text-2xl xl:text-[28px] font-black tracking-tight leading-none transition-colors ${isSelected ? "text-[#036089]" : "text-[#036089]/90 group-hover:text-[#036089]"
                                }`}
                            >
                              {m.y}
                            </div>
                            <p
                              className={`font-sans text-xs xl:text-[13px] leading-snug mt-1.5 transition-colors ${isSelected ? "text-neutral-950 font-semibold" : "text-neutral-900 group-hover:text-neutral-950"
                                }`}
                            >
                              {m.t}
                            </p>
                          </div>
                          <div className="mt-2 flex flex-col items-center pointer-events-none" aria-hidden="true">
                            <span className="w-px h-3.5 bg-[#036089]/55" />
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${isSelected ? "bg-[#036089] scale-125" : "bg-[#036089]/70"
                                }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                </div>

                {/* Interlocking 6-Column Chevron Ribbon */}
                <div className="grid grid-cols-6 w-full" role="list" aria-label="Mount Judi Ventures Milestones">
                  {timelineMilestones.map((m, idx) => {
                    const isEven = idx % 2 === 0;
                    const isSelected = activeYear === m.y;
                    const clipPath =
                      idx === 0
                        ? "polygon(0% 0%, calc(100% - 13px) 0%, 100% 50%, calc(100% - 13px) 100%, 0% 100%)"
                        : "polygon(0% 0%, calc(100% - 13px) 0%, 100% 50%, calc(100% - 13px) 100%, 0% 100%, 13px 50%)";
                    const widthClass =
                      idx === 0
                        ? "w-[calc(100%+3px)] pl-1 pr-3"
                        : idx === timelineMilestones.length - 1
                          ? "w-[calc(100%+3px)] -ml-[3px] pl-3.5 pr-2"
                          : "w-[calc(100%+6px)] -ml-[3px] pl-3.5 pr-3";

                    return (
                      <div key={m.y} className="relative h-14 xl:h-16">
                        <button
                          type="button"
                          onMouseEnter={() => setActiveYear(m.y)}
                          onFocus={() => setActiveYear(m.y)}
                          onClick={() => setActiveYear(m.y)}
                          style={{ clipPath }}
                          className={`h-full flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none ${widthClass} ${isEven
                            ? isSelected
                              ? "bg-[#a37b23]"
                              : "bg-[#b78c2d] hover:bg-[#a37b23]"
                            : isSelected
                              ? "bg-[#024c6d]"
                              : "bg-[#036089] hover:bg-[#024c6d]"
                            }`}
                          aria-pressed={isSelected}
                          title={`${m.y} — ${m.tag}`}
                        >
                          <span className="font-mono text-[10px] xl:text-[11px] font-bold uppercase tracking-wider text-white text-center leading-tight">
                            {m.tag}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Stems + Callouts Locked to Even Chevron Centers (2018 -> FOUNDED, 2020 -> UN PRI, 2024 -> 13 Companies) */}
                <div className="grid grid-cols-12 w-full mt-1.5 items-start">
                  {timelineMilestones
                    .filter((_, idx) => idx % 2 === 0)
                    .map((m, evenIdx) => {
                      const isSelected = activeYear === m.y;
                      const spanClass =
                        evenIdx === 0
                          ? "col-start-1 col-end-3"
                          : evenIdx === 1
                            ? "col-start-4 col-end-8 px-2"
                            : "col-start-8 col-end-12 px-2";
                      return (
                        <button
                          key={m.y}
                          type="button"
                          onMouseEnter={() => setActiveYear(m.y)}
                          onFocus={() => setActiveYear(m.y)}
                          onClick={() => setActiveYear(m.y)}
                          className={`group flex flex-col items-center text-center justify-start cursor-pointer focus:outline-none ${spanClass}`}
                        >
                          <div className="mb-2 flex flex-col items-center pointer-events-none" aria-hidden="true">
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${isSelected ? "bg-[#b78c2d] scale-125" : "bg-[#b78c2d]/70"
                                }`}
                            />
                            <span className="w-px h-3.5 bg-[#b78c2d]/55" />
                          </div>
                          <div className={evenIdx === 0 ? "w-[150px] xl:w-[170px]" : "w-full"}>
                            <div
                              className={`font-display text-2xl xl:text-[28px] font-black tracking-tight leading-none transition-colors ${isSelected ? "text-[#b78c2d]" : "text-[#b78c2d]/90 group-hover:text-[#b78c2d]"
                                }`}
                            >
                              {m.y}
                            </div>
                            <p
                              className={`font-sans text-xs xl:text-[13px] leading-snug mt-1.5 transition-colors ${isSelected ? "text-neutral-950 font-semibold" : "text-neutral-900 group-hover:text-neutral-950"
                                }`}
                            >
                              {m.t}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Mobile Stacked Chevron Steps */}
              <div className="sm:hidden space-y-3">
                {timelineMilestones.map((m, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <div
                      key={m.y}
                      className="rounded-2xl border border-black/10 bg-neutral-50/70 p-4 flex items-start gap-3.5"
                    >
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-md font-mono text-[10px] font-bold uppercase tracking-wider text-white ${isEven ? "bg-[#b78c2d]" : "bg-[#036089]"
                          }`}
                      >
                        {m.tag}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`font-display text-xl font-black tracking-tight leading-none ${isEven ? "text-[#b78c2d]" : "text-[#036089]"
                            }`}
                        >
                          {m.y}
                        </div>
                        <p className="font-sans text-xs text-neutral-700 leading-relaxed mt-1">
                          {m.t}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Line: 5 Circular Value Cards with Spiral Dotted Arrow Line */}
          <div className="mt-10 sm:mt-14">
            <div className="flex flex-wrap justify-center lg:flex-nowrap lg:items-center lg:justify-between gap-4 lg:gap-1">
              {sharedValues.map((item, idx) => (
                <Fragment key={item.title}>
                  <div
                    className={`w-[220px] h-[220px] lg:w-[174px] lg:h-[174px] xl:w-[210px] xl:h-[210px] shrink-0 rounded-full ${item.cardClass} border-2 border-neutral-950 shadow-xs p-5 lg:p-3.5 xl:p-4 flex flex-col items-center justify-center text-center`}
                  >
                    <h3 className={`font-display text-[15px] lg:text-[13px] xl:text-[15px] font-extrabold leading-snug px-1 ${item.titleColor}`}>
                      {item.title}
                    </h3>
                    <p className="font-sans text-[12.5px] lg:text-[11px] xl:text-[12.5px] text-neutral-800 leading-snug mt-1.5 px-1">
                      {item.detail}
                    </p>
                  </div>

                  {idx < sharedValues.length - 1 && (
                    <SpiralDottedArrow colorClass={item.arrowColor} />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 02: INVESTMENT THESIS & UNDERWRITING PILLARS ── */}
      <section
        id="investment-thesis"
        className="relative overflow-x-clip bg-white text-neutral-950 pt-10 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20 border-t border-black/[0.08] scroll-mt-28"
      >
        <div className="container-tight">
          {/* Lead Statement */}
          <div className="max-w-4xl mb-7 sm:mb-9">
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-950 tracking-tight mb-4">
              Core
              <span className="bg-[#036089] text-white px-4 py-0.5 rounded-full inline-block font-sans font-bold">
                Pillars </span>
            </h1>
          </div>

          {/* 5-Column Stats & Criteria Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 mb-3 sm:mb-4">
            {/* Pillar 1: High Potential */}
            <div className="flex flex-col">
              <div className="font-display font-black text-3xl sm:text-4xl lg:text-[36px] xl:text-[44px] text-[#036089] tracking-tight leading-none">
                3 Themes
              </div>
              <div className="my-1.5 sm:my-2">
                <CurlyBrace className="w-3.5 h-5 sm:h-6 text-[#036089]" />
              </div>
              <div className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <span className="font-bold block text-neutral-950 leading-snug mb-1">High Potential</span>
                Disruptive Tech, Consumer Brands, Consumer Enablers.
              </div>
            </div>

            {/* Pillar 2: Early Growth */}
            <div className="flex flex-col">
              <div className="font-display font-black text-3xl sm:text-4xl lg:text-[36px] xl:text-[44px] text-[#036089] tracking-tight leading-none">
                Seed → A
              </div>
              <div className="my-1.5 sm:my-2">
                <CurlyBrace className="w-3.5 h-5 sm:h-6 text-[#036089]" />
              </div>
              <div className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <span className="font-bold block text-neutral-950 leading-snug mb-1">Early Growth</span>
                Seed, Pre-Series A, and Series A conviction cheques with committed follow-on reserves.
              </div>
            </div>

            {/* Pillar 3: Robust Team Creds */}
            <div className="flex flex-col">
              <div className="font-display font-black text-3xl sm:text-4xl lg:text-[36px] xl:text-[44px] text-[#036089] tracking-tight leading-none">
                Curtailed Risk
              </div>
              <div className="my-1.5 sm:my-2">
                <CurlyBrace className="w-3.5 h-5 sm:h-6 text-[#036089]" />
              </div>
              <div className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <span className="font-bold block text-neutral-950 leading-snug mb-1">Robust Team Creds</span>
                Deep experience in the sector. Resilient leadership with no key man risk taken.
              </div>
            </div>

            {/* Pillar 4: Product-Market Fit */}
            <div className="flex flex-col">
              <div className="font-display font-black text-3xl sm:text-4xl lg:text-[36px] xl:text-[44px] text-[#036089] tracking-tight leading-none">
                IP &amp; USP
              </div>
              <div className="my-1.5 sm:my-2">
                <CurlyBrace className="w-3.5 h-5 sm:h-6 text-[#036089]" />
              </div>
              <div className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <span className="font-bold block text-neutral-950 leading-snug mb-1">Product-Market Fit</span>
                Established PMF with innovation &amp; IP-based competitive advantage.
              </div>
            </div>

            {/* Pillar 5: Strong Unit Economics */}
            <div className="flex flex-col">
              <div className="font-display font-black text-3xl sm:text-4xl lg:text-[36px] xl:text-[44px] text-[#036089] tracking-tight leading-none">
                &lt; 2 Yrs
              </div>
              <div className="my-1.5 sm:my-2">
                <CurlyBrace className="w-3.5 h-5 sm:h-6 text-[#036089]" />
              </div>
              <div className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                <span className="font-bold block text-neutral-950 leading-snug mb-1">Strong Unit Economics</span>
                Path to Profitability in &lt;2 yrs paired with large, expanding market potential.
              </div>
            </div>
          </div>

          {/* Asymmetric Staggered Photo Showcase */}
          <div className="flex flex-col md:flex-row items-start gap-5 lg:gap-6 w-full">
            {/* Photo 1: Left tall portrait */}
            <div className="w-full md:w-[30%] shrink-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 shadow-xs hover:shadow-md transition-shadow">
                <img
                  src={aliPhoto}
                  alt="Mount Judi Ventures partner panel"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Photo 2: Middle portrait - Subtle Offset DOWN (never cut off) */}
            <div className="w-full md:w-[33%] shrink-0 md:mt-4 lg:mt-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 shadow-xs hover:shadow-md transition-shadow">
                <img
                  src={ebaadPhoto}
                  alt="Ebaad Momin, Partner at Mount Judi Ventures"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Photo 3: Right wide landscape */}
            <div className="w-full md:flex-1 md:mt-2 lg:mt-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 shadow-xs hover:shadow-md transition-shadow">
                <img
                  src={sherifPhoto}
                  alt="Sherif Kottapurath, Partner at Mount Judi Ventures"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex justify-end pt-6">
                <p className="font-mono text-xs sm:text-sm text-neutral-700 max-w-xl text-right leading-relaxed">
                  Mount Judi Ventures along with our co-investors backs technology transformation
                  leading to innovation &amp; novel business models, meeting the growing demand
                  &amp; aspiration of people.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MOUNT JUDI VALUE SYSTEM (8 CORE VALUES) ── */}
      <section id="value-system" className="scroll-mt-28 bg-white pt-8 sm:pt-12 md:pt-16 pb-16 md:pb-24 border-t border-black/[0.08]">
        <div className="container-tight">
          <div className="relative pb-10 md:pb-14">
            {/* Header Row */}
            <div className="flex items-start justify-between gap-6">
              <div className="max-w-md">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-neutral-900 leading-tight tracking-tight">
                  Mount Judi
                  <br />
                  <span className="bg-[#036089] text-white px-4 py-0.5 rounded-full inline-block font-sans font-bold">
                    Value System
                  </span>
                </h2>
                <p className="mt-4 sm:mt-5 font-sans text-sm md:text-base text-neutral-700 leading-relaxed max-w-2xl">
                  Mount Judi is built on an enduring commitment to ethical value creation,
                  financial prudence, and founder alignment. We partner with high-conviction teams engineering
                  practical, high-impact innovation across global markets.
                </p>
              </div>

              {/* Top-Right Circular Badge */}
              <div className="shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#036089] flex items-center justify-center p-3 text-white shadow-md shadow-[#036089]/20">
                <ClinkingGlassesIcon className="w-8 h-8 sm:w-9 sm:h-9" />
              </div>
            </div>

            {/* ─── HANGING PINNED CARDS SEQUENCE ON A STRING ─── */}
            <div className="relative mt-12 mb-14 pt-8">
              {/* Undulating String Curve (Matches 8 Columns with Exact Pin Alignment) */}
              <svg
                className="absolute top-7 left-0 right-0 w-full h-14 pointer-events-none hidden lg:block"
                viewBox="0 0 1000 70"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M 15 44 C 30 43, 45 42, 62.5 42 C 104 42, 146 16, 187.5 16 C 229 16, 271 42, 312.5 42 C 354 42, 396 16, 437.5 16 C 479 16, 521 42, 562.5 42 C 604 42, 646 16, 687.5 16 C 729 16, 771 42, 812.5 42 C 854 42, 896 16, 937.5 16 C 955 16, 972 20, 988 24"
                  stroke="#036089"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  opacity="0.8"
                />
              </svg>

              {/* 8 Pinned Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5 relative z-10">
                {valueSystemSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className={`relative flex flex-col items-center transition-transform duration-300 ${step.offset}`}
                  >
                    {/* 3D Blue Pushpin pinning card to string */}
                    <BluePushpin className="absolute -top-4 z-20" />

                    {/* Hanging Card */}
                    <div className="w-full bg-white border-2 border-neutral-950 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 lg:p-3 xl:p-4 pt-8 sm:pt-9 lg:pt-9 min-h-[200px] sm:min-h-[240px] lg:min-h-[310px] xl:min-h-[295px] flex flex-col justify-between text-left shadow-xs hover:shadow-md transition-all duration-200">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#036089] font-bold">
                          0{idx + 1}
                        </div>
                        <h3 className="font-display text-xs sm:text-sm lg:text-[13px] xl:text-[14px] font-black uppercase text-neutral-950 leading-snug mt-1">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 font-sans text-xs sm:text-[13px] lg:text-[12px] xl:text-[13px] leading-relaxed text-neutral-800">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom-Right Summary Paragraph */}
            <div className="flex justify-end pt-4">
              <p className="font-mono text-xs sm:text-sm text-neutral-700 max-w-xl text-right leading-relaxed">
                By maintaining financial prudence and avoiding interest-bearing debt vulnerabilities,
                we safeguard investor capital while ensuring resilient, long-term compounding across
                all economic cycles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SpiralDottedArrow({ colorClass = "text-[#036089]" }: { colorClass?: string }) {
  return (
    <svg
      viewBox="0 0 60 36"
      fill="none"
      className={`hidden lg:block flex-1 min-w-[22px] max-w-[54px] h-9 shrink-0 ${colorClass}`}
      aria-hidden="true"
    >
      {/* Soft tinted road track behind the dotted spiral */}
      <path
        d="M 2 24 C 13 24, 21 24, 27 17 C 33 10, 32 5, 25 5 C 18 5, 17 13, 23 19 C 28 24, 38 24, 54 24"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crisp spiral dotted trail */}
      <path
        d="M 2 24 C 13 24, 21 24, 27 17 C 33 10, 32 5, 25 5 C 18 5, 17 13, 23 19 C 28 24, 38 24, 54 24"
        stroke="#171717"
        strokeWidth="1.8"
        strokeDasharray="3 3.5"
        strokeLinecap="round"
      />
      {/* Right-pointing arrowhead */}
      <path
        d="M 49 19.5 L 55 24 L 49 28.5"
        stroke="#171717"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CurlyBrace({ className = "w-3.5 h-5 sm:h-6 text-[#036089]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2 C 7 2, 5 6, 5 11 C 5 13, 2 14, 2 14 C 2 14, 5 15, 5 17 C 5 22, 7 26, 12 26"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── 3D Glossy Teal Pushpin Component (#036089) ─── */
function BluePushpin({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Drop shadow */}
      <div className="absolute top-4 w-4 h-2 bg-[#036089]/25 rounded-full blur-[1.5px]" />
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none" className="relative z-10">
        {/* Needle pin */}
        <path d="M14 24L14 31" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        {/* Pin base collar */}
        <ellipse cx="14" cy="23" rx="6" ry="2.2" fill="#01344c" />
        <ellipse cx="14" cy="22" rx="4.8" ry="1.8" fill="#024866" />
        {/* Pin neck */}
        <path
          d="M9.5 15C9.5 19 11.2 22 14 22C16.8 22 18.5 19 18.5 15L17.5 11.5C17.5 11.5 10.5 11.5 10.5 11.5L9.5 15Z"
          fill="url(#pinGrad)"
        />
        {/* Sphere dome */}
        <circle cx="14" cy="9.5" r="8" fill="url(#domeGrad)" />
        {/* Specular high-gloss highlight */}
        <ellipse
          cx="11.5"
          cy="7"
          rx="3.5"
          ry="2"
          fill="#ffffff"
          opacity="0.85"
          transform="rotate(-28 11.5 7)"
        />
        <circle cx="16.5" cy="11.5" r="1.2" fill="#01344c" opacity="0.6" />
        <defs>
          <linearGradient
            id="pinGrad"
            x1="9.5"
            y1="11.5"
            x2="18.5"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#047bb0" />
            <stop offset="1" stopColor="#02425e" />
          </linearGradient>
          <radialGradient id="domeGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#29a3d8" />
            <stop offset="45%" stopColor="#036089" />
            <stop offset="100%" stopColor="#013248" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ─── Clinking Champagne Glasses Icon ─── */
function ClinkingGlassesIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none">
      {/* Left Champagne Flute */}
      <g transform="translate(1, 1) rotate(14 13 18)">
        <path d="M10 5 C10 13, 14 14, 14 14 C14 14, 18 13, 18 5 Z" fill="#ffffff" />
        <path
          d="M11.5 6 C11.5 11, 14 12.5, 14 12.5 C14 12.5, 16.5 11, 16.5 6 Z"
          fill="#ffffff"
          opacity="0.35"
        />
        <line
          x1="14"
          y1="14"
          x2="14"
          y2="23"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="14" cy="23.5" rx="4" ry="1.4" fill="#ffffff" />
      </g>
      {/* Right Champagne Flute */}
      <g transform="translate(1, 1) rotate(-14 21 18)">
        <path d="M17 5 C17 13, 21 14, 21 14 C21 14, 25 13, 25 5 Z" fill="#ffffff" />
        <path
          d="M18.5 6 C18.5 11, 21 12.5, 21 12.5 C21 12.5, 23.5 11, 23.5 6 Z"
          fill="#ffffff"
          opacity="0.35"
        />
        <line
          x1="21"
          y1="14"
          x2="21"
          y2="23"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="21" cy="23.5" rx="4" ry="1.4" fill="#ffffff" />
      </g>
      {/* Bubbles / Sparkle */}
      <circle cx="17.5" cy="6" r="1.1" fill="#ffffff" />
      <circle cx="19.5" cy="4.5" r="0.8" fill="#ffffff" />
      <circle cx="15.5" cy="4" r="0.8" fill="#ffffff" />
    </svg>
  );
}
