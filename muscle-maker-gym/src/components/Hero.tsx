"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { Icon } from "./icons";
import { E, LogoMark, useReduced } from "./parts";
import { Phone, type Screen } from "./Phone";
import { PhotoStack, STACK } from "./PhotoStack";
import { scrollToY } from "./Chrome";

/* "stack": real photo cards (default). "phone": the member-app phone, kept as a backup. */
export type HeroVisual = "stack" | "phone";
const CHAPTERS: Record<HeroVisual, string[]> = {
  stack: STACK.map((c) => c.word),
  phone: ["Strength", "Cardio", "Coaching", "Nutrition", "Classes", "Community"],
};
const INTRO = 0.14; // share of the scroll used by the intro (headline out, phone up)

/* Headline with tiles set between the words. */
function Headline({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  const lines: (string | "tile" | "hex")[][] = [
    ["Making", "tile", "Badda"],
    ["Stronger"],
    ["Since 2021", "hex"],
  ];
  let k = 0;
  return (
    <h1 aria-label="Making Badda stronger since 2021" className={`display text-center text-[var(--lime)] ${className}`}>
      {lines.map((ln, li) => (
        <span key={li} aria-hidden="true" className="flex flex-wrap items-center justify-center gap-x-[0.3em]">
          {ln.map((w) => {
            const d = 0.15 + k++ * 0.08;
            if (w === "tile")
              return (
                <motion.span key={w} initial={animate ? { scale: 0, rotate: -30 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ delay: d + 0.3, type: "spring", stiffness: 260, damping: 16 }}
                  className="inline-grid size-[0.9em] place-items-center rounded-[22%] bg-[#1b1b1b]">
                  <LogoMark className="h-[78%] w-auto" />
                </motion.span>
              );
            if (w === "hex")
              return (
                <motion.span key={w} initial={animate ? { scale: 0, rotate: 60 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ delay: d + 0.3, type: "spring", stiffness: 260, damping: 16 }}
                  className="hex inline-grid size-[0.8em] place-items-center bg-[#1b1b1b] text-[var(--lime)]">
                  <Icon name="dumbbell" size={40} className="h-[48%] w-auto" />
                </motion.span>
              );
            return (
              <span key={w} className="inline-block overflow-hidden py-[0.04em]">
                <motion.span className="inline-block" initial={animate ? { y: "110%" } : false} animate={{ y: 0 }} transition={{ delay: d, duration: 1, ease: E }}>
                  {w}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

/* The chapter word, letter by letter. */
function BigWord({ word }: { word: string }) {
  return (
    <motion.p key={word} className="display flex justify-center px-2 text-[clamp(60px,16vw,260px)] text-[var(--lime)]" exit={{ opacity: 0, y: -50, filter: "blur(10px)" }} transition={{ duration: 0.35, ease: E }}>
      {word.split("").map((c, i) => (
        <motion.span key={i} initial={{ opacity: 0, y: 60, rotateX: -80 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, delay: i * 0.035, ease: E }} className="inline-block" style={{ transformPerspective: 600 }}>
          {c}
        </motion.span>
      ))}
    </motion.p>
  );
}

/* ---------------------------------------------------------------
   Pinned intro: the headline, then the phone rises to the centre and
   steps through the member app, a giant word behind it.
---------------------------------------------------------------- */
export function Hero({ visual = "stack" }: { visual?: HeroVisual }) {
  const CH = CHAPTERS[visual];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const [ch, setCh] = useState(-1);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sp = useSpring(p, { stiffness: 140, damping: 30, mass: 0.4 });
  useMotionValueEvent(p, "change", (x) => {
    setCh(x < INTRO ? -1 : Math.min(CH.length - 1, Math.floor((x - INTRO) / ((1 - INTRO) / CH.length))));
  });

  const headOut = useTransform(sp, [0.02, INTRO], [0, 1]);
  const headOpacity = useTransform(headOut, [0, 1], [1, 0]);
  const headY = useTransform(headOut, [0, 1], ["0vh", "-28vh"]);
  const headScale = useTransform(headOut, [0, 1], [1, 0.86]);
  const phoneY = useTransform(sp, [0, INTRO], ["46%", "0%"]);
  const phoneRot = useTransform(sp, [0, INTRO], [14, 0]);
  const glow = useTransform(sp, [0, INTRO, 1], [0.6, 1.15, 0.9]);
  const rays = useTransform(sp, [0, INTRO], [0.25, 1]);
  const bar = useTransform(sp, [INTRO, 1], ["0%", "100%"]);
  const screen: Screen = ch < 0 ? "lock" : (ch as Screen);

  const jump = (i: number) => {
    const el = ref.current!;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (i < 0) return scrollToY(top + el.offsetHeight - window.innerHeight * 0.3);
    scrollToY(top + total * (INTRO + ((1 - INTRO) / CH.length) * (i + 0.5)));
  };

  if (reduce) {
    return (
      <section id="top" className="relative bg-[var(--ink)] px-5 pt-36 pb-24">
        <Headline animate={false} className="text-[clamp(38px,7vw,100px)]" />
        <div className="mt-12 flex flex-col items-center gap-6">
          {visual === "phone" ? <Phone screen={screen} className="h-[min(70svh,620px)]" /> : <PhotoStack active={ch} className="h-[min(62svh,560px,calc((100vw-56px)*4/3))]" />}
          <div className="flex flex-wrap justify-center gap-2">
            {CH.map((c, i) => (
              <button key={c} type="button" onClick={() => setCh(i)} className={`rounded-full px-4 py-2 text-[13px] font-semibold ${ch === i ? "bg-[var(--lime)] text-black" : "bg-[var(--card)]"}`}>{c}</button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} aria-label="Making Badda stronger since 2021" className="relative h-[900svh] bg-[var(--ink)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* light: glow and long diagonal rays meeting behind the phone */}
        <motion.div aria-hidden="true" style={{ scale: glow }} className="absolute top-[56%] left-1/2 size-[64vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)] opacity-[0.16] blur-[130px]" />
        <motion.svg aria-hidden="true" style={{ opacity: rays }} className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {[
            [-5, 108, 50, 52, 0.35],
            [105, 104, 50, 52, 0.25],
            [-5, 20, 50, 52, 0.14],
            [105, 12, 50, 52, 0.18],
          ].map(([x1, y1, x2, y2, o], i) => (
            <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e7ff56" strokeOpacity={o} strokeWidth="1" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.4 + i * 0.15, ease: E }} />
          ))}
        </motion.svg>

        {/* giant chapter word behind the phone */}
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
          <AnimatePresence mode="wait">{ch >= 0 && <BigWord key={ch} word={CH[ch]} />}</AnimatePresence>
        </div>

        {/* the phone */}
        <motion.div style={{ y: phoneY, rotateX: phoneRot, transformPerspective: 1200 }} className={`absolute inset-x-0 z-10 flex justify-center ${visual === "phone" ? "top-[calc(50%-min(34svh,310px)+10px)]" : "top-[calc(50%-min(31svh,280px,calc((100vw-56px)*2/3))+4px)]"}`}>
          <motion.div initial={{ y: 220, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.3, delay: 0.35, ease: E }}>
            {visual === "phone" ? <Phone screen={screen} className="h-[min(68svh,620px)]" /> : <PhotoStack active={ch} className="h-[min(62svh,560px,calc((100vw-56px)*4/3))]" />}
          </motion.div>
        </motion.div>

        {/* headline, in front of the phone at the start */}
        <motion.div style={{ opacity: headOpacity, y: headY, scale: headScale }} className="pointer-events-none absolute inset-x-0 top-[15svh] z-20 px-4 md:top-[13svh]">
          <Headline className="text-[clamp(38px,7vw,104px)]" />
        </motion.div>

        {/* chapter pill bar + skip */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease: E }}
          className="absolute inset-x-0 bottom-5 z-30 flex items-center justify-center gap-2 px-3">
          <div className="relative flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/10 bg-[#141414]/85 p-1.5 backdrop-blur-md [scrollbar-width:none]">
            {CH.map((c, i) => (
              <button key={c} type="button" onClick={() => jump(i)}
                className={`relative shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors md:px-4 ${ch === i ? "text-black" : "text-white/55 hover:text-white"}`}>
                {ch === i && <motion.span layoutId="ch-pill" className="absolute inset-0 rounded-full bg-[var(--lime)]" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
            <motion.i aria-hidden="true" style={{ width: bar }} className="absolute bottom-0 left-0 h-[2px] rounded-full bg-[var(--lime)]/70" />
          </div>
          <button type="button" onClick={() => jump(-1)} className="shrink-0 rounded-full border border-white/10 bg-[#1b1b1b] px-5 py-3 text-[12.5px] font-bold max-sm:hidden">
            Skip the intro
          </button>
        </motion.div>
      </div>
    </section>
  );
}
