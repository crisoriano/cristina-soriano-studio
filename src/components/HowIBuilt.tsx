import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const steps = [
  { t: "Strategy", d: "Positioning first: who I want to reach and what they should remember." },
  { t: "Brand system", d: "Instrument Serif + DM Sans, granate and rosa palo, shared with my blog." },
  { t: "Design & motion", d: "Bold colour bands, interactive timeline and diagram, motion that respects reduced-motion settings." },
  { t: "Code", d: "React with TanStack Start, Tailwind CSS and Framer Motion, prerendered as a fast static site." },
  { t: "Publishing", d: "Every change on GitHub builds a Docker image that updates itself on my own server, behind Cloudflare." },
];

export function HowIBuilt() {
  const [open, setOpen] = useState(false);
  return (
    <div className="h-full rounded-2xl border border-background/15 p-8">
      <p className="eyebrow !text-rosa/80">2026 · Design & code</p>
      <h3 className="font-serif text-3xl mt-3">This portfolio</h3>
      <p className="mt-4 text-background/70 leading-relaxed">
        Designed and built by me with AI as a co-pilot, from the brand system to automated
        publishing on my own server.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm text-rosa"
        >
          <span className="underline-grow">How I built it</span>
          <motion.span animate={{ rotate: open ? 45 : 0 }} className="inline-block text-lg leading-none">+</motion.span>
        </button>
        <a href="https://github.com/crisoriano/cristina-soriano-studio" target="_blank" rel="noreferrer" className="text-sm text-rosa underline-grow">
          View the code ↗
        </a>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ol
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {steps.map((s, i) => (
              <motion.li
                key={s.t}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="flex gap-4 pt-5 first:pt-6"
              >
                <span className="font-serif text-2xl text-rosa leading-none w-6 shrink-0">{i + 1}</span>
                <div>
                  <p className="font-serif text-xl leading-tight">{s.t}</p>
                  <p className="mt-1 text-sm text-background/70 leading-relaxed">{s.d}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </div>
  );
}
