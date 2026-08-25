"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { withBase } from "@/lib/basePath";

export default function Preloader({ onDone }: { onDone?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setProgress(100);
        // animate out
        const tl = gsap.timeline({ onComplete: () => onDone?.() });
        tl.to("[data-pre-num]", { yPercent: -100, opacity: 0, duration: 0.6, ease: "power3.inOut" }, 0.2)
          .to("[data-pre-bar]", { scaleX: 0, transformOrigin: "right", duration: 0.6, ease: "power3.inOut" }, 0.2)
          .to(ref.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 0.5)
          .set(ref.current, { display: "none" });
      } else setProgress(Math.floor(p));
    }, 90);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[999] bg-[#0C0C11] flex flex-col items-center justify-center overflow-hidden"
      aria-hidden
    >
      {/* subtle gradient */}
      <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(800px 600px at 50% 0%, #6B0A3C 0%, transparent 60%), radial-gradient(700px 500px at 90% 90%, #220A40 0%, transparent 60%)" }} />
      {/* logo */}
      <div className="relative z-10 flex flex-col items-center gap-10">
        <div className="overflow-hidden">
          <img
            src={withBase("/chosky-logo.png")}
            alt="Chosky 21"
            className="w-[200px] md:w-[280px] object-contain"
            style={{ filter: "drop-shadow(0 0 24px rgba(248,0,128,0.35))" }}
          />
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="overflow-hidden h-[48px] md:h-[64px] flex items-end">
            <span data-pre-num className="font-[--font-syne] font-black text-[48px] md:text-[64px] leading-none tracking-[-0.04em] text-white tabular-nums">
              {progress}%
            </span>
          </div>
          <div className="w-[240px] md:w-[320px] h-[2px] bg-white/10 overflow-hidden">
            <div data-pre-bar className="h-full bg-[#F80080] origin-left" style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <p className="font-mono text-[10px] tracking-[0.32em] text-white/50 uppercase">Cargando experiencia — 10+ años</p>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-mono text-[9px] tracking-[0.4em] text-white/40">CHOSKY 21 — GUADALAJARA</span>
        <span className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </div>
  );
}
