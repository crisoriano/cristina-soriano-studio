import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Key = "data" | "psychology" | "ai" | "center";

const circles: { key: Exclude<Key, "center">; label: string; cx: number; cy: number }[] = [
  { key: "psychology", label: "Psychology", cx: 150, cy: 140 },
  { key: "data", label: "Data", cx: 250, cy: 140 },
  { key: "ai", label: "AI", cx: 200, cy: 228 },
];

const content: Record<Key, { title: string; text: string; points: string[] }> = {
  center: {
    title: "B2B marketing that understands people",
    text: "Where the three meet is where I work best: understanding the buyer, proving it with numbers and scaling it with technology.",
    points: ["Human insight", "Measurable decisions", "Smart, scalable workflows"],
  },
  psychology: {
    title: "Psychology · the why",
    text: "A degree in work and social psychology and years in talent taught me how people decide, trust and change.",
    points: ["Buyer behaviour", "Customer journey", "Teams & culture"],
  },
  data: {
    title: "Data · the proof",
    text: "Intuition is a hypothesis until the numbers agree. I like decisions I can defend.",
    points: ["KPIs & dashboards", "Sales & stock analysis", "Budget tracking"],
  },
  ai: {
    title: "AI · the multiplier",
    text: "I use AI every day to automate the repetitive and free time for strategy, creativity and people.",
    points: ["ChatGPT, Copilot & Claude", "Automated workflows", "Content at scale"],
  },
};

const focusAreas = [
  { n: "01", title: "Trade fairs as experiences", text: "Stands and events designed around how buyers actually decide: fewer brochures, more meaningful conversations." },
  { n: "02", title: "Data that tells a story", text: "Clear KPIs and dashboards that turn marketing activity into decisions the whole team can trust." },
  { n: "03", title: "AI in the everyday workflow", text: "Automating the repetitive to free time for what matters: strategy, creativity and people." },
  { n: "04", title: "Marketing and sales, one voice", text: "Campaigns built with the commercial team, so every market hears the same clear, human message." },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setT({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 8 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      animate={{ rotateX: t.x, rotateY: t.y }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{ transformPerspective: 900 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export function Approach() {
  const [active, setActive] = useState<Key>("center");
  const c = content[active];

  return (
    <>
      <section id="approach" className="relative py-24 md:py-32 overflow-hidden">
        <div className="container-edit grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
              <p className="eyebrow">02 — Approach</p>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
                Three lenses, <span className="italic text-granate">one way of working.</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">Hover or tap each circle.</p>
            </motion.div>

            <div className="mt-10 min-h-[230px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-3xl bg-card border border-border p-8 shadow-soft"
                >
                  <h3 className="font-serif text-3xl text-granate">{c.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{c.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.points.map((p) => (
                      <li key={p} className="text-xs px-3 py-1.5 rounded-full bg-rosa text-foreground">{p}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="md:col-span-6">
            <motion.svg
              viewBox="0 0 400 360"
              className="w-full max-w-[520px] mx-auto overflow-visible"
              initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              role="group"
              aria-label="Data, psychology and AI diagram"
            >
              {circles.map((ci, i) => {
                const on = active === ci.key;
                return (
                  <motion.circle
                    key={ci.key}
                    cx={ci.cx}
                    cy={ci.cy}
                    r={100}
                    fill={i === 2 ? "#2b1d1d" : i === 1 ? "#7a1f33" : "#eed3cf"}
                    fillOpacity={on ? 0.92 : active === "center" ? 0.72 : 0.38}
                    stroke={on ? "#7a1f33" : "transparent"}
                    strokeWidth={3}
                    style={{ mixBlendMode: "multiply", cursor: "pointer" }}
                    animate={{ scale: on ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 180, damping: 16 }}
                    onMouseEnter={() => setActive(ci.key)}
                    onFocus={() => setActive(ci.key)}
                    onClick={() => setActive(ci.key)}
                    tabIndex={0}
                    aria-label={ci.label}
                  />
                );
              })}
              {circles.map((ci) => (
                <text
                  key={ci.key + "t"}
                  x={ci.key === "psychology" ? 108 : ci.key === "data" ? 292 : 200}
                  y={ci.key === "ai" ? 290 : 112}
                  textAnchor="middle"
                  className="font-serif pointer-events-none"
                  fontSize="24"
                  fill={ci.key === "psychology" ? "#2b1d1d" : "#fff6f4"}
                >
                  {ci.label}
                </text>
              ))}
              <g style={{ cursor: "pointer" }} onMouseEnter={() => setActive("center")} onClick={() => setActive("center")}>
                <motion.circle
                  cx={200}
                  cy={170}
                  r={28}
                  fill="#fff9f5"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  animate={{ scale: active === "center" ? [1, 1.18, 1] : 0.9 }}
                  transition={{ duration: 2.4, repeat: active === "center" ? Infinity : 0 }}
                />
                <text x={200} y={176} textAnchor="middle" fontSize="15" className="font-serif italic" fill="#7a1f33">
                  me
                </text>
              </g>
            </motion.svg>
          </div>
        </div>
      </section>

      <section className="relative bg-granate text-primary-foreground py-24 md:py-28 overflow-hidden">
        <div className="blob bg-[#561523] w-[34rem] h-[34rem] -top-40 -right-32 opacity-60 animate-float" />
        <div className="container-edit relative">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <p className="eyebrow !text-rosa">Now at MEYLE AG · Currently exploring</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5 max-w-3xl">
              B2B is still <span className="italic text-rosa">people talking to people.</span>
            </h2>
          </motion.div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {focusAreas.map((f, i) => (
              <motion.div
                key={f.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard>
                  <div className="group h-full rounded-3xl bg-[#561523] border border-rosa/15 p-7 hover:bg-[#fbefea] hover:text-foreground transition-colors duration-500">
                    <span className="font-serif text-6xl text-rosa/60 group-hover:text-granate transition-colors duration-500">{f.n}</span>
                    <h3 className="font-serif text-2xl mt-6 leading-tight">{f.title}</h3>
                    <p className="mt-3 text-sm text-[#f2d9d5] group-hover:text-muted-foreground leading-relaxed transition-colors duration-500">{f.text}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mt-16 font-serif italic text-2xl md:text-4xl max-w-3xl leading-snug"
          >
            “Understand the person, measure what matters, then let technology do the heavy lifting.”
          </motion.p>
        </div>
      </section>
    </>
  );
}
