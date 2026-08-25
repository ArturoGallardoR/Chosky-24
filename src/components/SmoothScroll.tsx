"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    // @ts-ignore
    window.lenis = lenis;

    // Sync ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);
    // @ts-ignore
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Also keep RAF for Lenis if not using gsap ticker only
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Ensure ScrollTrigger refreshes after images/layout
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      window.removeEventListener("resize", onResize);
      lenis.destroy();
      // @ts-ignore
      gsap.ticker.remove((time: number) => lenis.raf(time * 1000));
    };
  }, []);
  return null;
}
