"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon, type IconName } from "./icons";

export const E = [0.22, 1, 0.36, 1] as const;
export const pad = (n: number) => String(n).padStart(2, "0");
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useReduced() {
  return useReducedMotion() ?? false;
}

export function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

/* ---------------------------------------------------------------
   Panel: a rounded-top block that sticks once its bottom reaches the
   bottom of the screen, so the next panel slides up over it.
---------------------------------------------------------------- */
type Tone = "ink" | "dark" | "paper" | "paper2" | "lime";
const TONE: Record<Tone, string> = {
  ink: "bg-[var(--ink)] text-[var(--text)]",
  dark: "bg-[var(--dark)] text-[var(--text)]",
  paper: "bg-[var(--paper)] text-[var(--on-paper)]",
  paper2: "bg-[var(--paper-2)] text-[var(--on-paper)]",
  lime: "bg-[var(--lime)] text-[var(--lime-on)]",
};

export function Panel({
  tone,
  id,
  className = "",
  children,
  sticky = true,
  label,
}: {
  tone: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  sticky?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [top, setTop] = useState(0);
  const reduce = useReduced();
  useIso(() => {
    if (!sticky) return;
    const el = ref.current!;
    const fit = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [sticky]);
  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      style={sticky && !reduce ? { position: "sticky", top } : undefined}
      className={`panel relative -mt-11 overflow-clip max-md:-mt-6 ${TONE[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

/* Small label above most blocks. */
export function Label({ children, tone = "dark", icon = "bolt", className = "" }: { children: ReactNode; tone?: "dark" | "paper"; icon?: IconName; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.04em] uppercase ${tone === "paper" ? "text-[var(--muted-paper)]" : "text-[var(--muted)]"} ${className}`}>
      <span className={`grid size-6 place-items-center rounded-[7px] ${tone === "paper" ? "bg-[var(--on-paper)] text-[var(--lime)]" : "bg-[var(--lime)] text-[var(--lime-on)]"}`}>
        <Icon name={icon} size={13} strokeWidth={2.4} />
      </span>
      {children}
    </p>
  );
}

/* Rounded square tile holding an icon or the gym logo. */
export function Tile({ icon, className = "", size = 22, tone = "lime" }: { icon: IconName | "logo"; className?: string; size?: number; tone?: "lime" | "dark" | "card" }) {
  const t = tone === "lime" ? "bg-[var(--lime)] text-[var(--lime-on)]" : tone === "dark" ? "bg-[var(--on-paper)] text-[var(--lime)]" : "bg-[var(--card)] text-[var(--lime)]";
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-[22%] ${t} ${className}`}>
      {icon === "logo" ? <LogoMark className="h-[74%] w-auto" /> : <Icon name={icon} size={size} strokeWidth={2.2} className="h-[46%] w-auto" />}
    </span>
  );
}

/* The gym's round badge. */
export function LogoMark({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/gym/logo.png" alt="" className={`aspect-square object-contain ${className}`} />;
}

/* Lime band with huge scrolling words. */
export function MarqueeBand({ words, id, reverse = false }: { words: string[]; id?: string; reverse?: boolean }) {
  const run = [...words, ...words];
  return (
    <Panel tone="lime" sticky={false} id={id} className="py-10 md:py-14" label={words.join(", ")}>
      <div className={`flex w-max ${reverse ? "marquee-rev" : "marquee"}`} aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {run.map((w, i) => (
              <span key={`${k}-${i}`} className="display flex items-center gap-[0.3em] pr-[0.3em] text-[clamp(56px,10vw,160px)]">
                <span className={i % 2 ? "text-transparent [-webkit-text-stroke:2px_var(--lime-on)]" : ""}>{w}</span>
                {i % 2 === 0 ? (
                  <span className="inline-grid size-[0.82em] place-items-center rounded-[22%] bg-[var(--lime-on)]">
                    <LogoMark className="h-[76%] w-auto" />
                  </span>
                ) : (
                  <span className="text-[0.4em]">⬢</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* Fade-up on first view. */
export function Rise({ children, delay = 0, className = "", y = 30 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: E }}
    >
      {children}
    </motion.div>
  );
}

/* Words that slide up out of a mask, one after another, on first view. */
export function SplitWords({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    // the wrapper is watched (the words themselves sit outside their masks)
    <motion.span className={className} aria-label={text} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hide: { y: "105%" }, show: { y: 0 } }}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease: E }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* Phone number field that opens WhatsApp with a ready message. */
export function WhatsAppForm({ cta, placeholder, dark = true, message }: { cta: string; placeholder: string; dark?: boolean; message: (name: string) => string }) {
  const [v, setV] = useState("");
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(`https://wa.me/8801849847841?text=${encodeURIComponent(message(v.trim()))}`, "_blank", "noopener");
      }}
    >
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`h-12 min-w-0 flex-1 rounded-full px-5 text-[15px] outline-none transition-shadow focus:shadow-[0_0_0_2px_var(--lime)] ${
          dark
            ? "bg-[var(--card)] text-[var(--text)] placeholder:text-[var(--faint)]"
            : "bg-black/10 text-[var(--lime-on)] placeholder:text-[var(--lime-on)]/55 focus:shadow-[0_0_0_2px_var(--lime-on)]"
        }`}
      />
      <button type="submit" className={`pill ${dark ? "pill-lime" : "pill-dark"}`}>
        <Icon name="whatsapp" size={18} />
        {cta}
      </button>
    </form>
  );
}
