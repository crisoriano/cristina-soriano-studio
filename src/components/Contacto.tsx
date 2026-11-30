import { useState } from "react";

const EMAIL = "csorianogonzalez99@gmail.com";
import { Reveal } from "./Reveal";

export function Contacto() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative pt-24 md:pt-32 bg-granate text-primary-foreground overflow-hidden">
      <div className="blob bg-rosa w-[34rem] h-[34rem] -bottom-40 -left-40 opacity-20 animate-float" />
      <div className="container-edit relative">
        <Reveal>
          <p className="eyebrow !text-rosa">06 — Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif text-4xl md:text-7xl leading-[1.02] tracking-tight mt-5 max-w-4xl text-balance">
            Shall we make things <span className="italic text-rosa">happen?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-lg text-[#f2d9d5] leading-relaxed">
            If you have read this far, you already know I move between analytical strategy and
            emotional intuition. I am always open to conversations about B2B marketing, brands
            and projects where innovation and people come first.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-8">
            <Reveal>
              <ContactRow label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
            </Reveal>
            <Reveal delay={0.05}>
              <ContactRow label="LinkedIn" value="Cristina Soriano González" href="https://www.linkedin.com/in/cristina-soriano-gonzalez" />
            </Reveal>
            <Reveal delay={0.1}>
              <ContactRow label="Résumé" value="Download CV (PDF)" href="/CV_Cristina_Soriano_Gonzalez.pdf" />
            </Reveal>
            <Reveal delay={0.15}>
              <ContactRow label="Location" value="Hamburg, Germany · Open to travel" />
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const name = String(f.get("name") ?? "");
                const company = String(f.get("company") ?? "");
                const body = `${f.get("message") ?? ""}\n\n— ${name}${company ? ` (${company})` : ""}\n${f.get("email") ?? ""}`;
                window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(body)}`;
                setSent(true);
              }}
              className="rounded-3xl bg-card text-foreground p-8 md:p-10 space-y-5 shadow-glow"
            >
              <Field label="Name" name="name" />
              <Field label="Email" name="email" type="email" />
              <Field label="Company (optional)" name="company" required={false} />
              <div>
                <label htmlFor="message" className="eyebrow block mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-base resize-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-primary text-primary-foreground hover:bg-[#561523] px-7 py-4 rounded-full text-sm font-medium transition disabled:opacity-60"
              >
                {sent ? "Opening your email…" : "Let's talk"}
                {!sent && <span className="transition-transform group-hover:translate-x-1">→</span>}
              </button>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-20 font-serif italic text-xl md:text-2xl text-rosa max-w-3xl">
            Human sensitivity. Strategic intelligence. Real execution.
          </p>
        </Reveal>
      </div>

      <footer className="mt-20 bg-[#2a1418] text-[#d9c1bc]">
        <div className="container-edit py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <span>© {new Date().getFullYear()} Cristina Soriano · Made with intention.</span>
          <span className="eyebrow text-rosa/70">Hamburg · MMXXVI</span>
        </div>
      </footer>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <div className="group border-b border-rosa/25 pb-5 flex items-baseline justify-between gap-6">
      <span className="eyebrow !text-rosa">{label}</span>
      <span className="font-serif text-xl md:text-2xl text-right break-all sm:break-normal group-hover:text-rosa transition-colors">
        {value}
      </span>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : inner;
}

function Field({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-base transition-colors"
      />
    </div>
  );
}
