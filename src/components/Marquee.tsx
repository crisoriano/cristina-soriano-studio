const words = [
  "B2B marketing",
  "Data",
  "Psychology",
  "AI",
  "Trade fairs",
  "Brand",
  "Customer journey",
  "People first",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative bg-granate text-primary-foreground overflow-hidden py-5 md:py-6" aria-label="Areas of expertise">
      <div className="marquee flex w-max gap-10 md:gap-14 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 md:gap-14 font-serif text-2xl md:text-4xl" aria-hidden={i >= words.length}>
            <span className={i % 2 ? "italic text-rosa" : ""}>{w}</span>
            <span className="w-2 h-2 rounded-full bg-rosa/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
