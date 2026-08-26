"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import ThreeParticles from "@/components/ThreeParticles";
import { Player } from "@remotion/player";
import { ChoskyComposition } from "@/remotion/ChoskyComposition";
import { withBase } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    year: "2024 — 2025",
    company: "Sonora's Meat",
    role: "Diseñador Multimedia",
    subtitle: "Boutique de Cortes Finos",
    desc: "Campañas para redes, producción audiovisual, fotografía de producto y edición de video para campañas digitales. Identidad gráfica y material promocional premium.",
    logo: "/logos/sonoras-meat.svg",
    color: "#F80080",
    accent: "from-[#F80080]/20 to-transparent",
  },
  {
    year: "2023 — 2024",
    company: "Grupo Bariachi",
    role: "Diseñador Multimedia",
    subtitle: "Hospitalidad & Entretenimiento",
    desc: "Branding, material publicitario y contenido para redes. Producción audiovisual y edición de video de alto impacto.",
    logo: "/logos/casa-bariachi.png",
    color: "#00A0F8",
    accent: "from-[#00A0F8]/20 to-transparent",
  },
  {
    year: "2020 — 2022",
    company: "GolStats",
    role: "Diseñador Multimedia",
    subtitle: "Soccer Technologies",
    desc: "Contenido digital y material promocional. Recursos visuales para proyectos deportivos de escala nacional.",
    logo: "/logos/golstats-icon.png",
    color: "#BEB9C2",
    accent: "from-white/10 to-transparent",
  },
  {
    year: "2019 — 2020",
    company: "CANICA A.C.",
    role: "Diseñador Multimedia",
    subtitle: "Organización Civil",
    desc: "Campañas de comunicación visual y materiales gráficos institucionales con enfoque humano y social.",
    logo: "/logos/canica.png",
    color: "#880B4C",
    accent: "from-[#880B4C]/30 to-transparent",
  },
  {
    year: "2007 — 2020",
    company: "Industrial Jiménez",
    role: "Comunicación Visual",
    subtitle: "Trayectoria fundacional",
    desc: "Desarrollo de materiales gráficos y apoyo en comunicación visual. 13 años forjando oficio, criterio y producción.",
    logo: "/logos/industrial-jimenez.png",
    color: "#6B0A3C",
    accent: "from-[#6B0A3C]/30 to-transparent",
  },
];

const SKILLS = [
  { name: "Adobe Photoshop", cat: "Retoque & Arte", level: "Experto", icon: "ps" },
  { name: "Adobe Illustrator", cat: "Vector & Branding", level: "Experto", icon: "ai" },
  { name: "Adobe After Effects", cat: "Motion Graphics", level: "Avanzado", icon: "ae" },
  { name: "Adobe Premiere Pro", cat: "Edición de Video", level: "Avanzado", icon: "pr" },
  { name: "Branding & Identidad", cat: "Estrategia Visual", level: "Experto", icon: "br" },
  { name: "Marketing Digital", cat: "Growth & Contenido", level: "Avanzado", icon: "mk" },
  { name: "Fotografía Publicitaria", cat: "Producto & Dirección", level: "Avanzado", icon: "ph" },
  { name: "Producción Audiovisual", cat: "Set & Post", level: "Experto", icon: "av" },
];

function SkillIcon({ kind }: { kind: string }) {
  const common = "w-[18px] h-[18px] text-black";
  switch (kind) {
    case "ps":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M12 2l7 4v8l-7 4-7-4V6z"/><circle cx="12" cy="12" r="2.5"/><path d="M12 14.5V22M12 2v4"/></svg>;
    case "ai":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M7 17l5-10 5 10"/><path d="M9 13h6"/><path d="M5 7l3 10M19 7l-3 10"/></svg>;
    case "ae":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M8 12h2l1-2 1 4 1-2h3"/></svg>;
    case "pr":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M8 7.5l8 4.5-8 4.5z"/><rect x="3" y="3" width="18" height="18" rx="2.5"/></svg>;
    case "br":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M12 3l2.8 5.6L21 11l-6.2 4.5L16 21l-4-3-4 3 1.2-5.5L3 11l6.2-2.4z"/></svg>;
    case "mk":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M7 17l5-5 4 4 5-8"/><path d="M14 8h5v5"/></svg>;
    case "ph":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="M9 7l1.5-2h3L15 7"/></svg>;
    case "av":
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="6" width="15" height="12" rx="2"/><path d="M18 9l4-2v10l-4-2z"/><circle cx="10.5" cy="12" r="1.8" fill="currentColor" stroke="none"/></svg>;
    default:
      return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="8"/></svg>;
  }
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formMsg, setFormMsg] = useState("");

  // GSAP after loading
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      // hero entrance — fromTo with explicit end values so a stray overwrite/invalidate
      // can never re-record opacity 0 as the destination and strand the CTAs invisible
      const tl = gsap.timeline();
      tl.fromTo("[data-hero-kicker] span", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power4.out" })
        .fromTo("[data-hero-logo]", { scale: 0.86, y: 40, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1, ease: "power4.out" }, "-=0.4")
        .fromTo("[data-hero-sub]", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.6")
        .fromTo("[data-hero-ctas] a, [data-hero-ctas] button", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }, "-=0.5")
        .fromTo("[data-hero-video]", { scale: 1.08 }, { scale: 1, duration: 1.4, ease: "power2.out" }, 0);

      // parallax for large outline
      gsap.to("[data-hero-ghost]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true },
      });

      // manifesto
      gsap.from("[data-manifesto-number]", {
        y: 80, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: "[data-manifesto]", start: "top 78%", toggleActions: "play none none reverse" },
      });
      gsap.from("[data-manifesto-text] > *", {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: "[data-manifesto]", start: "top 72%", toggleActions: "play none none reverse" },
      });

      // skills stagger - robust with fallback
      gsap.set("[data-skill-card]", { autoAlpha: 1 });
      gsap.from("[data-skill-card]", {
        y: 24, autoAlpha: 0, duration: 0.55, stagger: 0.045, ease: "power3.out",
        scrollTrigger: { trigger: "[data-skills]", start: "top 82%", once: true },
      });
      // fallback: ensure visible if ScrollTrigger stalls (Lenis sync edge)
      setTimeout(() => {
        const cards = document.querySelectorAll<HTMLElement>("[data-skill-card]");
        const hidden = Array.from(cards).some((c) => parseFloat(getComputedStyle(c).opacity) < 0.1);
        if (hidden) gsap.to("[data-skill-card]", { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.02, ease: "power2.out", overwrite: true });
      }, 1400);
      // safety net: never leave hero entrance content stranded invisible
      setTimeout(() => {
        const heroEls = document.querySelectorAll<HTMLElement>("[data-hero-kicker] span, [data-hero-logo], [data-hero-sub], [data-hero-ctas] a, [data-hero-ctas] button");
        const stuck = Array.from(heroEls).filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.1);
        if (stuck.length) gsap.to(stuck, { autoAlpha: 1, y: 0, yPercent: 0, scale: 1, duration: 0.4, ease: "power2.out", overwrite: true });
      }, 1600);
      setTimeout(() => ScrollTrigger.refresh(), 600);

      // footer reveal
      gsap.from("[data-footer-big]", {
        yPercent: 40, opacity: 0, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: "[data-footer]", start: "top 85%" },
      });

      // horizontal pinned (desktop only)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const section = horizontalRef.current;
        if (!section) return;
        const track = section.querySelector<HTMLElement>("[data-h-track]");
        if (!track) return;
        const getScroll = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -getScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1.2,
            end: () => `+=${getScroll()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      // nav hide on scroll
      let lastY = window.scrollY;
      ScrollTrigger.create({
        onUpdate: (self) => {
          const curr = self.scroll();
          const nav = document.querySelector<HTMLElement>("[data-nav]");
          if (!nav) return;
          if (curr > lastY && curr > 120) gsap.to(nav, { yPercent: -100, duration: 0.45, ease: "power3.out" });
          else gsap.to(nav, { yPercent: 0, duration: 0.5, ease: "power3.out" });
          lastY = curr;
          // progress
          const prog = curr / (document.documentElement.scrollHeight - window.innerHeight);
          gsap.set("[data-progress]", { scaleX: prog });
        },
      });

      // magnetic buttons
      const magnets = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      magnets.forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(el, { x: x * 0.22, y: y * 0.28, duration: 0.4, ease: "power3.out" });
        };
        const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
        el.addEventListener("mousemove", onMove as any);
        el.addEventListener("mouseleave", onLeave);
      });
    });

    return () => ctx.revert();
  }, [loading]);

  // logo chromatic mouse move
  useEffect(() => {
    if (loading) return;
    const hero = heroRef.current;
    const logo = logoRef.current;
    if (!hero || !logo) return;
    const mag = hero.querySelectorAll<HTMLElement>("[data-chroma]");
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(mag[0], { x: nx * -8, y: ny * -6, duration: 0.6, ease: "power3.out" });
      gsap.to(mag[1], { x: nx * 8, y: ny * 6, duration: 0.6, ease: "power3.out" });
      gsap.to(logo, { rotationY: nx * 6, rotationX: ny * -4, duration: 0.8, ease: "power3.out" });
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, [loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    const fd = new FormData(formRef.current);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    const isGithubPages = typeof window !== "undefined" && window.location.hostname.includes("github.io");
    // On GitHub Pages (static) there is no API route — fallback to mailto
    if (isGithubPages) {
      const subject = payload.subject || `Contacto desde portfolio — ${payload.name}`;
      const body = `Nombre: ${payload.name}\nEmail: ${payload.email}\nEmpresa: ${payload.company || "-"}\nPresupuesto: ${payload.budget || "-"}\nTimeline: ${payload.timeline || "-"}\n\nMensaje:\n${payload.message}`;
      window.location.href = `mailto:choskyjimenez@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFormState("success");
      setFormMsg("Estás en GitHub Pages (sitio estático). Se abrió tu cliente de correo para enviar a choskyjimenez@outlook.com — también puedes copiar los datos y escribir directo.");
      setTimeout(() => setFormState("idle"), 8000);
      return;
    }
    setFormState("sending");
    try {
      const res = await fetch(withBase("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setFormState("success");
      setFormMsg(data.simulated ? "¡Mensaje recibido! (modo demo: revisa la consola del server — se enviará a choskyjimenez@outlook.com cuando configures SMTP)" : "¡Mensaje enviado! Te respondo en < 24h.");
      formRef.current.reset();
      setTimeout(() => setFormState("idle"), 6000);
    } catch (err: any) {
      // Fallback to mailto on any network failure (e.g. static Pages)
      const subject = payload.subject || `Contacto desde portfolio — ${payload.name}`;
      const body = `Nombre: ${payload.name}\nEmail: ${payload.email}\nEmpresa: ${payload.company || "-"}\nPresupuesto: ${payload.budget || "-"}\nTimeline: ${payload.timeline || "-"}\n\nMensaje:\n${payload.message}`;
      if (isGithubPages || err?.message?.includes("Failed to fetch") || err?.message?.includes("404")) {
        window.location.href = `mailto:choskyjimenez@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setFormState("success");
        setFormMsg("No se pudo conectar al servidor — se abrió tu cliente de correo como respaldo. Escríbeme directo a choskyjimenez@outlook.com");
        setTimeout(() => setFormState("idle"), 8000);
        return;
      }
      setFormState("error");
      setFormMsg(err.message || "No se pudo enviar. Escríbeme a choskyjimenez@outlook.com");
    }
  };

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      {loading && <Preloader onDone={() => setLoading(false)} />}

      {/* progress */}
      <div data-progress className="fixed top-0 left-0 h-[2px] w-full bg-[#F80080] z-[70] origin-left scale-x-0 will-change-transform" />

      {/* NAV */}
      <nav
        data-nav
        className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] backdrop-blur-[14px] bg-[#0C0C11]/70"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-[64px] md:h-[76px] flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <img src={withBase("/simbolo.png")} alt="Chosky símbolo" className="w-9 h-9 object-contain opacity-90 group-hover:opacity-100 transition" />
            <span className="font-(--font-syne) font-extrabold tracking-[-0.03em] text-[18px] md:text-[20px]">CHOSKY<span className="text-[#F80080]">21</span></span>
            <span className="hidden md:inline-flex ml-2 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] tracking-[0.18em]">GUADALAJARA • EST 2007</span>
          </a>
          <div className="hidden lg:flex items-center gap-8 font-mono text-[11px] tracking-[0.18em] text-white/70">
            <a href="#manifesto" className="hover:text-white transition">MANIFIESTO</a>
            <a href="#work" className="hover:text-white transition">WORK</a>
            <a href="#skills" className="hover:text-white transition">SKILLS</a>
            <a href="#contact" className="hover:text-white transition">CONTACTO</a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              data-magnetic
              className="hidden md:inline-flex items-center gap-2 h-9 px-5 rounded-full bg-[#F80080] text-white font-mono text-[11px] tracking-[0.16em] font-semibold hover:bg-[#ff1a8f] transition"
            >
              HABLEMOS <span className="text-white/80 grid place-items-center"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 12h10M13 7l5 5-5 5"/></svg></span>
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 rounded-full bg-white/10 border border-white/10 grid place-items-center">
              <span className="w-4 h-[2px] bg-white block relative before:content-[''] before:absolute before:w-4 before:h-[2px] before:bg-white before:-top-1.5 after:content-[''] after:absolute after:w-4 after:h-[2px] after:bg-white after:top-1.5" />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0C0C11] px-6 py-6 flex flex-col gap-4 font-mono text-sm tracking-widest">
            <a onClick={() => setMenuOpen(false)} href="#manifesto">MANIFIESTO</a>
            <a onClick={() => setMenuOpen(false)} href="#work">WORK</a>
            <a onClick={() => setMenuOpen(false)} href="#skills">SKILLS</a>
            <a onClick={() => setMenuOpen(false)} href="#contact">CONTACTO</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex flex-col overflow-hidden bg-[#0C0C11] pt-[64px] md:pt-[76px]">
        {/* video backdrop that holds logo */}
        <div className="absolute inset-0">
          <video
            data-hero-video
            autoPlay
            loop
            muted
            playsInline
            poster={withBase("/wallpaper.png")}
            className="absolute inset-0 w-full h-full object-cover opacity-[0.58]"
          >
            <source src={withBase("/landing_video.mp4")} type="video/mp4" />
          </video>
          {/* brand gradient overlays to preserve dark dominance + ensure headline contrast ≥4.5:1 */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(12,12,17,0.20) 0%, rgba(12,12,17,0.45) 38%, rgba(12,12,17,0.78) 68%, #0C0C11 100%)" }} />
          <div className="absolute inset-0 opacity-55" style={{ background: "radial-gradient(900px 600px at 20% 10%, rgba(248,0,128,0.14), transparent 60%), radial-gradient(800px 500px at 90% 85%, rgba(0,160,248,0.10), transparent 60%), radial-gradient(700px 500px at 50% 50%, rgba(34,10,64,0.45), transparent 70%)" }} />
          <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#0C0C11] via-[#0C0C11]/70 to-transparent pointer-events-none" />
          <div className="absolute inset-0 noise opacity-[0.18] pointer-events-none" />
        </div>

        {/* three particles */}
        <ThreeParticles className="absolute inset-0 pointer-events-none opacity-60" />

        {/* giant outline ghost */}
        <div
          data-hero-ghost
          aria-hidden
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none"
        >
          <span className="font-(--font-syne) font-black leading-none tracking-[-0.03em] text-[20vw] md:text-[17vw] lg:text-[15vw] text-transparent [-webkit-text-stroke:1.2px_rgba(251,247,252,0.09)]">CHOSKY</span>
          <span className="font-(--font-syne) font-black leading-none tracking-[-0.03em] text-[42vw] md:text-[32vw] lg:text-[26vw] -mt-[6vw] text-transparent [-webkit-text-stroke:1px_rgba(248,0,128,0.07)] opacity-60">21</span>
        </div>

        {/* kicker top */}
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-10 pt-6 md:pt-10 flex flex-wrap gap-3 items-center justify-between">
          <div data-hero-kicker className="flex items-center gap-2 md:gap-3 font-mono text-[10px] md:text-[11px] tracking-[0.22em] text-white/70 overflow-hidden">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F038] shadow-[0_0_10px_#00F038] animate-pulse" /> DISPONIBLE PARA PROYECTOS
            </span>
            <span className="w-px h-3 bg-white/15 hidden md:block" />
            <span className="hidden md:inline">GUADALAJARA — REMOTO GLOBAL</span>
            <span className="w-px h-3 bg-white/15 hidden md:block" />
            <span className="hidden md:inline">10+ AÑOS • BRANDING • MOTION • VIDEO</span>
          </div>
          <div className="hidden md:flex items-center gap-6 font-mono text-[10px] tracking-[0.18em] text-white/50">
            <span>33 2444 9875</span>
            <span className="w-px h-3 bg-white/15" />
            <span>choskyjimenez@outlook.com</span>
          </div>
        </div>

        {/* center logo container that video sustains */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 md:px-10 py-8 md:py-10">
          {/* remotion mini player decorative */}
          <div className="absolute top-4 right-6 lg:right-8 hidden lg:block opacity-90">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-xl w-[240px] shadow-[0_16px_48px_rgba(0,0,0,0.55)]">
              <Player acknowledgeRemotionLicense component={ChoskyComposition} durationInFrames={90} fps={30} compositionWidth={480} compositionHeight={240} loop autoPlay style={{ width: "100%", height: 112 }} />
              <div className="px-3.5 py-2.5 flex items-center justify-between bg-[#F80080] text-white">
                <span className="font-mono text-[9px] tracking-[0.2em]">REMOTION • REEL 2026</span>
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          <div ref={logoRef} data-hero-logo className="relative flex flex-col items-center gap-6 md:gap-8" style={{ perspective: 800 }}>
            {/* chromatic layers */}
            <div className="relative">
              <img data-chroma src={withBase("/chosky-logo.png")} alt="" aria-hidden className="absolute inset-0 w-[300px] md:w-[520px] lg:w-[560px] object-contain opacity-40 mix-blend-screen" style={{ filter: "hue-rotate(300deg) brightness(1.2)", transform: "translate(-3px, -2px)" }} />
              <img data-chroma src={withBase("/chosky-logo.png")} alt="" aria-hidden className="absolute inset-0 w-[300px] md:w-[520px] lg:w-[560px] object-contain opacity-40 mix-blend-screen" style={{ filter: "hue-rotate(180deg) brightness(1.2)", transform: "translate(3px, 2px)" }} />
              <img
                src={withBase("/chosky-logo.png")}
                alt="Chosky 21 — Oscar Jiménez Bautista"
                width={560}
                height={320}
                className="relative w-[300px] md:w-[520px] lg:w-[560px] object-contain select-none"
                style={{ filter: "drop-shadow(0 0 32px rgba(248,0,128,0.45)) drop-shadow(0 0 64px rgba(0,160,248,0.25))" }}
              />
              {/* glow aura */}
              <div className="absolute -inset-10 bg-gradient-to-b from-[#F80080]/10 via-transparent to-[#00A0F8]/10 blur-3xl -z-10 rounded-full pointer-events-none" />
            </div>

            <div data-hero-sub className="flex flex-col items-center gap-4 text-center max-w-[760px]">
              <p className="font-(--font-syne) font-semibold text-[18px] md:text-[24px] lg:text-[28px] leading-[1.1] tracking-[-0.03em] text-white text-balance">
                Diseñador Multimedia que convierte ideas en{" "}
                <span className="text-[#F80080]">culturas visuales</span> que venden, conectan y permanecen.
              </p>
              <p className="font-(--font-space) text-[14px] md:text-[15px] leading-relaxed text-white/65 max-w-[640px] text-balance">
                Branding, motion graphics, edición de video, fotografía y marketing digital. De Guadalajara para marcas que exigen oficio, velocidad y dirección creativa.
              </p>
            </div>

            <div data-hero-ctas className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-2">
              <a
                href="#work"
                data-magnetic
                className="group inline-flex items-center gap-3 h-[48px] md:h-[52px] px-7 md:px-8 rounded-full bg-[#F80080] text-white font-mono text-[12px] md:text-[13px] tracking-[0.14em] font-bold hover:bg-[#ff1d8d] transition will-change-transform shadow-[0_8px_24px_rgba(248,0,128,0.35)]"
              >
                VER PROYECTOS <span className="w-7 h-7 rounded-full bg-white text-[#F80080] grid place-items-center group-hover:translate-x-0.5 transition"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H8m9 0v9"/></svg></span>
              </a>
              <a
                href="#contact"
                data-magnetic
                className="inline-flex items-center gap-2 h-[48px] md:h-[52px] px-7 md:px-8 rounded-full bg-white/10 backdrop-blur border border-white/15 text-white font-mono text-[12px] tracking-[0.14em] font-semibold hover:bg-white hover:text-black transition will-change-transform"
              >
                CONTRATAR — 33 2444 9875
              </a>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-white/45 mt-1">
              <span className="w-8 h-px bg-white/20" /> SCROLL PARA EXPLORAR <span className="w-8 h-px bg-white/20" />
            </div>
          </div>
        </div>

        {/* bottom ticker */}
        <div className="relative z-10 border-y border-white/[0.07] bg-[#0C0C11]/80 backdrop-blur">
          <div className="overflow-hidden py-3 flex">
            <div className="marquee flex shrink-0 items-center gap-6 md:gap-10 font-mono text-[11px] md:text-[13px] tracking-[0.22em] text-white/75 whitespace-nowrap pr-10">
              <span>BRANDING</span> <span className="w-1 h-1 rounded-full bg-[#F80080]" /> <span>MOTION GRAPHICS</span> <span className="w-1 h-1 rounded-full bg-[#00A0F8]" /> <span>EDICIÓN DE VIDEO</span> <span className="w-1 h-1 rounded-full bg-white/40" /> <span>FOTOGRAFÍA PUBLICITARIA</span> <span className="w-1 h-1 rounded-full bg-[#F80080]" /> <span>MARKETING DIGITAL</span> <span className="w-1 h-1 rounded-full bg-[#00A0F8]" /> <span>IDENTIDAD CORPORATIVA</span> <span className="w-1 h-1 rounded-full bg-white/40" /> <span>CONTENIDO PARA REDES</span>
              <span>BRANDING</span> <span className="w-1 h-1 rounded-full bg-[#F80080]" /> <span>MOTION GRAPHICS</span> <span className="w-1 h-1 rounded-full bg-[#00A0F8]" /> <span>EDICIÓN DE VIDEO</span> <span className="w-1 h-1 rounded-full bg-white/40" /> <span>FOTOGRAFÍA PUBLICITARIA</span> <span className="w-1 h-1 rounded-full bg-[#F80080]" /> <span>MARKETING DIGITAL</span> <span className="w-1 h-1 rounded-full bg-[#00A0F8]" /> <span>IDENTIDAD CORPORATIVA</span> <span className="w-1 h-1 rounded-full bg-white/40" /> <span>CONTENIDO PARA REDES</span>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" data-manifesto className="relative bg-[#0C0C11] border-t border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-28">
          <div className="grid lg:grid-cols-[1.05fr_1.45fr] gap-10 md:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div data-manifesto-number className="flex items-baseline gap-4">
                <span className="font-(--font-syne) font-black text-[96px] md:text-[140px] leading-[0.85] tracking-[-0.03em] text-white">10</span>
                <span className="font-(--font-syne) font-black text-[48px] md:text-[64px] leading-none text-[#F80080] -ml-1">+</span>
              </div>
              <h2 className="font-(--font-syne) font-bold text-[22px] md:text-[28px] leading-[1.05] tracking-[-0.03em] text-white mt-2">
                AÑOS <br /> <span className="text-white/50">CREANDO</span> CULTURAS <br /> VISUALES
              </h2>
              <div className="mt-8 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.14em]">
                <span className="px-3 py-1.5 rounded-full bg-white text-black font-semibold">GUADALAJARA</span>
                <span className="px-3 py-1.5 rounded-full border border-white/15 text-white/70">REMOTO GLOBAL</span>
                <span className="px-3 py-1.5 rounded-full border border-white/15 text-white/70">DISPONIBLE Q4 2026</span>
              </div>
              <div className="mt-10 hidden lg:block">
                <img src={withBase("/wallpaper.png")} alt="" className="w-full h-[220px] object-cover rounded-2xl opacity-40 border border-white/10" />
                <p className="font-mono text-[10px] tracking-[0.18em] text-white/30 mt-3">CHOSKY WALLPAPER — DARK NEON SYSTEM</p>
              </div>
            </div>

            <div data-manifesto-text className="space-y-10">
              <div>
                <h2 className="font-(--font-syne) font-bold text-[32px] md:text-[44px] leading-[0.95] tracking-[-0.03em] text-white text-balance">
                  No hago “diseños bonitos”. <br />
                  <span className="text-white/50">Construyo sistemas que</span> <span className="text-[#00A0F8]">venden.</span>
                </h2>
                <p className="mt-6 text-[16px] md:text-[17px] leading-7 text-white/65 max-w-[640px]">
                  Soy <strong className="text-white font-semibold">Oscar Jiménez Bautista — Chosky 21</strong>, Diseñador Multimedia con base en Guadalajara.
                  Maestría en Diseño Multimedia (UNITEC 2021–2023) y Licenciatura en Diseño, Animación y Arte Digital (2017–2020). Más de una década moviéndome entre
                  branding, producción audiovisual, motion, fotografía y marketing digital.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.07] p-6 backdrop-blur">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#F80080]">LO QUE HAGO</p>
                  <ul className="mt-4 space-y-2.5 font-(--font-space) text-[14px] leading-6 text-white/75">
                    <li className="flex gap-2"><span className="text-[#F80080]">—</span> Identidad visual y sistemas de marca</li>
                    <li className="flex gap-2"><span className="text-[#F80080]">—</span> Motion graphics & edición de video</li>
                    <li className="flex gap-2"><span className="text-[#F80080]">—</span> Fotografía de producto & dirección</li>
                    <li className="flex gap-2"><span className="text-[#F80080]">—</span> Campañas & contenido para redes</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#F80080] to-[#6B0A3C] p-6 text-white">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-white/80">PARA QUIÉN</p>
                  <p className="mt-3 font-(--font-syne) font-bold text-[18px] leading-tight">Ventas & Reclutadores que buscan un perfil híbrido que entregue — no que prometa.</p>
                  <p className="mt-3 text-[13px] leading-6 text-white/85">Estrategia + ejecución. De la idea al post, del feed al punto de venta. Un solo responsable.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-3 rounded-full bg-white text-black flex items-center gap-3 shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                  <span className="w-8 h-8 rounded-full bg-[#0C0C11] text-white grid place-items-center"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M12 3l3 2v4l-3 2-3-2V5z"/><path d="M12 7v13M8 10l4 3 4-3"/></svg></span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] leading-none">MAESTRÍA</p>
                    <p className="font-semibold text-[13px] leading-none mt-1">Diseño Multimedia — UNITEC GDL</p>
                  </div>
                </div>
                <div className="px-4 py-3 rounded-full border border-white/15 bg-white/5 backdrop-blur flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white text-black grid place-items-center"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M12 3l7 4v5l-7 6-7-6V7z"/><path d="M9 12l3 3 3-3"/></svg></span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] leading-none text-white/60">LICENCIATURA</p>
                    <p className="font-semibold text-[13px] leading-none mt-1 text-white">Diseño, Animación y Arte Digital</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap gap-8">
                <div>
                  <p className="font-(--font-syne) font-black text-[30px] leading-none text-white">150+</p>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-white/50">CAMPAÑAS ENTREGADAS</p>
                </div>
                <div>
                  <p className="font-(--font-syne) font-black text-[30px] leading-none text-white">5</p>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-white/50">VERTICALES DOMINADOS</p>
                </div>
                <div>
                  <p className="font-(--font-syne) font-black text-[30px] leading-none text-white">24/7</p>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-white/50">MENTALIDAD DE ENTREGA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK — pinned horizontal */}
      <section id="work" ref={horizontalRef} className="relative bg-[#0C0C11] border-t border-white/[0.06] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-10 md:pt-16 flex items-end justify-between gap-6">
          <div>
            <h2 className="font-(--font-syne) font-black text-[36px] md:text-[56px] leading-[0.9] tracking-[-0.03em] text-white">
              Marcas que <span className="text-white/50">confiaron</span> <br /> el relato visual.
            </h2>
            <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">Experiencia 2007—2025 • 5 etapas</p>
          </div>
          <p className="hidden md:block max-w-[360px] font-(--font-space) text-[14px] leading-6 text-white/55 text-right">
            Desliza horizontal (desktop) o vertical (mobile) para recorrer 17 años de producción continua. Cada etapa, un músculo distinto.
          </p>
        </div>

        {/* horizontal track */}
        <div data-h-track className="flex gap-6 px-6 md:px-10 mt-10 md:mt-12 pb-10 md:pb-16 will-change-transform lg:w-max">
          {EXPERIENCE.map((job, i) => (
            <article
              key={job.company}
              className="group relative shrink-0 w-[86vw] md:w-[520px] lg:w-[560px] rounded-[16px] overflow-hidden bg-[#14141c] border border-white/[0.07] shadow-[0_12px_40px_rgba(0,0,0,0.45),0_4px_12px_rgba(0,0,0,0.35)] flex flex-col"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${job.accent} opacity-60 pointer-events-none`} />
              <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "22px 22px" }} />
              <div className="relative p-7 md:p-8 flex flex-col h-full">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-black font-mono text-[10px] tracking-[0.16em] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: job.color }} /> {job.year}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/40">0{i + 1} / 05</span>
                </div>

                <div className="mt-6 w-[120px] h-[64px] rounded-xl bg-white p-3 border border-black/5 overflow-hidden">
                  <img src={withBase(job.logo)} alt={job.company} className="w-full h-full object-contain" />
                </div>

                <h3 className="mt-6 font-(--font-syne) font-extrabold text-[28px] md:text-[30px] leading-[0.9] tracking-[-0.03em] text-white">
                  {job.company}
                </h3>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#F80080] mt-1">{job.subtitle}</p>
                <p className="font-(--font-syne) font-semibold text-[13px] tracking-[0.12em] text-white/80 mt-3">{job.role}</p>
                <p className="mt-4 font-(--font-space) text-[14px] leading-6 text-white/60">{job.desc}</p>
              </div>
            </article>
          ))}
          {/* CTA card */}
          <div className="shrink-0 w-[86vw] md:w-[420px] rounded-[16px] bg-[#F80080] p-8 flex flex-col justify-between text-white shadow-[0_16px_48px_rgba(248,0,128,0.28)]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-white/80">SIGUIENTE CAPÍTULO</p>
              <h3 className="mt-3 font-(--font-syne) font-black text-[32px] leading-[0.9] tracking-[-0.03em]">¿Tu marca aquí?</h3>
              <p className="mt-4 text-[14px] leading-6 text-white/85">Si buscas un perfil que resuelva branding + motion + video sin terceras manos — hablemos.</p>
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center justify-center h-12 rounded-full bg-white text-black font-mono text-[12px] tracking-[0.16em] font-bold gap-2">
              AGENDAR LLAMADA <span className="w-6 h-6 rounded-full bg-black text-white grid place-items-center"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H8m9 0v9"/></svg></span>
            </a>
          </div>
        </div>

        <div className="lg:hidden px-6 py-2 font-mono text-[11px] tracking-[0.18em] text-white/30 text-center">↔ Desliza para ver toda la trayectoria ↔</div>
      </section>

      {/* SKILLS */}
      <section id="skills" data-skills className="relative bg-[#0C0C11] border-t border-white/[0.06] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <h2 className="font-(--font-syne) font-black text-[36px] md:text-[52px] leading-[0.9] tracking-[-0.03em] text-white">
                Herramientas con <span className="text-white/40">oficio.</span>
              </h2>
              <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">Arsenal probado en producción real</p>
            </div>
            <p className="max-w-[420px] font-(--font-space) text-[14px] leading-6 text-white/55">
              No colecciono logos de software. Domino un stack corto, letal y probado en producción real. Cada herramienta tiene un porqué.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
            {SKILLS.map((s, idx) => {
              const span = idx < 2 ? "md:col-span-6" : idx < 6 ? "md:col-span-6 lg:col-span-3" : "md:col-span-6 lg:col-span-3";
              const featured = idx < 2 ? "min-h-[210px] bg-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.35)]" : "min-h-[184px] bg-white/[0.04]";
              return (
                <div
                  key={s.name}
                  data-skill-card
                  className={`group relative rounded-[16px] border border-white/[0.07] p-6 flex flex-col hover:bg-white/[0.07] hover:border-white/15 transition overflow-hidden backdrop-blur ${span} ${featured}`}
                  style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.32), 0 2px 8px rgba(0,0,0,0.28)" }}
                >
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br from-[#F80080]/18 to-[#00A0F8]/18 blur-2xl opacity-0 group-hover:opacity-100 transition" />
                  <div className="flex items-start justify-between">
                    <span className="w-10 h-10 rounded-xl bg-white text-black grid place-items-center shadow-[0_4px_12px_rgba(0,0,0,0.2)]"><SkillIcon kind={s.icon} /></span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F80080]/10 border border-[#F80080]/15 text-[#F80080] font-mono text-[10px] tracking-[0.14em]">{s.level}</span>
                  </div>
                  <h3 className="mt-5 font-(--font-syne) font-bold text-[16px] leading-tight tracking-[-0.02em] text-white">{s.name}</h3>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-white/50 mt-1">{s.cat}</p>
                  <div className="mt-auto pt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-white/40">
                    <span className="w-6 h-px bg-white/15 group-hover:w-10 transition-all" /> DOMINADO
                  </div>
                </div>
              );
            })}
          </div>

          {/* extra bar: education + tools */}
          <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-4">
            <div className="rounded-[16px] bg-gradient-to-br from-[#220A40] via-[#6B0A3C] to-[#0C0C11] border border-white/10 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <div className="shrink-0">
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/60">FORMACIÓN</p>
                <p className="font-(--font-syne) font-black text-[22px] leading-none tracking-[-0.03em] text-white mt-2">UNITEC Guadalajara</p>
                <p className="font-mono text-[12px] text-white/70 mt-1">Maestría & Licenciatura • 2017—2023</p>
              </div>
              <div className="h-px md:h-16 w-full md:w-px bg-white/15" />
              <p className="font-(--font-space) text-[13px] leading-6 text-white/70">Base académica sólida + 10 años de calle. Teoría que se vuelve entrega. Sin humo.</p>
            </div>
            <div className="rounded-[16px] bg-white text-black p-6 flex items-center justify-between gap-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-black/50">STACK COMPLETO</p>
                <p className="font-(--font-syne) font-bold text-[18px] leading-tight tracking-[-0.02em]">Ps • Ai • Ae • Pr • Camtasia</p>
                <p className="font-mono text-[11px] text-black/60 mt-1">+ Branding, Community, Foto</p>
              </div>
              <span className="w-12 h-12 rounded-full bg-[#F80080] text-white grid place-items-center text-xl shrink-0 shadow-[0_4px_12px_rgba(248,0,128,0.35)]">↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS MARQUEE */}
      <section className="relative bg-[#0C0C11] border-y border-white/[0.06] py-10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-(--font-syne) font-bold text-[18px] tracking-[-0.02em] text-white">Marcas que ya confiaron en el sistema Chosky.</h2>
            <p className="font-mono text-[11px] tracking-[0.16em] text-white/40 mt-1 uppercase">Colaboraciones 2007—2025 • Tratamiento monocromo respetando marca original</p>
          </div>
        </div>

        <div className="relative">
          <div className="flex overflow-hidden border-y border-white/[0.06] bg-white/[0.02]">
            <div className="marquee flex items-center gap-12 md:gap-16 py-6 px-6 shrink-0">
              {[
                { src: "/logos/canica.png", w: 120 },
                { src: "/logos/casa-bariachi.png", w: 160 },
                { src: "/logos/golstats-icon.png", w: 64 },
                { src: "/logos/industrial-jimenez.png", w: 140 },
                { src: "/logos/sonoras-meat.svg", w: 160 },
                { src: "/logos/unitec.png", w: 110 },
              ]
                .concat([
                  { src: "/logos/canica.png", w: 120 },
                  { src: "/logos/casa-bariachi.png", w: 160 },
                  { src: "/logos/golstats-icon.png", w: 64 },
                  { src: "/logos/industrial-jimenez.png", w: 140 },
                  { src: "/logos/sonoras-meat.svg", w: 160 },
                  { src: "/logos/unitec.png", w: 110 },
                ])
                .map((l, i) => (
                  <div key={i} className="shrink-0 h-[42px] flex items-center justify-center opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition">
                    <img src={withBase(l.src)} alt="" className="h-full w-auto object-contain max-w-[160px]" style={{ filter: "brightness(0) invert(1)" }} />
                  </div>
                ))}
            </div>
            <div aria-hidden className="marquee flex items-center gap-12 md:gap-16 py-6 px-6 shrink-0">
              {[
                { src: "/logos/canica.png", w: 120 },
                { src: "/logos/casa-bariachi.png", w: 160 },
                { src: "/logos/golstats-icon.png", w: 64 },
                { src: "/logos/industrial-jimenez.png", w: 140 },
                { src: "/logos/sonoras-meat.svg", w: 160 },
                { src: "/logos/unitec.png", w: 110 },
              ]
                .concat([
                  { src: "/logos/canica.png", w: 120 },
                  { src: "/logos/casa-bariachi.png", w: 160 },
                  { src: "/logos/golstats-icon.png", w: 64 },
                  { src: "/logos/industrial-jimenez.png", w: 140 },
                  { src: "/logos/sonoras-meat.svg", w: 160 },
                  { src: "/logos/unitec.png", w: 110 },
                ])
                .map((l, i) => (
                  <div key={`2-${i}`} className="shrink-0 h-[42px] flex items-center justify-center opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition">
                    <img src={withBase(l.src)} alt="" className="h-full w-auto object-contain max-w-[160px]" style={{ filter: "brightness(0) invert(1)" }} />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative bg-[#0C0C11] py-16 md:py-24 border-t border-white/[0.06]">
        <div className="absolute inset-0 pointer-events-none opacity-30" style={{ background: "radial-gradient(800px 600px at 80% 0%, rgba(248,0,128,0.12), transparent 60%), radial-gradient(700px 500px at 10% 100%, rgba(0,160,248,0.08), transparent 60%)" }} />
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 md:gap-12 items-start">
            <div>
              <h2 className="font-(--font-syne) font-black text-[40px] md:text-[64px] leading-[0.85] tracking-[-0.03em] text-white">
                Hagamos <br /> que <span className="text-[#F80080]">suceda.</span>
              </h2>
              <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">Contacto directo • Respuesta &lt; 24h</p>
              <p className="mt-6 font-(--font-space) text-[15px] leading-7 text-white/60 max-w-[520px]">
                Para ventas y reclutadores: respuesta en &lt; 24h. Cuéntame objetivo, presupuesto y timeline. Te propongo ruta clara, entregables y tiempos reales. Sin rodeos.
              </p>

              <div className="mt-8 grid gap-4">
                <a href="mailto:choskyjimenez@outlook.com" className="group flex items-center gap-4 p-4 rounded-2xl bg-white text-black hover:bg-[#FBF7FC] transition shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
                  <span className="w-12 h-12 rounded-full bg-[#0C0C11] text-white grid place-items-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.2)]"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M4 6.5l8 5.5 8-5.5"/><rect x="3" y="5" width="18" height="14" rx="2"/></svg></span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-black/50">EMAIL DIRECTO</p>
                    <p className="font-(--font-syne) font-bold text-[15px] tracking-[-0.02em] truncate">choskyjimenez@outlook.com</p>
                  </div>
                  <span className="ml-auto w-8 h-8 rounded-full border border-black/15 grid place-items-center group-hover:bg-black group-hover:text-white transition"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H8m9 0v9"/></svg></span>
                </a>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a href="tel:+523324449875" className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur hover:bg-white/[0.09] transition shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                    <span className="w-10 h-10 rounded-full bg-[#00A0F8] text-white grid place-items-center shadow-[0_4px_12px_rgba(0,160,248,0.35)]"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M6.5 3.5l3 2-2 3c1.5 2.8 3.7 5 6.5 6.5l3-2 2 3-1.5 3.5c-1 .4-2.2.5-3.5.2-3.6-.8-7-3.5-8.8-7.2-.7-1.5-.9-3-.5-4.2z"/></svg></span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-white/50">TELÉFONO</p>
                      <p className="font-semibold text-white text-[14px]">33 2444 9875</p>
                    </div>
                  </a>
                  <a href="https://instagram.com/choskyoficial" target="_blank" className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur hover:bg-white/[0.09] transition shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                    <span className="w-10 h-10 rounded-full bg-[#F80080] text-white grid place-items-center shadow-[0_4px_12px_rgba(248,0,128,0.35)]"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-white/50">INSTAGRAM</p>
                      <p className="font-semibold text-white text-[14px]">@choskyoficial</p>
                    </div>
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px] tracking-[0.14em] text-white/40">
                  <span className="px-3 py-1.5 rounded-full border border-white/10">Guadalajara, Jalisco — México</span>
                  <span className="px-3 py-1.5 rounded-full border border-white/10">Remoto Global</span>
                  <span className="px-3 py-1.5 rounded-full bg-[#00A0F8] text-black font-semibold">Respuesta &lt; 24h</span>
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative rounded-[16px] bg-white p-6 md:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.5),0_8px_24px_rgba(0,0,0,0.22)] overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#F80080] via-[#880B4C] to-[#00A0F8]" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-(--font-syne) font-black text-[20px] tracking-[-0.02em] text-black">Cuéntame tu proyecto</h3>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-black/50 mt-1">Formulario directo a choskyjimenez@outlook.com</p>
                </div>
                <span className="hidden md:inline-flex px-3 py-1 rounded-full bg-black text-white font-mono text-[10px] tracking-[0.16em]">Q4 2026</span>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">NOMBRE *</span>
                    <input name="name" required placeholder="Ej. Ana — Marketing Sonoras" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black placeholder:text-black/30 focus:outline-none focus:border-[#F80080] focus:ring-4 focus:ring-[#F80080]/10 transition" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">EMAIL *</span>
                    <input name="email" type="email" required placeholder="ana@empresa.com" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black placeholder:text-black/30 focus:outline-none focus:border-[#F80080] focus:ring-4 focus:ring-[#F80080]/10 transition" />
                  </label>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">EMPRESA</span>
                    <input name="company" placeholder="Empresa / Marca" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black placeholder:text-black/30 focus:outline-none focus:border-[#F80080] focus:ring-4 focus:ring-[#F80080]/10 transition" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">PRESUPUESTO</span>
                    <select name="budget" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black focus:outline-none focus:border-[#F80080] transition">
                      <option value="">Selecciona rango</option>
                      <option>3k — 8k MXN</option>
                      <option>8k — 20k MXN</option>
                      <option>20k — 50k MXN</option>
                      <option>50k+ MXN</option>
                      <option>A convenir (reclutamiento)</option>
                    </select>
                  </label>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">TIMELINE</span>
                    <select name="timeline" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black focus:outline-none focus:border-[#F80080] transition">
                      <option value="">¿Cuándo?</option>
                      <option>Urgente — esta semana</option>
                      <option>2 — 4 semanas</option>
                      <option>1 — 3 meses</option>
                      <option>Exploratorio</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">ASUNTO</span>
                    <input name="subject" placeholder="Ej. Rebranding + video campaña" className="h-11 rounded-xl border border-black/10 bg-white px-4 text-[14px] text-black placeholder:text-black/30 focus:outline-none focus:border-[#F80080] focus:ring-4 focus:ring-[#F80080]/10 transition" />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-black/60">MENSAJE *</span>
                  <textarea name="message" required rows={4} placeholder="Cuéntame objetivo, entregables esperados, referencias y cualquier constraint clave..." className="rounded-xl border border-black/10 bg-white px-4 py-3 text-[14px] leading-6 text-black placeholder:text-black/30 focus:outline-none focus:border-[#F80080] focus:ring-4 focus:ring-[#F80080]/10 transition resize-none" />
                </label>

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="mt-2 inline-flex items-center justify-center gap-2 h-[52px] rounded-full bg-[#F80080] text-white font-mono text-[13px] tracking-[0.16em] font-bold hover:bg-[#ff1a8f] disabled:opacity-60 disabled:cursor-not-allowed transition shadow-[0_8px_20px_rgba(248,0,128,0.32)]"
                >
                  {formState === "sending" ? "ENVIANDO..." : <span className="inline-flex items-center gap-2">ENVIAR MENSAJE <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 12h14M15 7l5 5-5 5"/></svg></span>}
                </button>

                {formState !== "idle" && (
                  <div className={`rounded-xl px-4 py-3 text-[13px] leading-6 border ${formState === "success" ? "bg-green-50 border-green-200 text-green-800" : formState === "error" ? "bg-red-50 border-red-200 text-red-800" : "bg-black/5 border-black/10 text-black/60"}`}>
                    {formMsg}
                  </div>
                )}
                <p className="font-mono text-[10px] tracking-[0.12em] text-black/40 text-center">Al enviar aceptas ser contactado a tu email. Datos enviados a choskyjimenez@outlook.com</p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer data-footer className="relative bg-[#08080b] border-t border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(900px 600px at 50% 0%, rgba(248,0,128,0.10), transparent 60%), radial-gradient(700px 500px at 90% 100%, rgba(0,160,248,0.08), transparent 60%)" }} />
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-16">
          <div className="flex flex-wrap gap-8 justify-between items-start">
            <div className="max-w-[520px]">
              <div className="flex items-center gap-3">
                <img src={withBase("/simbolo.png")} alt="" className="w-10 h-10 object-contain" />
                <span className="font-(--font-syne) font-black text-[20px] tracking-[-0.03em] text-white">CHOSKY<span className="text-[#F80080]">21</span></span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[10px] tracking-[0.16em] text-white/60">© 2026</span>
              </div>
              <p className="mt-4 font-(--font-space) text-[14px] leading-6 text-white/55">
                Oscar Jiménez Bautista — Diseñador Multimedia. Guadalajara, Jalisco. Branding, motion, video y marketing digital con 10+ años de producción real.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] tracking-[0.14em] text-white/50">
                <a href="mailto:choskyjimenez@outlook.com" className="hover:text-white transition">choskyjimenez@outlook.com</a>
                <span>•</span>
                <a href="tel:+523324449875" className="hover:text-white transition">33 2444 9875</a>
                <span>•</span>
                <a href="https://instagram.com/choskyoficial" target="_blank" className="hover:text-[#F80080] transition">@choskyoficial</a>
              </div>
            </div>
            <div className="flex gap-10 font-mono text-[12px] tracking-[0.16em] text-white/60">
              <div className="flex flex-col gap-2">
                <p className="text-white font-semibold">NAVEGACIÓN</p>
                <a href="#manifesto" className="hover:text-white">Manifiesto</a>
                <a href="#work" className="hover:text-white">Work</a>
                <a href="#skills" className="hover:text-white">Skills</a>
                <a href="#contact" className="hover:text-white">Contacto</a>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-white font-semibold">CONTACTO</p>
                <a href="mailto:choskyjimenez@outlook.com" className="hover:text-white">Email</a>
                <a href="tel:+523324449875" className="hover:text-white">Teléfono</a>
                <a href="https://instagram.com/choskyoficial" target="_blank" className="hover:text-white">Instagram</a>
                <span className="text-white/30">Guadalajara</span>
              </div>
            </div>
          </div>

          <div data-footer-big className="mt-12 md:mt-20 select-none pointer-events-none">
            <p className="font-(--font-syne) font-black leading-none tracking-[-0.03em] text-[18vw] md:text-[16vw] text-transparent [-webkit-text-stroke:1.2px_rgba(251,247,252,0.10)] text-center">
              CHOSKY<span className="text-[#F80080] [-webkit-text-stroke:0]">21</span>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 justify-between items-center font-mono text-[10px] tracking-[0.16em] text-white/30">
            <span>Hecho con GSAP • Lenis • Three.js • Remotion • Next.js — Sistema neon dark Chosky 21</span>
            <span>Diseño sin AI Slop — Dirección artesanal</span>
          </div>
        </div>
      </footer>

      <style>{`@media (prefers-reduced-motion: reduce){ .marquee{ animation: none!important }}`}</style>
    </>
  );
}
