import { Reveal } from "./Reveal";
import book from "@/assets/book.jpg";

const earlier = [
  { year: "2021", name: "Vibing Free Music", note: "Lo-fi YouTube channel", href: "https://www.youtube.com/@vibingfreemusic4116" },
  { year: "2022", name: "The Fitness Formula", note: "Wellness blog & affiliate marketing", href: "https://fitmindedformula.blogspot.com/" },
];

export function Lab() {
  return (
    <section id="lab" className="relative py-28 md:py-40 bg-foreground text-background overflow-hidden">
      <div className="blob bg-granate w-[40rem] h-[40rem] -top-40 -right-40 opacity-20 animate-float" />
      <div className="container-edit relative">
        <div className="max-w-3xl">
          <Reveal><p className="eyebrow !text-rosa/80">03 — Ideas lab</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
              Learning by <span className="italic text-rosa">building.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-background/70 leading-relaxed">
              Side projects are my playground: the place where I test ideas about brand, content,
              technology and people before bringing them to work.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid md:grid-cols-12 gap-8">
          {/* Mystina */}
          <Reveal className="md:col-span-6">
            <div className="h-full rounded-2xl border border-background/15 p-8">
              <p className="eyebrow !text-rosa/80">2026 · Editorial blog</p>
              <h3 className="font-serif text-3xl mt-3">Mystina</h3>
              <p className="mt-4 text-background/70 leading-relaxed">
                A calm, editorial space about mind and growth, wellbeing, brand and music. Built
                from scratch, from brand identity to content strategy and affiliate model.
              </p>
              <span className="inline-block mt-6 text-xs uppercase tracking-[0.25em] text-rosa">
                Launching soon
              </span>
            </div>
          </Reveal>

          {/* This portfolio */}
          <Reveal delay={0.1} className="md:col-span-6">
            <a
              href="https://github.com/crisoriano/cristina-soriano-studio"
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-2xl border border-background/15 p-8 hover:bg-background/5 transition-colors"
            >
              <p className="eyebrow !text-rosa/80">2026 · Design & code</p>
              <h3 className="font-serif text-3xl mt-3">This portfolio</h3>
              <p className="mt-4 text-background/70 leading-relaxed">
                Designed and built with AI as a co-pilot: personal brand system, responsive
                layout, motion and automated publishing from GitHub to my own server.
              </p>
              <span className="inline-flex items-center gap-2 mt-6 text-sm text-rosa underline-grow">
                View the code ↗
              </span>
            </a>
          </Reveal>

          {/* Book */}
          <Reveal delay={0.15} className="md:col-span-7">
            <a
              href="https://www.amazon.es/dp/B0BX4PKCWT"
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-5 gap-6 rounded-2xl bg-background/5 border border-background/15 p-6 md:p-8 hover:bg-background/10 transition-colors"
            >
              <div className="col-span-2 rounded-xl overflow-hidden aspect-[4/5]">
                <img src={book} alt="Swipe Right book cover" loading="lazy" width={1024} height={1280} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="col-span-3 flex flex-col justify-center">
                <p className="eyebrow !text-rosa/80">Published book</p>
                <h3 className="font-serif text-2xl md:text-3xl mt-3">
                  Swipe Right: la evolución del amor en la era digital
                </h3>
                <p className="mt-4 text-sm text-background/70 leading-relaxed">
                  AI, technology and human relationships through the lens of modern psychology.
                  From idea to a real, published product.
                </p>
                <span className="mt-5 text-sm text-rosa underline-grow">See on Amazon ↗</span>
              </div>
            </a>
          </Reveal>

          {/* Identity Lab · service */}
          <Reveal delay={0.2} className="md:col-span-5">
            <div className="h-full rounded-2xl bg-rosa text-foreground p-8 flex flex-col">
              <p className="eyebrow">Identity Lab · Work with me</p>
              <h3 className="font-serif text-3xl md:text-4xl mt-3 leading-[1.05]">
                Want a portfolio <span className="italic text-granate">like this one?</span>
              </h3>
              <p className="mt-4 text-sm text-foreground/75 leading-relaxed">
                I spent years on the other side of the table, reading CVs and interviewing
                candidates. Now I bring that recruiter’s eye together with digital marketing and
                web design to build portfolios that tell your story and get you noticed.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {["Your story & positioning", "A personal brand that feels like you", "Your own website, live and shareable"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-granate shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <a
                  href="mailto:csorianogonzalez99@gmail.com?subject=I%20want%20a%20portfolio%20like%20yours"
                  className="group inline-flex items-center gap-3 bg-primary text-primary-foreground hover:bg-[#561523] px-6 py-3.5 rounded-full text-sm font-medium transition"
                >
                  Let’s work together
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Earlier experiments */}
        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-background/15 pt-8">
            <p className="eyebrow !text-rosa/80">Earlier experiments</p>
            <ul className="mt-5 grid md:grid-cols-2 gap-4">
              {earlier.map((e) => (
                <li key={e.name}>
                  <a href={e.href} target="_blank" rel="noreferrer" className="group flex items-baseline gap-4 text-background/80 hover:text-background">
                    <span className="eyebrow !text-rosa/60">{e.year}</span>
                    <span className="font-serif text-xl underline-grow">{e.name}</span>
                    <span className="text-sm text-background/50">{e.note} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <figure className="mt-24 max-w-3xl">
            <blockquote className="font-serif italic text-2xl md:text-3xl leading-snug text-background/90">
              “Every project starts with a question about people.”
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
