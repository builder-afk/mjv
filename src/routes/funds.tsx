import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { MountainSealEngraving } from "@/components/editorial-engravings";

export const Route = createFileRoute("/funds")({
  head: () => ({
    meta: [
      { title: "Funds & Institutional Governance | Mount Judi Ventures" },
      {
        name: "description",
        content:
          "Mount Judi Ventures operates two SEBI-registered AIFs: India Growth Fund (MJIGF) and India Micro Fund (MJIMF). Audited venture capital with institutional fiduciary governance.",
      },
      { property: "og:title", content: "Funds & Governance | Mount Judi Ventures" },
      {
        property: "og:description",
        content:
          "Two SEBI-registered AIFs. Audited institutional governance, UN PRI stewardship, and operator-led venture investing.",
      },
      { property: "og:url", content: "/funds" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/funds" }],
  }),
  component: Funds,
});

const funds = [
  {
    code: "MJIGF",
    number: "01",
    name: "Mount Judi India Growth Fund",
    badge: "CATEGORY II AIF",
    cardBorder: "border-2 border-[#1e6086]/20",
    numberBg: "bg-[#1e6086] text-white border-[#1e6086]",
    badgeClass: "bg-[#1e6086]/10 text-[#1e6086] border-[#1e6086]/25",
    statusClass: "bg-[#0ab1d7]/10 text-[#1e6086] border-[#0ab1d7]/30",
    launchedClass: "bg-[#1e6086]/[0.04] text-[#1e6086]/80 border-[#1e6086]/20",
    accentBg: "bg-[#1e6086]",
    accentText: "text-white",
    accentBorder: "border-[#1e6086]",
    featureBoxClass: "bg-[#1e6086]/[0.04] border border-[#1e6086]/20",
    featureIconClass: "text-[#0ab1d7]",
    featureHeadingClass: "text-[#1e6086]",
    bulletClass: "bg-[#0ab1d7]",
    ledgerClass: "bg-white border border-[#1e6086]/20 divide-y divide-[#1e6086]/10",
    ledgerLabelClass: "text-[#1e6086]/70",
    ctaBtnClass: "bg-[#1e6086] hover:bg-[#164b6a] text-white border-2 border-[#1e6086]",
    arrowBg: "bg-[#0ab1d7] text-white",
    launched: "2019 · Final Close 2022",
    corpus: "₹100 Cr",
    status: "FULLY DEPLOYED / IN VALUE CREATION",
    type: "SEBI registered sector-agnostic Category II AIF",
    description:
      "MJIGF deployed INR 100 Cr into Seed, Pre-Series A, and Series A rounds across Healthcare, DeepTech, FoodTech, and Logistics. We maintain dedicated follow-on reserves and work closely with portfolio executives on enterprise customer acquisition, pricing, and corporate governance.",
    cta: { label: "VIEW MJIGF PORTFOLIO", to: "/portfolio" as const, fund: "MJIGF" as const },
    registration: "IN/AIF2/18-19/0536",
    manager: "Mount Judi Ventures LLP",
    scoresId: "AIF00656",
    highlights: [
      "Backing 14+ category leaders across healthcare, logistics, and deeptech",
      "Realized early liquidity via M&A exit (Internshala / upGrad)",
      "High follow-on reserves dedicated to Series B breakout winners",
    ],
  },
  {
    code: "MJIMF",
    number: "02",
    name: "Mount Judi India Micro Fund",
    badge: "CATEGORY I AIF · ANGEL FUND",
    cardBorder: "border-2 border-[#b78c2d]/25",
    numberBg: "bg-[#b78c2d] text-white border-[#b78c2d]",
    badgeClass: "bg-[#b78c2d]/10 text-[#7c622b] border-[#b78c2d]/30",
    statusClass: "bg-[#b78c2d]/15 text-[#7c622b] border-[#b78c2d]/35",
    launchedClass: "bg-[#b78c2d]/[0.05] text-[#7c622b] border-[#b78c2d]/25",
    accentBg: "bg-[#b78c2d]",
    accentText: "text-white",
    accentBorder: "border-[#b78c2d]",
    featureBoxClass: "bg-[#b78c2d]/[0.05] border border-[#b78c2d]/25",
    featureIconClass: "text-[#b78c2d]",
    featureHeadingClass: "text-[#7c622b]",
    bulletClass: "bg-[#b78c2d]",
    ledgerClass: "bg-white border border-[#b78c2d]/25 divide-y divide-[#b78c2d]/15",
    ledgerLabelClass: "text-[#7c622b]/80",
    ctaBtnClass: "bg-[#b78c2d] hover:bg-[#9c7623] text-white border-2 border-[#b78c2d]",
    arrowBg: "bg-[#1e6086] text-white",
    launched: "Active · Open for Investments",
    corpus: "₹100 Cr",
    status: "OPEN FOR LP COMMITMENTS",
    type: "SEBI registered Category I AIF (VCF Angel Fund)",
    description:
      "Mount Judi India Micro Fund provides accredited investors and family offices with deal-by-deal co-investment exposure. With a target corpus of INR 100 Cr, this close-ended fund invests in Seed and Pre-Series A companies demonstrating defensible IP, positive unit economics, and large market potential.",
    cta: {
      label: "VIEW MJIMF PORTFOLIO",
      to: "/portfolio" as const,
      fund: "MJIMF" as const,
    },
    registration: "IN/AIF1/22-23/1068",
    manager: "Mount Judi Ventures LLP",
    scoresId: "AIF0094",
    note: "To participate in the fund or explore co-investment rights, please connect directly with our partner Ebaad Momin at ebaadmomin@mountjudi.com.",
    highlights: [
      "Flexible deal-by-deal co-investment rights on verified deals",
      "Targeted at high-potential Seed and Pre-Series A category champions",
      "Audited SEBI Cat-I compliance and quarterly NAV reporting",
    ],
  },
  {
    code: "MJIGF2",
    number: "03",
    name: "Mount Judi India Growth Fund II",
    badge: "CATEGORY II AIF",
    cardBorder: "border-2 border-emerald-700/20",
    numberBg: "bg-emerald-700 text-white border-emerald-700",
    badgeClass: "bg-emerald-700/10 text-emerald-800 border-emerald-700/25",
    statusClass: "bg-emerald-600/10 text-emerald-800 border-emerald-600/30",
    launchedClass: "bg-emerald-700/[0.04] text-emerald-800/80 border-emerald-700/20",
    accentBg: "bg-emerald-700",
    accentText: "text-white",
    accentBorder: "border-emerald-700",
    featureBoxClass: "bg-emerald-700/[0.04] border border-emerald-700/20",
    featureIconClass: "text-emerald-600",
    featureHeadingClass: "text-emerald-800",
    bulletClass: "bg-emerald-600",
    ledgerClass: "bg-white border border-emerald-700/20 divide-y divide-emerald-700/10",
    ledgerLabelClass: "text-emerald-800/70",
    ctaBtnClass: "bg-emerald-700 hover:bg-emerald-800 text-white border-2 border-emerald-700",
    arrowBg: "bg-emerald-600 text-white",
    launched: "2026 · First Close Planned 2027",
    corpus: "400 Cr",
    greenShoe: "+ 400 Cr Green Shoe approved",
    status: "IN LAUNCH MODE",
    type: "Category II AIF · 400 Cr Corpus + 400 Cr Green Shoe approved",
    description:
      "MJIGF II is planned to invest into Pre-Series A, and Series A rounds across three core themes of Consumer Brands, Consumer Enablers and Disruptive Technologies. A small allocation will also be in the post-Seed stage. Our focus remains on ideas post PMF, exhibiting strong growth potential, with improving unit economics and a path to profitability.",
    cta: {
      label: "CONNECT FOR LP ACCESS",
      href: "mailto:ebaadmomin@mountjudi.com?subject=Mount%20Judi%20India%20Growth%20Fund%20II%20-%20LP%20Access%20Inquiry",
    },
    registration: "IN/AIF2/26-27/2378",
    manager: "Mount Judi Ventures LLP",
    scoresId: "AIFN01058",
    highlights: [
      "Backing innovation in potential category leaders across select sectors including Healthcare, AI & Deeptech, Consumer etc.",
      "Continuous funding for 2 to 3 rounds backing promising founders & teams",
      "Focus on improving governance, performance, market share and business economics",
    ],
  },
];

const governancePillars = [
  {
    number: "01",
    title: "SEBI Regulatory Oversight",
    tag: "AIF ACT & RULES",
    cardClass: "border-2 border-[#1e6086]/15",
    numClass: "bg-[#1e6086] text-white",
    tagClass: "bg-[#1e6086]/10 border-[#1e6086]/25 text-[#1e6086]",
    chipClass: "bg-[#1e6086]/[0.05] text-[#1e6086] border-[#1e6086]/15",
    summary:
      "Governed under SEBI (AIF) Regulations, 2012 with strict statutory leverage limits, prudential investment rules, and formal dispute redressal via SEBI SCORES.",
    tags: ["AIF Act & Rules", "SEBI SCORES", "Cat-I & Cat-II"],
  },
  {
    number: "02",
    title: "Structural Protection",
    tag: "VISTRA TRUSTEE & CUSTODIAN",
    cardClass: "border-2 border-[#0ab1d7]/20",
    numClass: "bg-[#0ab1d7] text-white",
    tagClass: "bg-[#0ab1d7]/10 border-[#0ab1d7]/30 text-[#0d748f]",
    chipClass: "bg-[#0ab1d7]/[0.06] text-[#0d748f] border-[#0ab1d7]/20",
    summary:
      "All funds operate as a trust where the LP is sole beneficiary and MJV is Manager. Vistra ITCL is independent Trustee overseeing mandate, and a Custodian controls all banking.",
    tags: ["LP = Sole Beneficiary", "Vistra ITCL Trustee", "Custodian Banking"],
  },
  {
    number: "03",
    title: "Dematerialized Investments",
    tag: "NSDL / CDSL DEPOSITORY",
    cardClass: "border-2 border-[#b78c2d]/20",
    numClass: "bg-[#b78c2d] text-white",
    tagClass: "bg-[#b78c2d]/10 border-[#b78c2d]/30 text-[#7c622b]",
    chipClass: "bg-[#b78c2d]/[0.06] text-[#7c622b] border-[#b78c2d]/20",
    summary:
      "A SEBI-registered RTA manages LP unit registers. All units are issued and secured electronically in national depositories (NSDL or CDSL) with digital statements.",
    tags: ["RTA Unit Management", "NSDL & CDSL", "Demat Holding"],
  },
  {
    number: "04",
    title: "Independent Valuation & Audits",
    tag: "VALUATION & AUDITS",
    cardClass: "border-2 border-[#1e6086]/15",
    numClass: "bg-[#1e6086] text-white",
    tagClass: "bg-[#1e6086]/10 border-[#1e6086]/25 text-[#1e6086]",
    chipClass: "bg-[#1e6086]/[0.05] text-[#1e6086] border-[#1e6086]/15",
    summary:
      "Annual portfolio valuation conducted by accredited independent valuers and annual statutory fund audits by leading chartered accountants - both reports delivered directly to LPs.",
    tags: ["Annual Valuer Report", "Statutory Audit", "Direct to LPs"],
  },
  {
    number: "05",
    title: "Mandatory Benchmarking",
    tag: "NSE · CRISIL · PREQIN",
    cardClass: "border-2 border-[#0ab1d7]/20",
    numClass: "bg-[#0ab1d7] text-white",
    tagClass: "bg-[#0ab1d7]/10 border-[#0ab1d7]/30 text-[#0d748f]",
    chipClass: "bg-[#0ab1d7]/[0.06] text-[#0d748f] border-[#0ab1d7]/20",
    summary:
      "Government of India & SEBI mandated benchmarking: NSE, Preqin, and CRISIL publish independent comparative performance reports every 6 months.",
    tags: ["Every 6 Months", "NSE · CRISIL · Preqin", "GoI Mandated"],
  },
  {
    number: "06",
    title: "Values-Aligned Ethical Mandate",
    tag: "UN PRI & ESG",
    cardClass: "border-2 border-[#b78c2d]/20",
    numClass: "bg-[#b78c2d] text-white",
    tagClass: "bg-[#b78c2d]/10 border-[#b78c2d]/30 text-[#7c622b]",
    chipClass: "bg-[#b78c2d]/[0.06] text-[#7c622b] border-[#b78c2d]/20",
    summary:
      "UN PRI signatory since 2020. Strict negative screening against harmful sectors, clean term sheets, and zero toxic liquidation preferences.",
    tags: ["UN PRI Signatory", "Ethical Exclusions", "Zero Toxic Terms"],
  },
];

function Funds() {
  return (
    <div className="bg-[var(--paper)] text-[var(--ink)] min-h-screen">
      {/* ── 1. FUND VEHICLE BENTO CARDS ── */}
      <section id="fund-vehicles" className="scroll-mt-24 container-wide pt-10 sm:pt-14 pb-16 md:pb-24">
        {/* Editorial Sub-Header Ticker */}
        <div className="flex items-center gap-2.5 font-sans text-xs font-black uppercase tracking-[0.25em] text-[#1e6086] mb-8 sm:mb-10">
          <span className="w-2 h-2 rounded-full bg-[#0ab1d7] animate-pulse" />
          <h1>SEBI REGISTERED ALTERNATIVE INVESTMENT FUNDS</h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {funds.map((fund) => (
            <article
              key={fund.code}
              className={`rounded-2xl ${fund.cardBorder} bg-white p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3 pb-5 border-b border-black/10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full font-sans text-xs font-bold border shrink-0 ${fund.numberBg}`}
                    >
                      {fund.number}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-sans text-[10px] uppercase tracking-wider font-bold border ${fund.badgeClass}`}
                    >
                      {fund.badge}
                    </span>
                  </div>

                  {/* Corpus Tag */}
                  <div className="flex flex-col items-end shrink-0 gap-1">
                    <div
                      className={`whitespace-nowrap px-2.5 py-1 rounded-full ${fund.accentBg} ${fund.accentText} border-2 ${fund.accentBorder} font-display text-sm font-black tracking-tight shadow-xs flex items-center gap-1`}
                    >
                      <span>{fund.corpus}</span>
                      <span className="text-[9px] uppercase opacity-90 font-bold">CORPUS</span>
                    </div>
                    {"greenShoe" in fund && fund.greenShoe && (
                      <span className="text-[9.5px] font-sans font-bold text-emerald-800 tracking-tight text-right">
                        {fund.greenShoe}
                      </span>
                    )}
                  </div>
                </div>

                {/* Fund Title & Description */}
                <div className="mt-5">
                  <h2 className="font-display text-xl font-black uppercase tracking-tight text-neutral-950">
                    {fund.name}
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 font-sans text-[10px]">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold border ${fund.statusClass}`}>
                      {fund.status}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full font-medium border ${fund.launchedClass}`}>
                      {fund.launched}
                    </span>
                  </div>
                  <p className="mt-3.5 text-xs text-neutral-700 leading-relaxed font-sans font-normal">
                    {fund.description}
                  </p>
                </div>

                {/* Key Features Bento Subsection */}
                <div className={`mt-5 rounded-xl p-4 shadow-2xs ${fund.featureBoxClass}`}>
                  <div
                    className={`font-sans text-[9px] uppercase tracking-[0.2em] font-black mb-2.5 flex items-center gap-1.5 ${fund.featureHeadingClass}`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${fund.featureIconClass}`} />
                    KEY FEATURES &amp; ALLOCATION:
                  </div>
                  <ul className="space-y-1.5 font-sans text-xs text-neutral-800 font-medium">
                    {fund.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${fund.bulletClass}`} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {fund.note && (
                    <div className="mt-3 pt-3 border-t border-[#b78c2d]/20 font-sans text-[10px] text-neutral-700 leading-relaxed">
                      <span className="font-black text-[#b78c2d] mr-1">NOTE:</span>
                      {fund.note}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Regulatory Ledger & CTA */}
              <div className="mt-5 pt-5 border-t border-black/10">
                {/* Registration Metadata Ledger */}
                <div className={`rounded-xl p-3.5 mb-4 font-sans text-xs shadow-2xs ${fund.ledgerClass}`}>
                  <div className="flex justify-between py-1">
                    <span className={`text-[9px] uppercase tracking-wider font-bold ${fund.ledgerLabelClass}`}>
                      SEBI REGISTRATION
                    </span>
                    <span className="font-bold text-neutral-950 text-[11px]">{fund.registration}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className={`text-[9px] uppercase tracking-wider font-bold ${fund.ledgerLabelClass}`}>
                      INVESTMENT MANAGER
                    </span>
                    <span className="font-bold text-neutral-950 text-[11px]">{fund.manager}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className={`text-[9px] uppercase tracking-wider font-bold ${fund.ledgerLabelClass}`}>
                      SCORES COMPLAINT ID
                    </span>
                    <span className="font-bold text-neutral-950 text-[11px]">{fund.scoresId}</span>
                  </div>
                </div>

                {/* Pill Action Button */}
                {"href" in fund.cta ? (
                  <a
                    href={fund.cta.href}
                    className={`inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-xs font-sans uppercase tracking-wider transition-all duration-200 shadow-sm group/btn ${fund.ctaBtnClass}`}
                  >
                    <span className="font-bold">{fund.cta.label}</span>
                    <span
                      className={`w-6 h-6 rounded-full ${fund.arrowBg} flex items-center justify-center text-xs group-hover/btn:translate-x-1 transition-transform font-black`}
                    >
                      →
                    </span>
                  </a>
                ) : (
                  <Link
                    to={fund.cta.to}
                    search={{ fund: fund.cta.fund }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
                    className={`inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-xs font-sans uppercase tracking-wider transition-all duration-200 shadow-sm group/btn ${fund.ctaBtnClass}`}
                  >
                    <span className="font-bold">{fund.cta.label}</span>
                    <span
                      className={`w-6 h-6 rounded-full ${fund.arrowBg} flex items-center justify-center text-xs group-hover/btn:translate-x-1 transition-transform font-black`}
                    >
                      →
                    </span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 2. INSTITUTIONAL GOVERNANCE PILLARS ── */}


      {/* ── 3. STATUTORY RISK & PRIVATE PLACEMENT NOTICE ── */}
      <section id="statutory-notice" className="scroll-mt-24 container-tight py-12 md:py-16">
        <div className="rounded-2xl border border-[#1e6086]/20 bg-white p-6 sm:p-8 shadow-2xs">
          <h2 className="font-sans text-[11px] font-black uppercase tracking-[0.2em] text-[#1e6086] mb-2">
            STATUTORY RISK &amp; PRIVATE PLACEMENT NOTICE
          </h2>
          <p className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
            This page is for general informational purposes only and does not constitute a public
            offer, solicitation, or investment advice. Units of SEBI-registered Alternative
            Investment Funds are offered strictly on a private placement basis to eligible investors
            satisfying statutory criteria under the SEBI (AIF) Regulations, 2012, solely through
            the respective Private Placement Memorandum (PPM). Venture capital investments are
            illiquid and carry risk of loss; historical exits and portfolio milestones are not
            indicative of future performance, and SEBI registration does not assure returns.{" "}
            <Link to="/disclosures" className="font-bold text-[#1e6086] underline underline-offset-2">
              View full SEBI &amp; Risk Disclosures →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
