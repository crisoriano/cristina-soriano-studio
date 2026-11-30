import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const steps = [
  {
    year: "2021",
    place: "Madrid",
    company: "SAMU",
    role: "Psychosocial Intervention Intern",
    tag: "Human",
    text: "Designing social skills and emotional intelligence programmes for unaccompanied migrant minors. This is where empathy became my method.",
    skills: ["Emotional intelligence", "Programme design", "Active listening"],
  },
  {
    year: "2021 — 22",
    place: "Madrid",
    company: "Deloitte",
    role: "Talent Acquisition & L&D Intern",
    tag: "Corporate",
    text: "Recruitment, psychometric assessment and learning programmes in a Big Four environment. A structural view of how large organisations really work.",
    skills: ["Recruitment", "Psychometrics", "L&D metrics"],
  },
  {
    year: "2022 — 23",
    place: "Madrid",
    company: "MEYLE Spain",
    role: "HR & Operations Specialist",
    tag: "Operational",
    text: "Building the foundations: hiring across technical and commercial teams, org charts, role descriptions, performance reviews and a healthier workplace climate.",
    skills: ["Talent", "Org design", "Workplace climate"],
  },
  {
    year: "2023 — 26",
    place: "Madrid",
    company: "MEYLE Spain",
    role: "Talent Management & Organizational Strategy",
    tag: "Strategic",
    text: "Reporting to leadership across logistics, sales and purchasing. I led a paperless move to the Microsoft cloud, redesigned workflows, analysed sales and stock, and sent the first email campaigns to clients.",
    skills: ["Digital transformation", "SharePoint & M365", "Sales analysis", "Email marketing"],
  },
  {
    year: "2026 — now",
    place: "Hamburg",
    company: "MEYLE AG",
    role: "International Marketing Specialist",
    tag: "Marketing",
    text: "Bringing an automotive aftermarket brand closer to distributors and workshops across markets: trade fairs, campaigns with sales, budgets and KPIs.",
    skills: ["B2B marketing", "Trade fairs", "KPIs", "AI workflows"],
  },
];

export function Journey() {
  const [active, setActive] = useState(steps.length - 1);
  const s = steps[active];
  const pct = (active / (steps.length - 1)) * 100;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setActive((a) => Math.min(steps.length - 1, a + 1));
    if (e.key === "ArrowLeft") setActive((a) => Math.max(0, a - 1));
  };

  return (
    <section id="experience" className="relative py-24 md:py-32 bg-[#2a1418] text-[#fbefea] overflow-hidden">
      <div className="blob bg-granate w-[36rem] h-[36rem] -bottom-48 -left-40 opacity-30 animate-float" />
      <div className="container-edit relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <p className="eyebrow !text-rosa">01 — Experience</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5 max-w-3xl">
            From Madrid to Hamburg, <span className="italic text-rosa">one layer at a time.</span>
          </h2>
          <p className="mt-5 text-lg text-[#d9c1bc] max-w-2xl">Empathy, structure, operations and, now, international marketing. Tap each step.</p>
        </motion.div>

        {/* Timeline */}
        <div className="mt-14 md:mt-16" role="tablist" aria-label="Career timeline" onKeyDown={onKey}>
          <div className="relative h-24 md:h-28 mx-3">
            <div className="absolute left-0 right-0 top-[11px] h-px bg-[#fbefea]/20" />
            <motion.div
              className="absolute left-0 top-[10px] h-[3px] bg-rosa rounded-full"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            {steps.map((st, i) => {
              const on = i === active;
              const done = i <= active;
              const left = (i / (steps.length - 1)) * 100;
              return (
                <button
                  key={i}
                  role="tab"
                  aria-selected={on}
                  aria-label={`${st.year} · ${st.company}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  style={{ left: `${left}%` }}
                  className="group absolute top-0 -translate-x-1/2 flex flex-col items-center text-center min-w-[44px]"
                >
                  <span
                    className={`block w-6 h-6 rounded-full border-2 transition-all duration-500 ${
                      on ? "bg-rosa border-rosa scale-125 shadow-[0_0_0_6px_rgb(238_211_207/0.15)]" : done ? "bg-granate border-rosa" : "bg-[#2a1418] border-[#fbefea]/40 group-hover:border-rosa"
                    }`}
                  />
                  <span className={`mt-4 text-[9px] md:text-xs tracking-[0.05em] md:tracking-[0.15em] uppercase whitespace-nowrap transition-colors ${on ? "text-rosa" : "text-[#fbefea]/50 group-hover:text-[#fbefea]"}`}>
                    {st.year.replace(" — ", "–")}
                  </span>
                  <span className={`hidden md:block mt-1 font-serif text-lg whitespace-nowrap transition-colors ${on ? "text-[#fbefea]" : "text-[#fbefea]/50 group-hover:text-[#fbefea]/80"}`}>
                    {st.company}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail card */}
        <div className="mt-12 min-h-[320px] md:min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              role="tabpanel"
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-12 gap-8 rounded-3xl bg-[#3a1d22] border border-[#fbefea]/10 p-8 md:p-12"
            >
              <div className="md:col-span-4">
                <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#2a1418] bg-rosa rounded-full px-3 py-1.5">{s.tag}</span>
                <h3 className="font-serif text-4xl md:text-5xl mt-5 leading-none">{s.company}</h3>
                <p className="mt-3 text-sm text-[#d9c1bc]">{s.place}</p>
              </div>
              <div className="md:col-span-8">
                <p className="font-serif italic text-2xl md:text-3xl text-rosa leading-snug">{s.role}</p>
                <p className="mt-4 text-[#fbefea]/80 leading-relaxed text-lg">{s.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.skills.map((k, i) => (
                    <motion.li
                      key={k}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.06 }}
                      className="text-xs px-3 py-1.5 rounded-full border border-rosa/40 text-rosa"
                    >
                      {k}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
