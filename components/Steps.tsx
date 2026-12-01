export default function Steps({ title, steps }: { title: string; steps: { title: string; body: string }[] }) {
  return (
    <section className="bg-indigo py-16 text-white md:py-24">
      <div className="wrap">
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none">{title}</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t border-white/20 pt-6">
              <span className="font-display text-5xl text-gold">0{i + 1}</span>
              <h3 className="font-display mt-4 text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
