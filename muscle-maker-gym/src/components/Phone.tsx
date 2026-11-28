"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gym } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, LogoMark } from "./parts";

/* A phone drawn at 300x650 and scaled to whatever height it is given. */
const W = 300;
const H = 650;

export type Screen = "lock" | 0 | 1 | 2 | 3 | 4 | 5;

export function Phone({ screen, className = "" }: { screen: Screen; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = box.current!;
    const fit = () => setS(el.clientHeight / H);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className={`relative aspect-[300/650] ${className}`} role="img" aria-label="Phone showing the Muscle Maker Gym member app">
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})` }}>
        <div className="absolute inset-0 rounded-[46px] bg-[#1d1d1d] p-[9px] shadow-[0_0_0_1.5px_#3a3a3a,0_40px_120px_rgba(0,0,0,.8)]">
          <div className="relative size-full overflow-hidden rounded-[38px] bg-[#080808] text-white">
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-7 text-[12px] font-semibold">
              <span>{screen === "lock" ? "" : "07:00"}</span>
              <span className="absolute top-2.5 left-1/2 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-1">
                <i className="h-2 w-3.5 rounded-[2px] bg-white/90" />
                <i className="h-2.5 w-5 rounded-[3px] border border-white/70 p-[1px]">
                  <i className="block h-full w-3/4 rounded-[1px] bg-[var(--lime)]" />
                </i>
              </span>
            </div>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={String(screen)}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: E }}
              >
                {screen === "lock" ? <Lock /> : <AppScreen i={screen} />}
              </motion.div>
            </AnimatePresence>
            <i className="absolute bottom-2 left-1/2 z-20 h-[5px] w-[110px] -translate-x-1/2 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Stagger helper for items inside a screen. */
function Item({ i, children, className = "" }: { i: number; children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 + i * 0.07, ease: E }}>
      {children}
    </motion.div>
  );
}

function Lock() {
  return (
    <div className="absolute inset-0">
      {/* wallpaper: a big lime chevron and the badge */}
      <svg className="absolute inset-0 size-full" viewBox="0 0 300 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e7ff56" />
            <stop offset="1" stopColor="#9fb51c" />
          </linearGradient>
        </defs>
        <rect width="300" height="650" fill="#0a0a0a" />
        <path d="M-40 330 L150 470 L340 330 L340 430 L150 590 L-40 430Z" fill="url(#wl)" />
        <path d="M-40 330 L150 470 L150 590 L-40 430Z" fill="#000" opacity=".22" />
      </svg>
      <div className="relative flex flex-col items-center pt-16">
        <p className="text-[13px] font-semibold text-white/75">Saturday, Progoti Soroni</p>
        <p className="mt-1 text-[78px] leading-none font-bold tracking-[-0.04em]">07:00</p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.6, ease: E }}
        className="absolute inset-x-3 top-[300px] flex items-center gap-3 rounded-[20px] bg-black/55 p-3 backdrop-blur-md"
      >
        <LogoMark className="size-10" />
        <div className="min-w-0 flex-1">
          <p className="flex justify-between text-[12px] font-bold">
            Muscle Maker Gym <span className="font-medium text-white/50">now</span>
          </p>
          <p className="text-[12px] text-white/80">Doors are open. Push day starts now.</p>
        </div>
      </motion.div>
      <div className="absolute inset-x-0 bottom-9 flex justify-between px-10">
        <span className="grid size-11 place-items-center rounded-full bg-black/50 backdrop-blur"><Icon name="bolt" size={18} /></span>
        <span className="grid size-11 place-items-center rounded-full bg-black/50 backdrop-blur"><Icon name="target" size={18} /></span>
      </div>
    </div>
  );
}

function Header({ title, sub, icon }: { title: string; sub: string; icon: IconName }) {
  return (
    <Item i={0} className="flex items-center justify-between">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.08em] text-white/45 uppercase">{sub}</p>
        <p className="display mt-1 text-[22px]">{title}</p>
      </div>
      <span className="grid size-10 place-items-center rounded-[12px] bg-[var(--lime)] text-black"><Icon name={icon} size={18} /></span>
    </Item>
  );
}

function AppScreen({ i }: { i: number }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 px-4 pt-14 pb-8">
      {i === 0 && <Strength />}
      {i === 1 && <Cardio />}
      {i === 2 && <Coach />}
      {i === 3 && <Nutrition />}
      {i === 4 && <Classes />}
      {i === 5 && <Community />}
      {/* tab bar */}
      <div className="mt-auto flex items-center justify-around rounded-[22px] bg-[#161616] py-2.5">
        {(["dumbbell", "heart", "chat", "leaf", "music", "users"] as IconName[]).map((n, k) => (
          <span key={n} className={`grid size-9 place-items-center rounded-full ${k === i ? "bg-[var(--lime)] text-black" : "text-white/45"}`}>
            <Icon name={n} size={16} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Strength() {
  const sets = [
    ["Chest press", "4 × 10", "60 kg"],
    ["Incline dumbbell", "3 × 12", "22.5 kg"],
    ["Cable fly", "3 × 15", "15 kg"],
    ["Shoulder press", "4 × 8", "40 kg"],
  ];
  return (
    <>
      <Header title="Push day" sub="Today · Strength" icon="dumbbell" />
      <Item i={1} className="relative h-[150px] overflow-hidden rounded-[20px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gym/chest-press.jpg" alt="" className="size-full object-cover" />
        <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold backdrop-blur">Plate-loaded chest press</span>
      </Item>
      {sets.map(([n, r, w], k) => (
        <Item key={n} i={2 + k} className="flex items-center gap-3 rounded-[16px] bg-[#161616] px-3 py-2.5">
          <motion.span
            initial={{ scale: 0.4, backgroundColor: "#262626" }}
            animate={{ scale: 1, backgroundColor: k < 3 ? "#e7ff56" : "#262626" }}
            transition={{ delay: 0.5 + k * 0.25, duration: 0.35 }}
            className="grid size-6 place-items-center rounded-full text-black"
          >
            {k < 3 && <Icon name="check" size={13} strokeWidth={3} />}
          </motion.span>
          <span className="flex-1 text-[13px] font-semibold">{n}</span>
          <span className="text-[11px] text-white/50">{r}</span>
          <span className="w-12 text-right text-[12px] font-bold text-[var(--lime)]">{w}</span>
        </Item>
      ))}
    </>
  );
}

function Cardio() {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <>
      <Header title="Treadmill" sub="Today · Cardio" icon="heart" />
      <Item i={1} className="relative grid place-items-center py-2">
        <svg width="190" height="190" viewBox="0 0 190 190" className="-rotate-90">
          <circle cx="95" cy="95" r={r} fill="none" stroke="#1f1f1f" strokeWidth="14" />
          <motion.circle
            cx="95" cy="95" r={r} fill="none" stroke="#e7ff56" strokeWidth="14" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * 0.28 }}
            transition={{ duration: 1.6, ease: E, delay: 0.2 }}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-[40px] leading-none font-bold tracking-[-0.03em]">23:04</p>
          <p className="mt-1 text-[11px] text-white/50">of 32:00 min</p>
        </div>
      </Item>
      <div className="grid grid-cols-3 gap-2">
        {[["142", "bpm"], ["3.6", "km"], ["286", "kcal"]].map(([v, l], k) => (
          <Item key={l} i={2 + k} className="rounded-[16px] bg-[#161616] px-2 py-3 text-center">
            <p className="text-[20px] font-bold">{v}</p>
            <p className="text-[10px] text-white/50 uppercase">{l}</p>
          </Item>
        ))}
      </div>
      <Item i={5} className="relative h-[92px] overflow-hidden rounded-[18px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gym/treadmill.jpg" alt="" className="size-full object-cover" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 to-transparent p-3 text-[11px] font-semibold">Window row · Progoti Soroni view</div>
      </Item>
    </>
  );
}

function Coach() {
  const msgs: [boolean, string][] = [
    [false, "Morning! Today we go heavier on chest press. Warm up 10 min first."],
    [true, "Done. Shoulder felt tight last week though."],
    [false, "Then elbows at 45°, slow on the way down. I'll watch your first set."],
    [true, "Got it coach 💪"],
    [false, "After: 20 min cardio. Protein within the hour."],
  ];
  return (
    <>
      <Item i={0} className="flex items-center gap-3 border-b border-white/10 pb-3">
        <span className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gym/lifters.jpg" alt="" className="size-10 rounded-full object-cover object-[30%_20%]" />
          <i className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-black bg-[var(--lime)]" />
        </span>
        <div className="flex-1">
          <p className="text-[14px] font-bold">Your coach</p>
          <p className="text-[11px] text-[var(--lime)]">Certified trainer · on the floor</p>
        </div>
        <Icon name="phone" size={18} className="text-white/60" />
      </Item>
      {msgs.map(([me, t], k) => (
        <Item key={k} i={1 + k} className={`max-w-[82%] rounded-[18px] px-3.5 py-2.5 text-[12.5px] leading-[1.4] ${me ? "self-end rounded-br-[6px] bg-[var(--lime)] text-black" : "rounded-bl-[6px] bg-[#1c1c1c]"}`}>
          {t}
        </Item>
      ))}
    </>
  );
}

function Nutrition() {
  const m: [string, number, string][] = [
    ["Protein", 0.82, "131 / 160 g"],
    ["Carbs", 0.64, "205 / 320 g"],
    ["Fats", 0.48, "34 / 70 g"],
  ];
  return (
    <>
      <Header title="Fuel" sub="Today · Nutrition" icon="leaf" />
      <Item i={1} className="rounded-[20px] bg-[var(--lime)] p-4 text-black">
        <p className="text-[11px] font-bold tracking-[0.08em] uppercase opacity-60">Calories left</p>
        <p className="text-[44px] leading-none font-bold tracking-[-0.03em]">812</p>
        <p className="mt-1 text-[11px] font-semibold opacity-70">Goal 2,600 kcal · lean bulk</p>
      </Item>
      {m.map(([n, p, l], k) => (
        <Item key={n} i={2 + k} className="rounded-[16px] bg-[#161616] p-3">
          <p className="flex justify-between text-[12px] font-semibold">{n}<span className="text-white/50">{l}</span></p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#262626]">
            <motion.i className="block h-full rounded-full bg-[var(--lime)]" initial={{ width: 0 }} animate={{ width: `${p * 100}%` }} transition={{ delay: 0.4 + k * 0.15, duration: 1, ease: E }} />
          </div>
        </Item>
      ))}
      <Item i={5} className="flex items-center gap-3 rounded-[16px] bg-[#161616] p-3">
        <span className="grid size-10 place-items-center rounded-[12px] bg-[#262626] text-[18px]">🍛</span>
        <div className="text-[12px]"><p className="font-semibold">Lunch: rice, dal, chicken curry</p><p className="text-white/50">Coach approved · 640 kcal</p></div>
      </Item>
    </>
  );
}

function Classes() {
  const c: [string, string, IconName][] = [
    ["Zumba", "Group fitness", "music"],
    ["Aerobics", "Group fitness", "pulse"],
    ["Cycling", "Cardio", "bike"],
    ["Youth classes", "Supervised", "users"],
    ["Weight loss", "Program", "flame"],
  ];
  return (
    <>
      <Header title="Classes" sub="This week · Group" icon="music" />
      <Item i={1} className="flex gap-1.5">
        {["S", "S", "M", "T", "W", "T", "F"].map((d, k) => (
          <span key={k} className={`grid h-12 flex-1 place-items-center rounded-[12px] text-[12px] font-bold ${k === 0 ? "bg-[var(--lime)] text-black" : "bg-[#161616] text-white/60"}`}>{d}</span>
        ))}
      </Item>
      {c.map(([n, t, ic], k) => (
        <Item key={n} i={2 + k} className="flex items-center gap-3 rounded-[16px] bg-[#161616] p-2.5">
          <span className={`grid size-10 place-items-center rounded-[12px] ${k === 0 ? "bg-[var(--lime)] text-black" : "bg-[#262626] text-[var(--lime)]"}`}><Icon name={ic} size={17} /></span>
          <div className="flex-1"><p className="text-[13px] font-bold">{n}</p><p className="text-[11px] text-white/50">{t}</p></div>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold">{k === 0 ? "Joined" : "Join"}</span>
        </Item>
      ))}
    </>
  );
}

function Community() {
  return (
    <>
      <Header title="Members" sub="Google reviews" icon="users" />
      <Item i={1} className="rounded-[20px] bg-[#161616] p-4 text-center">
        <p className="text-[56px] leading-none font-bold tracking-[-0.04em] text-[var(--lime)]">{gym.rating}</p>
        <p className="mt-2 flex justify-center gap-1 text-[var(--lime)]">
          {Array.from({ length: 5 }, (_, k) => (
            <motion.span key={k} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.35 + k * 0.08, type: "spring", stiffness: 400, damping: 15 }}>
              <Icon name="star" size={16} />
            </motion.span>
          ))}
        </p>
        <p className="mt-2 text-[12px] text-white/55">{gym.reviews.toLocaleString("en-US")} reviews on Google Maps</p>
      </Item>
      <Item i={2} className="flex items-center gap-2 rounded-[16px] bg-[var(--lime)] px-3 py-3 text-[12px] font-bold text-black">
        <i className="size-2 rounded-full bg-black [animation:pulse-dot_1.4s_infinite]" /> Open now · until {gym.hours.close}
      </Item>
      <Item i={3} className="grid grid-cols-3 gap-1.5">
        {["/gym/lifters.jpg", "/gym/cardio-floor.jpg", "/gym/yellow-hall.jpg"].map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={s} alt="" className="aspect-square w-full rounded-[12px] object-cover" />
        ))}
      </Item>
      <Item i={4} className="rounded-[16px] bg-[#161616] p-3 text-[12px] text-white/75">
        “Visitors say it is a budget friendly option with monthly plans.”
        <span className="mt-1 block text-[10px] text-white/40">Google Maps · Know before you go</span>
      </Item>
    </>
  );
}
