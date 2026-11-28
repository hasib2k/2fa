"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";
import { gym } from "@/content/gym";
import { Icon } from "./icons";
import { E, LogoMark, useReduced } from "./parts";

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#floor", label: "The floor" },
  { href: "#visit", label: "Visit" },
  { href: "#faq", label: "FAQ" },
];

/* Smooth scrolling for the whole page. */
export function SmoothScroll() {
  const reduce = useReduced();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -20 } });
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [reduce]);
  return null;
}

export function scrollToY(y: number) {
  const l = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (l) l.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

/* Floating navigation: dark pill with the links, lime pill to join. */
export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-5 z-50 px-4">
      <div className="mx-auto flex max-w-[860px] items-center gap-2">
        <div className="flex h-[60px] flex-1 items-center gap-4 rounded-[18px] border border-white/10 bg-[#141414]/85 pr-2 pl-3 backdrop-blur-md md:h-[68px] md:pl-4">
          <a href="#top" aria-label="Muscle Maker Gym, back to top" className="flex shrink-0 items-center gap-2.5">
            <LogoMark className="h-9 md:h-10" />
            <span className="display text-[15px] leading-none text-white md:text-[17px]">
              Muscle
              <br />
              Maker
            </span>
          </a>
          <nav aria-label="Main" className="ml-4 hidden items-center gap-6 md:flex">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="text-[14px] font-semibold text-white/85 transition-colors hover:text-[var(--lime)]">
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="ml-auto grid size-11 place-items-center rounded-[12px] bg-[var(--card)] md:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
        <a href={gym.phoneHref} className="pill pill-lime !h-[60px] !rounded-[18px] !px-6 max-sm:hidden md:!h-[68px] md:!px-9">
          Join now
        </a>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: E }}
            className="mx-auto mt-2 flex max-w-[860px] flex-col rounded-[24px] border border-white/10 bg-[#141414]/95 p-3 backdrop-blur-md md:hidden"
          >
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display rounded-2xl px-4 py-3 text-[20px] hover:bg-[var(--card)]">
                {l.label}
              </a>
            ))}
            <a href={gym.phoneHref} onClick={() => setOpen(false)} className="pill pill-lime mt-2">
              <Icon name="phone" size={16} /> Call {gym.phone}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* Preloader: the badge turns in on black while a counter runs to 100. */
export function Loader() {
  const reduce = useReduced();
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t0 = performance.now();
    let id = requestAnimationFrame(function tick(t) {
      const p = Math.min(1, (t - t0) / 1700);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) id = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          document.documentElement.style.overflow = "";
        }, 250);
    });
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.style.overflow = "";
    };
  }, [reduce]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] grid place-items-center bg-black"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)] opacity-[0.12] blur-[120px]" />
          <motion.div
            initial={{ rotateY: -90, scale: 0.6, opacity: 0 }}
            animate={{ rotateY: [-90, 0, 360], scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: E, times: [0, 0.45, 1] }}
            style={{ transformPerspective: 800 }}
            className="relative"
          >
            <LogoMark className="w-[min(34vw,180px)] drop-shadow-[0_30px_60px_rgba(231,255,86,.25)]" />
          </motion.div>
          <div className="absolute inset-x-0 bottom-8 flex items-end justify-between px-6 md:px-10">
            <span className="display text-[13px] text-white/60">Muscle Maker Gym · Badda</span>
            <span className="display text-[clamp(48px,8vw,120px)] leading-none text-[var(--lime)] tabular-nums">{n}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
