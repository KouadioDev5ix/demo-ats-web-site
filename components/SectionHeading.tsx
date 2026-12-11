export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  center = true,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div data-reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.25em] ${
          light ? "text-gold-400" : "text-gold-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl ${
          light ? "text-white" : "text-forest-950"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/70" : "text-forest-900/65"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
