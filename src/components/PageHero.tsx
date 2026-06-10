export function PageHero({
  image,
  title,
  subtitle,
  height = "50vh",
  overlay = 0.65,
}: {
  image: string;
  title: string;
  subtitle?: string;
  height?: string;
  overlay?: number;
}) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden pt-20" style={{ height }}>
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ backgroundColor: `rgba(31,59,40,${overlay})` }} />
      <div className="relative z-10 px-6 text-center">
        <h1 className="font-serif text-5xl text-ivory md:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mt-3 text-sm uppercase tracking-[0.25em] text-gold">{subtitle}</p>
        )}
      </div>
    </section>
  );
}