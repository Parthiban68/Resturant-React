import { hero } from "../../assets/Image/Image";
import HeroButton from "../Buttons/HeroButton";
import { FiStar, FiMapPin, FiArrowRight, FiClock } from "react-icons/fi";

const stats = [
  { value: "12k+", label: "Happy customers" },
  { value: "4.9/5", label: "Average rating" },
  { value: "30 min", label: "Delivery time" },
];

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute top-20 right-[10%] w-64 h-64 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-[5%] w-48 h-48 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container pt-8 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          <div className="max-w-xl">
            <p data-aos="fade-up" className="section-label mb-6">
              Fresh & wholesome, every day
            </p>
            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.04] tracking-tight text-ink"
            >
              Real food.
              <br />
              <span className="text-brand italic">Real good.</span>
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-6 text-lg text-muted leading-relaxed max-w-lg"
            >
              Chef-crafted meals made with seasonal ingredients and delivered
              fresh to your door. Healthy eating, without the hard part.
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-8 bg-white rounded-2xl p-2 shadow-soft border border-line/70 flex flex-col sm:flex-row gap-2 max-w-lg"
            >
              <label className="flex items-center gap-3 px-4 py-3 flex-1 min-w-0">
                <FiMapPin className="text-brand text-lg flex-shrink-0" />
                <span className="sr-only">Delivery address</span>
                <input
                  type="text"
                  placeholder="Enter your delivery address"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                />
              </label>
              <button className="inline-flex items-center justify-center gap-2 bg-brand text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors duration-300">
                Check availability
                <FiArrowRight className="text-sm" />
              </button>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="350"
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
            >
              <span className="inline-flex items-center gap-2">
                <FiClock className="text-brand" />
                Delivery in 30 minutes
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                No subscription required
              </span>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="mt-10 flex flex-wrap items-end gap-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
                    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-10 h-10 rounded-full border-2 border-cream object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-muted mt-0.5">
                    Loved by <span className="font-semibold text-ink">2,000+</span> locals
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-8 pl-8 border-l border-line">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-xl font-bold text-ink leading-none">{s.value}</p>
                    <p className="mt-1 text-xs text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-left" data-aos-delay="150">
            <div className="absolute inset-6 rounded-[2.5rem] rotate-2" />
            <div className="absolute -top-4 -right-2 w-24 h-24 bg-accent/30 rounded-full blur-2xl" />
            <div className="relative">
              <img
                src={hero}
                alt="A bowl of fresh healthy food with vegetables and grains"
                className="relative z-10 w-full max-w-[540px] mx-auto drop-shadow-2xl"
              />

              <div className="absolute top-6 left-0 sm:-left-2 z-20 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=120&h=120&fit=crop&auto=format&q=70"
                  alt="Fresh bowl"
                  className="w-12 h-12 rounded-xl object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">Today's special</p>
                  <p className="text-xs text-muted">Rainbow nourish bowl</p>
                </div>
              </div>

              <div className="absolute bottom-8 right-0 sm:-right-2 z-20 bg-white rounded-2xl shadow-card px-5 py-4">
                <p className="text-xs font-medium text-muted uppercase tracking-wide">Freshness</p>
                <p className="font-display text-2xl font-bold text-brand mt-1">100%</p>
                <p className="text-xs text-muted mt-1">Natural ingredients</p>
              </div>
            </div>
          </div>
        </div>

        <div className="sm:hidden mt-10 pt-8 border-t border-line grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-xl font-bold text-ink">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
