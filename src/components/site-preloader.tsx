import { useEffect, useState } from "react";
import faviconIcon from "@/assets/favicon.png";

const WORDS = ["Capital", "Conviction", "Character"] as const;

export function SitePreloader() {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const quickExit = window.setTimeout(() => setExiting(true), 450);
      const quickDone = window.setTimeout(() => setDone(true), 800);
      return () => {
        window.clearTimeout(quickExit);
        window.clearTimeout(quickDone);
      };
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setStep(1), 650);
    const t2 = window.setTimeout(() => setStep(2), 1450);
    const tExit = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setExiting(true);
    }, 2350);
    const tDone = window.setTimeout(() => {
      setDone(true);
    }, 2900);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Build with Capital, Conviction, Character"
      className={`fixed inset-x-0 bottom-0 top-16 sm:top-[76px] z-40 flex items-center justify-center bg-white px-4 select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting
          ? "opacity-0 -translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      {/* Centered Kinetic Lockup */}
      <div className="flex items-center justify-center gap-2 sm:gap-3.5 font-display text-[26px] sm:text-[42px] md:text-[54px] lg:text-[64px] font-black tracking-[-0.04em] leading-none">
        {/* Left Fixed Brand Mark + "Build with" */}
        <div className="flex items-center gap-2 sm:gap-3 h-[1.24em] shrink-0">
          <img
            src={faviconIcon}
            alt="Mount Judi Ventures"
            decoding="sync"
            fetchPriority="high"
            className="h-[0.95em] w-auto object-contain shrink-0"
          />
          <span className="text-neutral-950 whitespace-nowrap">Build with</span>
        </div>

        {/* 3D Vertical Cube Turnover Container */}
        <div
          className="relative h-[1.24em] shrink-0"
          style={{ perspective: "900px" }}
        >
          {/* Invisible sizer keeps horizontal width locked to widest face */}
          <span
            aria-hidden="true"
            className="inline-flex items-center h-[1.24em] invisible whitespace-nowrap px-0.5"
          >
            Conviction
          </span>

          {/* Rotating 3D Cube Prism */}
          <div
            className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
              transform: `translateZ(-0.62em) rotateX(${step * 90}deg)`,
            }}
          >
            {WORDS.map((word, idx) => {
              const isActive = idx === step;
              return (
                <div
                  key={word}
                  className={`absolute inset-0 flex items-center justify-start whitespace-nowrap bg-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "text-[#036089]" : "text-[#036089]/15"
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: `rotateX(-${idx * 90}deg) translateZ(0.62em)`,
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
