import { FiTruck, FiHeart, FiSun, FiShield, FiGift } from "react-icons/fi";

const features = [
  {
    icon: FiSun,
    title: "Fresh & natural",
    desc: "Seasonal produce from trusted local farms, picked at its peak.",
  },
  {
    icon: FiHeart,
    title: "Made with care",
    desc: "Chef-crafted recipes balanced by nutritionists, never by compromise.",
  },
  {
    icon: FiTruck,
    title: "Fast delivery",
    desc: "From our kitchen to your door in under 30 minutes, still fresh.",
  },
  {
    icon: FiShield,
    title: "Quality you trust",
    desc: "Transparent ingredients, clean labels, and eco-friendly packaging.",
  },
];

function WhyChoose() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p data-aos="fade-up" className="section-label justify-center mb-4">
            Why GoodFood
          </p>
          <h2 data-aos="fade-up" data-aos-delay="80" className="section-title">
            Good food, <span className="italic text-brand">good mood.</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-4 text-lg leading-relaxed text-muted"
          >
            We make eating well effortless — real ingredients, real flavor, and a
            service you can count on every single day.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div
            data-aos="fade-right"
            className="group relative min-h-[340px] overflow-hidden rounded-[2rem] lg:col-span-5"
          >
            <img
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900&h=1100&fit=crop&auto=format&q=75"
              alt="A colourful spread of fresh seasonal produce"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cream backdrop-blur-sm">
                Farm to fork
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-cream">
                Seasonal, local,
                <br />
                honest.
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/70">
                Everything we serve is chosen for flavor first and sourced as
                close to home as we can.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  data-aos="fade-up"
                  data-aos-delay={80 + i * 80}
                  className="group rounded-[1.75rem] border border-line/70 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
                >
                  <span className="mb-5 inline-grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand transition-colors group-hover:bg-ember group-hover:text-white">
                    <Icon className="text-xl" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col items-start gap-6 rounded-[2rem] bg-brand-deep p-7 text-cream sm:flex-row sm:items-center sm:justify-between lg:col-span-12 lg:p-9"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl bg-cream/10 text-gold">
                <FiGift className="text-2xl" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-cream">
                  GoodFood Rewards
                </h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-cream/65">
                  Earn points on every order and unlock free meals, early menu
                  drops, and members-only perks.
                </p>
              </div>
            </div>

            <div className="w-full max-w-xs">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-cream/70">
                <span>650 / 1,000 points</span>
                <span className="text-gold">1 free meal</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-cream/10">
                <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-gold to-ember" />
              </div>
              <a href="#plans" className="btn-ember mt-4 w-full py-3">
                Join free
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
