import Orbital from "./Orbital";

export default function PageHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-indigo text-white">
      <Orbital className="pointer-events-none absolute -right-40 top-1/2 hidden w-[36rem] -translate-y-1/2 sm:block" />
      <div className="wrap relative py-16 md:py-24">
        <p className="eyebrow text-gold">{label}</p>
        <h1 className="font-display mt-5 max-w-3xl text-[clamp(2.5rem,6vw,5rem)] leading-[1.05]">{title}</h1>
        {intro && <p className="mt-5 max-w-lg leading-relaxed text-white/80">{intro}</p>}
      </div>
    </section>
  );
}
