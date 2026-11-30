import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 5, suffix: "+", label: "years shaping people, processes and brands" },
  { value: 3, suffix: "", label: "countries called home: Spain, USA, Germany" },
  { value: 3, suffix: "", label: "languages: Spanish, English, German" },
  { value: 1, suffix: "", label: "published book on love in the digital era" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative bg-rosa py-16 md:py-20">
      <div className="container-edit grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="border-l-2 border-granate/40 pl-5"
          >
            <p className="font-serif text-6xl md:text-7xl leading-none text-granate">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-sm text-foreground/75 leading-snug max-w-[14rem]">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
