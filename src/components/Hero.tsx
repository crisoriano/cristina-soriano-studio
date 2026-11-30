import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import portrait from "@/assets/hero-portrait.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden grain">
      {/* ambient blobs */}
      <div className="blob bg-rosa w-[40rem] h-[40rem] -top-40 -left-40 animate-float" />
      <div className="blob bg-granate/25 w-[34rem] h-[34rem] top-1/3 -right-40 animate-float" style={{ animationDelay: "-3s" }} />

      <motion.div style={{ y, opacity }} className="relative container-edit pt-32 md:pt-40 pb-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="eyebrow mb-6"
            >
              Portfolio · Hamburg, DE
            </motion.p>
            <h1 className="font-serif text-[2.6rem] sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-balance">
              <SplitWords text="Cristina" />
              <br />
              <span className="italic text-granate"><SplitWords text="Soriano" delay={0.15} /></span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty"
            >
              B2B marketing that understands people. I bring data, psychology and AI together
              to turn complex markets into human conversations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#experience"
                className="group inline-flex items-center gap-3 bg-primary text-primary-foreground hover:bg-[#561523] px-6 py-3.5 rounded-full text-sm font-medium transition"
              >
                Discover my story
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a href="#contact" className="text-sm text-muted-foreground underline-grow">
                or get in touch
              </a>
            </motion.div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 relative">
            {[
              { t: "Data", c: "bg-granate text-primary-foreground", p: "-left-4 md:-left-10 top-[18%]", d: 1.1 },
              { t: "Psychology", c: "bg-rosa text-foreground", p: "-right-2 md:-right-8 top-[44%]", d: 1.3 },
              { t: "AI", c: "bg-foreground text-background", p: "left-6 md:-left-6 bottom-[12%]", d: 1.5 },
            ].map((chip) => (
              <motion.span
                key={chip.t}
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                transition={{ opacity: { delay: chip.d }, scale: { delay: chip.d, type: "spring" }, y: { delay: chip.d, duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                className={`absolute z-10 ${chip.p} ${chip.c} px-4 py-2 rounded-full text-sm font-medium shadow-soft`}
              >
                {chip.t}
              </motion.span>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-glow"
            >
              <img
                src={portrait}
                alt="Portrait of Cristina Soriano"
                width={1024}
                height={1280}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] uppercase tracking-[0.25em] text-background/90">
                <span>Portfolio</span>
                <span>2026 / MMXXVI</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-muted-foreground flex flex-col items-center gap-3"
      >
        Scroll
        <span className="block h-10 w-px bg-foreground/40 animate-pulse" />
      </motion.div>
    </section>
  );
}

function SplitWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block">
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: delay + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}
