import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import idaho from "@/assets/idaho.jpg";
import creative from "@/assets/creative.jpg";
import portrait from "@/assets/hero-portrait.jpg";

const tabs = [
  {
    id: "who",
    label: "Who I am",
    title: <>Analytical mind, <span className="italic text-granate">human heart.</span></>,
    text: "Born in Madrid, shaped by the world. I don’t just go through life: I feel it, I analyse it and I turn it into action.",
    image: portrait,
    alt: "Portrait of Cristina Soriano",
    items: [
      ["Analysis & empathy", "I read the numbers and the room, and I trust both."],
      ["People first", "Understanding someone always comes before convincing them."],
      ["Creativity with structure", "Ideas need a frame to grow."],
      ["Growth mindset", "Every challenge is an experiment worth running."],
    ],
    quote: "“The curious paradox is that when I accept myself just as I am, then I can change.” — Carl Rogers",
  },
  {
    id: "roots",
    label: "Roots",
    title: <>The year that <span className="italic text-granate">changed everything.</span></>,
    text: "2016: a whole year in Idaho with a new family, a new language and a new winter. It taught me that home can be built anywhere, and it is still the lens I use to understand international markets.",
    image: idaho,
    alt: "Idaho landscape at sunset",
    items: [
      ["Summer 2016 · Madrid", "A packed suitcase and a one-way ticket."],
      ["Autumn 2016 · Idaho", "Learning to start from zero."],
      ["Spring 2017 · Growth", "Independence and a mind open to the world."],
      ["2026 · Hamburg", "Doing it all again, by choice."],
    ],
    quote: "“I learned that I can build a life, and a network of people who care, anywhere in the world.”",
  },
  {
    id: "balance",
    label: "Balance",
    title: <>Creativity, emotion <span className="italic text-granate">and movement.</span></>,
    text: "People as fuel, art as refuge, sport as discipline. The best ideas rarely arrive at a desk.",
    image: creative,
    alt: "Creative refuge: art, music and reading",
    items: [
      ["People & travel", "Festivals, live music, long conversations."],
      ["Sport & discipline", "Horse riding, volleyball, padel, gym & pilates."],
      ["Creative refuge", "Reading, painting, songwriting."],
      ["Reflection", "Time to think before I act."],
    ],
    quote: "“Art washes away from the soul the dust of everyday life.” — Pablo Picasso",
  },
];

export function Beyond() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <section id="beyond" className="relative py-24 md:py-32">
      <div className="container-edit">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <p className="eyebrow">05 — Beyond work</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
            The person <span className="italic text-granate">behind the work.</span>
          </h2>
        </motion.div>

        <div role="tablist" aria-label="About me" className="mt-10 inline-flex flex-wrap gap-1 p-1.5 rounded-full bg-secondary">
          {tabs.map((tb, k) => (
            <button
              key={tb.id}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`relative px-5 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-colors ${k === i ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}
            >
              {k === i && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-granate" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
              <span className="relative">{tb.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid md:grid-cols-12 gap-8 md:gap-12 items-stretch"
          >
            <div className="md:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[420px] shadow-glow">
              <motion.img
                src={t.image}
                alt={t.alt}
                loading="lazy"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1418]/60 to-transparent" />
            </div>
            <div className="md:col-span-7">
              <h3 className="font-serif text-3xl md:text-5xl leading-[1.05]">{t.title}</h3>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{t.text}</p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {t.items.map(([h, d], k) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + k * 0.07 }}
                    className="rounded-2xl border border-border bg-card p-5 hover:border-granate/50 transition-colors"
                  >
                    <p className="font-serif text-xl">{h}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                  </motion.div>
                ))}
              </div>
              <p className="mt-8 font-serif italic text-xl md:text-2xl text-granate leading-snug">{t.quote}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
