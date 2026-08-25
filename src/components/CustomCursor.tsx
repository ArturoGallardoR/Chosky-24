"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHover = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dotEl = dotRef.current!;
    const ringEl = ringRef.current!;

    // ensure initial hidden until first move
    dotEl.style.opacity = "0";
    ringEl.style.opacity = "0";

    const updateHover = () => {
      const el = document.elementFromPoint(mouse.current.x, mouse.current.y) as HTMLElement | null;
      const hover = !!el?.closest("a,button,[data-cursor]");
      if (hover === isHover.current) return;
      isHover.current = hover;
      if (hover) {
        ringEl.style.background = "rgba(248,0,128,0.14)";
        ringEl.style.borderColor = "#F80080";
        ringEl.style.transform = `translate3d(${ringPos.current.x}px,${ringPos.current.y}px,0) translate(-50%,-50%) scale(1.55)`;
        dotEl.style.transform = `translate3d(${mouse.current.x}px,${mouse.current.y}px,0) translate(-50%,-50%) scale(1.7)`;
        dotEl.style.background = "#F80080";
      } else {
        ringEl.style.background = "transparent";
        ringEl.style.borderColor = "rgba(251,247,252,0.42)";
        ringEl.style.transform = `translate3d(${ringPos.current.x}px,${ringPos.current.y}px,0) translate(-50%,-50%) scale(1)`;
        dotEl.style.transform = `translate3d(${mouse.current.x}px,${mouse.current.y}px,0) translate(-50%,-50%) scale(1)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouse.current.x = x;
      mouse.current.y = y;
      // reveal on first move
      dotEl.style.opacity = "1";
      ringEl.style.opacity = "1";
      // dot instant, ring lerped in loop
      const scaleDot = isHover.current ? 1.7 : 1;
      dotEl.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scaleDot})`;
      // check hover each move
      updateHover();
    };

    let raf = 0;
    const loop = () => {
      // lerp ring
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.18;
      const scaleRing = isHover.current ? 1.55 : 1;
      // avoid jitter when mouse untouched
      if (mouse.current.x > -50) {
        ringEl.style.transform = `translate3d(${ringPos.current.x}px,${ringPos.current.y}px,0) translate(-50%,-50%) scale(${scaleRing})`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove, { passive: true });
    // also handle mouse leaving window
    const onLeaveWindow = () => {
      dotEl.style.opacity = "0";
      ringEl.style.opacity = "0";
    };
    const onEnterWindow = () => {
      dotEl.style.opacity = "1";
      ringEl.style.opacity = "1";
    };
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("mouseenter", onEnterWindow);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("mouseenter", onEnterWindow);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 rounded-full border border-white/40 pointer-events-none z-[9999]"
        style={{
          willChange: "transform",
          opacity: 0,
          background: "transparent",
          borderColor: "rgba(251,247,252,0.42)",
          transition: "background 0.18s ease, border-color 0.18s ease, opacity 0.2s ease",
        }}
      />
      <div
        ref={dotRef}
        className="hidden lg:block fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-[#F80080] pointer-events-none z-[9999]"
        style={{
          willChange: "transform",
          opacity: 0,
          transition: "opacity 0.2s ease",
        }}
      />
    </>
  );
}
