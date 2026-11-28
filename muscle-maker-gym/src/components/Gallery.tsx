"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gallery } from "@/content/gym";
import { Icon } from "./icons";
import { E } from "./parts";

const Ctx = createContext<(i?: number) => void>(() => {});
export const useGallery = () => useContext(Ctx);

/* Full-screen photo viewer any button can open. */
export function GalleryProvider({ children }: { children: ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const open = useCallback((n = 0) => {
    setI(n);
    dlg.current?.showModal();
  }, []);
  const go = useCallback((d: number) => setI((x) => (x + d + gallery.length) % gallery.length), []);
  useEffect(() => {
    const el = dlg.current!;
    const on = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [go]);
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={dlg} aria-label="Gym photos" className="dlg m-auto h-[min(86svh,900px)] w-[min(1200px,94vw)] max-w-none overflow-visible bg-transparent p-0 text-white"
        onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <div className="relative flex size-full flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="display text-[14px] text-white/70">
              {String(i + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")} · {gallery[i].alt}
            </p>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-[var(--card)]">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[24px] bg-[#111]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={i} src={gallery[i].src} alt={gallery[i].alt} className="absolute inset-0 size-full object-contain"
                initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5, ease: E }} />
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/60 backdrop-blur">
              <Icon name="arrow" size={18} className="rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-[var(--lime)] text-black">
              <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {gallery.map((g, k) => (
              <button key={g.src} type="button" onClick={() => setI(k)} aria-label={g.alt}
                className={`h-16 w-24 shrink-0 overflow-hidden rounded-[12px] transition-opacity ${k === i ? "opacity-100 ring-2 ring-[var(--lime)]" : "opacity-45 hover:opacity-80"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
