import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { brl, combos } from "@/lib/sushi-data";
import { useCart } from "@/lib/cart";

const slots = [
  { x: "6%", y: "14%", size: 150, depth: 40, rot: -20, dur: 9 },
  { x: "80%", y: "10%", size: 120, depth: 25, rot: 15, dur: 11 },
  { x: "88%", y: "62%", size: 170, depth: 55, rot: 30, dur: 10 },
  { x: "4%", y: "68%", size: 130, depth: 30, rot: -35, dur: 12 },
  { x: "38%", y: "82%", size: 90, depth: 15, rot: 10, dur: 8 },
  { x: "58%", y: "4%", size: 80, depth: 12, rot: -10, dur: 13 },
];

function Floater({ src, slot, i, mx, my }: { src: string; slot: (typeof slots)[number]; i: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * slot.depth);
  const y = useTransform(my, (v) => v * slot.depth);
  const isSalmonGinger = src.toLowerCase().includes("gengibre");
  return (
    <motion.div className="pointer-events-none absolute" style={{ left: slot.x, top: slot.y, x, y, width: slot.size, height: slot.size }}>
      {isSalmonGinger ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.4, rotate: slot.rot - 60 }}
          animate={{ opacity: 1, scale: 1, rotate: [slot.rot, slot.rot + 12, slot.rot], y: [0, -24, 0] }}
          exit={{ opacity: 0, scale: 0.3, rotate: slot.rot + 60 }}
          transition={{ opacity: { duration: 0.6, delay: i * 0.06 }, scale: { duration: 0.8, delay: i * 0.06 }, rotate: { duration: slot.dur, repeat: Infinity, ease: "easeInOut" }, y: { duration: slot.dur / 2, repeat: Infinity, ease: "easeInOut" } }}
          className="relative h-full w-full"
          style={{ filter: "drop-shadow(0 8px 18px rgb(0 0 0 / 0.35))" }}
        >
          <>
            <span className="absolute left-[27%] top-[35%] h-[42%] w-[50%] rotate-[-18deg] rounded-[55%_45%_60%_40%] bg-gradient-to-br from-lime-200 via-green-500 to-green-800 shadow-[inset_-8px_-8px_12px_rgb(0_0_0_/_0.28),inset_5px_5px_8px_rgb(255_255_255_/_0.45)]" />
            <span className="absolute left-[35%] top-[27%] h-[30%] w-[38%] rotate-[18deg] rounded-[55%_45%_60%_40%] bg-gradient-to-br from-lime-100 via-green-400 to-green-700 shadow-[inset_-5px_-5px_8px_rgb(0_0_0_/_0.25),inset_4px_4px_6px_rgb(255_255_255_/_0.4)]" />
          </>
        </motion.div>
      ) : (
        <motion.img
          src={src} alt="" aria-hidden
          initial={{ opacity: 0, scale: 0.4, rotate: slot.rot - 60 }}
          animate={{ opacity: 1, scale: 1, rotate: [slot.rot, slot.rot + 12, slot.rot], y: [0, -24, 0] }}
          exit={{ opacity: 0, scale: 0.3, rotate: slot.rot + 60 }}
          transition={{ opacity: { duration: 0.6, delay: i * 0.06 }, scale: { duration: 0.8, delay: i * 0.06 }, rotate: { duration: slot.dur, repeat: Infinity, ease: "easeInOut" }, y: { duration: slot.dur / 2, repeat: Infinity, ease: "easeInOut" } }}
          className="h-full w-full object-cover mix-blend-screen [mask-image:radial-gradient(circle,black_45%,transparent_70%)]"
          style={{ filter: slot.depth < 20 ? "blur(2px)" : "none" }}
        />
      )}
    </motion.div>
  );
}

export function Hero() {
  const [idx, setIdx] = useState(0);
  const combo = combos[idx] ?? combos[0]!;
  const { add } = useCart();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const mx = useSpring(rx, { stiffness: 50, damping: 15 }), my = useSpring(ry, { stiffness: 50, damping: 15 });
  const plateX = useTransform(mx, (v) => v * -20), plateY = useTransform(my, (v) => v * -20);

  useEffect(() => {
    const h = (e: MouseEvent) => { rx.set(e.clientX / window.innerWidth - 0.5); ry.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [rx, ry]);

  const t = combo.theme;
  const vars = { "--h-bg1": t.bg1, "--h-bg2": t.bg2, "--h-glow": t.glow, "--h-text": t.text, "--h-accent": t.accent } as CSSProperties;

  return (
    <section id="inicio" style={vars} className="relative min-h-[100svh] overflow-hidden pt-16 text-(--h-text) transition-[color] duration-700 sm:pt-0">
      <motion.div className="absolute inset-0" animate={{ background: `radial-gradient(ellipse at 65% 45%, ${t.bg1} 0%, ${t.bg2} 70%)` }} transition={{ duration: 1 }} />
      <motion.div className="absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl" animate={{ backgroundColor: t.glow, scale: [1, 1.1, 1] }} transition={{ backgroundColor: { duration: 1 }, scale: { duration: 6, repeat: Infinity } }} />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />

      <AnimatePresence mode="sync">
        <motion.div key={combo.id} className="absolute inset-0">
          {combo.floaters.filter((src) => !src.toLowerCase().includes("wasabi")).map((src, i) => { const s = slots[i]; return s ? <Floater key={i} src={src} slot={s} i={i} mx={mx} my={my} /> : null; })}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.span key={combo.kanji} initial={{ opacity: 0, scale: 1.3 }} animate={{ opacity: 0.08, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
          className="pointer-events-none absolute right-[4%] top-1/2 -translate-y-1/2 font-display text-[38vw] leading-none select-none">
          {combo.kanji}
        </motion.span>
      </AnimatePresence>

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 items-center gap-4 px-6 pb-8 pt-4 sm:min-h-[100svh] sm:gap-8 sm:pb-12 sm:pt-24 lg:grid-cols-2 lg:pt-20">
        <div className="flex min-w-0 flex-col lg:-mt-10">
          <motion.div style={{ x: plateX, y: plateY }} className="relative order-1 mx-auto aspect-square w-full max-w-[min(72vw,20rem)] sm:max-w-xl lg:order-2">
            <AnimatePresence mode="wait">
              <motion.img key={combo.image} src={combo.image} alt={combo.name} fetchPriority="high"
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover mix-blend-screen [mask-image:radial-gradient(circle,black_55%,transparent_72%)]" />
            </AnimatePresence>
          </motion.div>

          <div className="order-2 min-w-0 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div key={combo.id} initial="hidden" animate="show" exit="hidden" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
                {[
                  <p key="a" className="mt-0 text-xs uppercase tracking-[0.5em] text-(--h-accent)">{combo.pieces} peças · {combo.tagline}</p>,
                  <h1 key="b" className="mt-4 font-display text-5xl leading-[0.95] md:text-8xl">{combo.name}</h1>,
                  <p key="c" className="mt-4 max-w-md text-base opacity-80 sm:mt-6 sm:text-lg">{combo.desc}</p>,
                  <div key="d" className="mt-5 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
                    <span className="font-display text-3xl text-(--h-accent) sm:text-4xl">{brl(combo.price)}</span>
                    <button onClick={() => add(combo)} className="inline-flex items-center gap-2 rounded-full bg-(--h-accent) px-6 py-3 font-semibold text-(--h-bg2) shadow-[0_0_40px_-5px_var(--h-glow)] transition hover:scale-105 sm:px-7 sm:py-4">
                      <ShoppingBag className="h-5 w-5" /> Pedir este combo
                    </button>
                  </div>,
                ].map((el, i) => (
                  <motion.div key={i} variants={{ hidden: { opacity: 0, y: 30, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6 } } }}>{el}</motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <div className="relative z-20 mt-5 grid max-w-xl grid-cols-4 gap-2 sm:mt-10 sm:grid-cols-2 sm:gap-3">
              {combos.map((c, i) => (
                <button key={c.id} onClick={() => setIdx(i)} aria-pressed={i === idx} aria-label={c.name}
                  className={`group flex min-w-0 items-center gap-3 rounded-2xl border p-2 pr-4 backdrop-blur-md transition ${i === idx ? "border-(--h-accent) bg-(--h-text)/15" : "border-(--h-text)/15 bg-(--h-text)/5 hover:bg-(--h-text)/10"}`}>
                  <img src={c.image} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover sm:h-12 sm:w-12" />
                  <span className="hidden min-w-0 text-left sm:block">
                    <span className="block truncate text-sm font-semibold">{c.name}</span>
                    <span className="block text-xs opacity-60">{brl(c.price)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
