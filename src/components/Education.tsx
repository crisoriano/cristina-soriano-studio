import { motion } from "framer-motion";

const degrees = [
  {
    year: "2024 — 2025",
    title: "Master in Digital Marketing",
    school: "ESIC Business & Marketing School",
    text: "If psychology taught me the why, ESIC taught me how to connect in the digital ecosystem: strategy, data-driven analytics and the customer journey.",
  },
  {
    year: "2022",
    title: "Bachelor’s Degree in Psychology",
    school: "Universidad Francisco de Vitoria",
    text: "Double specialisation in work and social psychology: how people decide, collaborate and grow.",
  },
];

const certs = ["AI: ChatGPT & Copilot · 2024", "Payroll & Contracts · 2023", "HR Management · 2022", "Microsoft 365 & SharePoint", "English C1 · Idaho, USA"];

export function Education() {
  return (
    <section id="education" className="relative bg-rosa py-24 md:py-28">
      <div className="container-edit">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <p className="eyebrow !text-granate">04 — Education</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
            Psychology with <span className="italic text-granate">a business mindset.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {degrees.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-card p-8 md:p-10 shadow-soft"
            >
              <p className="eyebrow !text-granate">{d.year}</p>
              <h3 className="font-serif text-3xl mt-3">{d.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d.school}</p>
              <p className="mt-4 text-muted-foreground leading-relaxed">{d.text}</p>
            </motion.div>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-2.5">
          {certs.map((c, i) => (
            <motion.li
              key={c}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.07 }}
              className="text-sm px-4 py-2 rounded-full bg-granate text-primary-foreground"
            >
              {c}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
