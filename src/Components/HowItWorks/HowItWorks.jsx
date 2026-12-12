import { FiSliders, FiTruck, FiSmile, FiCheck } from "react-icons/fi";

const steps = [
  {
    icon: FiSliders,
    step: "01",
    title: "Build your week",
    desc: "Pick dishes that match your taste and goals. Filter by diet, protein, or mood.",
  },
  {
    icon: FiTruck,
    step: "02",
    title: "We cook & deliver",
    desc: "Everything is prepared fresh the same day and brought to your door, right on schedule.",
  },
  {
    icon: FiSmile,
    step: "03",
    title: "Heat, eat, enjoy",
    desc: "Ready in minutes. Real flavor, no prep, no cleanup, no stress.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-brand-deep py-20 text-cream lg:py-28"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-ember/15 blur-3xl" />

      <div className="container relative grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <p data-aos="fade-up" className="section-label mb-4">
            How it works
          </p>
          <h2
            data-aos="fade-up"
            data-aos-delay="80"
            className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-cream sm:text-5xl"
          >
            Healthy eating,{" "}
            <span className="italic text-gold">made effortless.</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-5 max-w-lg text-lg leading-relaxed text-cream/65"
          >
            Three simple steps between you and a better meal. We handle the
            planning, shopping, and cooking — you just enjoy.
          </p>

          <div className="mt-10 space-y-2">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  data-aos="fade-up"
                  data-aos-delay={150 + i * 90}
                  className="group relative flex gap-5 rounded-3xl border border-transparent p-4 transition-colors hover:border-cream/10 hover:bg-cream/[0.04]"
                >
                  <div className="relative flex flex-col items-center">
                    <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl bg-cream/5 text-gold transition-colors group-hover:bg-ember group-hover:text-white">
                      <Icon className="text-xl" />
                    </span>
                    {i < steps.length - 1 && (
                      <span className="mt-2 w-px flex-1 bg-cream/10" />
                    )}
                  </div>
                  <div className="pb-4">
                    <span className="font-display text-sm font-semibold text-gold">
                      Step {s.step}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-cream">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-cream/60">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative" data-aos="fade-left" data-aos-delay="120">
          <div className="relative overflow-hidden rounded-[2rem] border border-cream/10">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1000&h=1200&fit=crop&auto=format&q=75"
              alt="Fresh ingredients being prepared in a bright kitchen"
              loading="lazy"
              className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-2 bottom-16 w-64 rounded-3xl border border-line/70 bg-paper p-5 text-ink shadow-lift sm:left-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-cream">
                  <FiTruck className="text-sm" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">Order #GF-2043</p>
                  <p className="text-[11px] text-muted">On the way · 12 min</p>
                </div>
              </div>
              <span className="rounded-full bg-brand-light px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">
                Live
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              {["Kitchen", "Driver", "Door"].map((label, i) => (
                <div key={label} className="flex flex-1 flex-col items-center">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold ${
                      i <= 1 ? "bg-ember text-white" : "bg-cream text-muted"
                    }`}
                  >
                    <FiCheck />
                  </span>
                  <span className="mt-1.5 text-[10px] font-medium text-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream">
              <div className="h-full w-2/3 rounded-full bg-ember" />
            </div>
          </div>

          <div className="absolute right-4 top-6 rounded-2xl bg-gold px-4 py-3 text-brand-deep shadow-card">
            <p className="font-display text-2xl font-semibold leading-none">30</p>
            <p className="text-[10px] font-bold uppercase tracking-widest">min or less</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
