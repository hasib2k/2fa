"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { gym } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, LogoMark, pad } from "./parts";

/* One card per hero chapter, all real photos from the gym. */
export const STACK = [
  { word: "Strength", src: "/gym/chest-press.jpg", pos: "50% 45%", chip: "Plate-loaded & selectorized machines", icon: "dumbbell" },
  { word: "Cardio", src: "/gym/cardio-room.jpg", pos: "72% 50%", chip: "Treadmills by the window", icon: "heart" },
  { word: "Coaching", src: "/gym/lifters.jpg", pos: "40% 35%", chip: "Certified trainers on the floor", icon: "user" },
  { word: "Classes", src: "/gym/yellow-hall.jpg", pos: "50% 50%", chip: "Zumba · Aerobics · Cycling", icon: "music" },
  { word: "Equipment", src: "/gym/dumbbells.jpg", pos: "35% 50%", chip: "Full dumbbell racks", icon: "grid" },
  { word: "Community", src: "", pos: "", chip: `Rated ${gym.rating} on Google`, icon: "users" },
] as const;

const SEED = [-4, 3, -2.5, 4, -3.5, 2.5, -3];

/* The stack of cards in the centre of the hero. `active` is -1 for the
   intro (logo card), then 0..5 for the chapters. */
export function PhotoStack({ active, className = "" }: { active: number; className?: string }) {
  const a = active + 1; // position in the deck, 0 = intro card
  const box = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 120, damping: 18 });
  const ry = useSpring(mx, { stiffness: 120, damping: 18 });

  return (
    <div
      ref={box}
      className={`relative aspect-[3/4] [perspective:1400px] ${className}`}
      role="img"
      aria-label={active < 0 ? "Muscle Maker Gym badge" : `${STACK[active].word}: ${STACK[active].chip}`}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        my.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}>
        {[null, ...STACK].map((c, j) => {
          const d = a - j; // >0 under the active card, 0 active, <0 still to come
          const under = d > 0;
          const future = d < 0;
          return (
            <motion.div
              key={j}
              className="absolute inset-0 overflow-hidden rounded-[30px] bg-[#111] shadow-[0_40px_100px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10"
              style={{ zIndex: j, transformOrigin: "50% 100%" }}
              initial={false}
              animate={
                future
                  ? { y: "115%", x: 0, rotate: 10, scale: 1, opacity: 1, clipPath: "inset(30% 0% 0% 0% round 30px)" }
                  : under
                    ? { y: -Math.min(d, 3) * 30, x: SEED[j % SEED.length] * 4 * Math.min(d, 2), rotate: SEED[j % SEED.length] * 1.3 * Math.min(d, 2), scale: 1 - Math.min(d, 3) * 0.06, opacity: d > 3 ? 0 : 1 - d * 0.18, clipPath: "inset(0% 0% 0% 0% round 30px)" }
                    : { y: 0, x: 0, rotate: 0, scale: 1, opacity: 1, clipPath: "inset(0% 0% 0% 0% round 30px)" }
              }
              transition={{ duration: 0.95, ease: E }}
            >
              {j === 0 ? <IntroCard /> : c && c.src ? <PhotoCard c={c} i={j - 1} on={d === 0} /> : <RatingCard on={d === 0} />}
              {/* darken cards that sit underneath */}
              <motion.i aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" initial={false} animate={{ opacity: under ? 0.45 : 0 }} transition={{ duration: 0.6 }} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function Corner({ i, icon }: { i: number; icon: IconName }) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
      <span className="display rounded-full bg-black/55 px-3 py-1.5 text-[12px] text-white backdrop-blur-md">
        {pad(i + 1)} / {pad(STACK.length)}
      </span>
      <span className="grid size-10 place-items-center rounded-[12px] bg-[var(--lime)] text-black">
        <Icon name={icon} size={18} />
      </span>
    </div>
  );
}

function Chip({ text, on }: { text: string; on: boolean }) {
  return (
    <motion.span
      className="absolute bottom-4 left-4 z-10 max-w-[calc(100%-32px)] rounded-full bg-[var(--lime)] px-4 py-2.5 text-[13px] leading-tight font-bold text-black"
      initial={false}
      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, delay: on ? 0.45 : 0, ease: E }}
    >
      {text}
    </motion.span>
  );
}

function PhotoCard({ c, i, on }: { c: (typeof STACK)[number]; i: number; on: boolean }) {
  return (
    <>
      {/* the photo settles from a zoom, then keeps drifting slowly while on top */}
      <motion.div className="absolute inset-0" initial={false} animate={{ scale: on ? 1 : 1.25 }} transition={{ duration: 1.4, ease: E }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.src} alt="" className={`size-full object-cover ${on ? "[animation:kenburns_9s_ease-in-out_infinite_alternate]" : ""}`} style={{ objectPosition: c.pos }} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/40" />
      {/* a lime scan line sweeps across as the card lands */}
      <motion.i
        aria-hidden="true"
        className="absolute inset-x-0 h-[2px] bg-[var(--lime)] shadow-[0_0_24px_4px_rgba(231,255,86,.6)]"
        initial={false}
        animate={on ? { top: ["0%", "100%"], opacity: [0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 1.1, ease: "easeInOut", delay: 0.15 }}
      />
      <Corner i={i} icon={c.icon} />
      <Chip text={c.chip} on={on} />
    </>
  );
}

function IntroCard() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(70%_55%_at_50%_42%,#1f2406,#0b0b0b_70%)]">
      <svg aria-hidden="true" className="absolute inset-0 size-full opacity-60" viewBox="0 0 300 400" preserveAspectRatio="none">
        <path d="M-20 250 L150 350 L320 250 L320 330 L150 440 L-20 330Z" fill="#e7ff56" />
        <path d="M-20 250 L150 350 L150 440 L-20 330Z" fill="#000" opacity=".25" />
      </svg>
      <motion.div
        className="relative -mt-12 w-[54%]"
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
        style={{ transformPerspective: 700 }}
      >
        <LogoMark className="w-full drop-shadow-[0_24px_40px_rgba(0,0,0,.6)]" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1 text-center">
        <p className="display text-[22px] text-white">Muscle Maker Gym</p>
        <p className="text-[12px] font-semibold tracking-[0.12em] text-white/60 uppercase">Middle Badda · since {gym.since}</p>
      </div>
    </div>
  );
}

function RatingCard({ on }: { on: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b0b0b] p-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_45%,rgba(231,255,86,.22),transparent_70%)]" />
      <Corner i={STACK.length - 1} icon="users" />
      <LogoMark className="relative w-[34%]" />
      <p className="display relative text-[clamp(64px,9svh,96px)] leading-none text-[var(--lime)]">{gym.rating}</p>
      <p className="relative flex gap-1.5 text-[var(--lime)]">
        {Array.from({ length: 5 }, (_, k) => (
          <motion.span key={k} initial={false} animate={on ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -45 }} transition={{ delay: on ? 0.35 + k * 0.08 : 0, type: "spring", stiffness: 380, damping: 14 }}>
            <Icon name="star" size={22} />
          </motion.span>
        ))}
      </p>
      <p className="relative text-[14px] font-semibold text-white/70">{gym.reviews.toLocaleString("en-US")} reviews on Google Maps</p>
      <Chip text={`Open daily ${gym.hours.open} – ${gym.hours.close}`} on={on} />
    </div>
  );
}
