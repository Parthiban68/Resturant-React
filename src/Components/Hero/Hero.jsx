import { hero } from "../../assets/Image/Image";
import HeroButton from "../Buttons/HeroButton";
import { FiStar, FiTruck, FiShield } from "react-icons/fi";

const stats = [
  { value: "12k+", label: "Happy customers" },
  { value: "30 min", label: "Average delivery" },
  { value: "100%", label: "Fresh ingredients" },
];

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="order-2 lg:order-1 max-w-xl">
            <p data-aos="fade-up" className="section-label mb-6">
              Fresh & wholesome
            </p>
            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.05] tracking-tight text-ink"
            >
              Healthy meals,{" "}
              <span className="text-brand italic">delivered</span> to your
              door.
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-6 text-lg text-muted leading-relaxed max-w-lg"
            >
              Chef-crafted, nutritionist-approved meal plans made from real
              ingredients. Eat well without the prep, the stress, or the
              compromise.
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <HeroButton />
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#E8DCC8", "#D4E5D9", "#F2DCC8"].map((c, i) => (
                    <span
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-cream"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted mt-0.5">
                    <span className="font-semibold text-ink">4.9</span> from
                    2,000+ reviews
                  </p>
                </div>
              </div>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="mt-12 pt-8 border-t border-line grid grid-cols-3 gap-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative" data-aos="fade-left" data-aos-delay="150">
            <div className="absolute inset-4 sm:inset-8 bg-brand/8 rounded-[3rem] rotate-3 scale-[0.98]" />
            <div className="absolute -bottom-2 -left-2 sm:bottom-6 sm:-left-4 w-28 h-28 bg-accent/30 rounded-full blur-2xl" />
            <div className="relative">
              <img
                src={hero}
                alt="Bowl of fresh healthy food with vegetables and grains"
                className="relative z-10 w-full max-w-[560px] mx-auto drop-shadow-2xl"
              />

              <div className="absolute top-8 -left-2 sm:left-0 z-20 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-light text-brand">
                  <FiTruck className="text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Free delivery</p>
                  <p className="text-xs text-muted">On orders over $30</p>
                </div>
              </div>

              <div className="absolute bottom-10 -right-2 sm:right-0 z-20 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-soft text-amber-700">
                  <FiShield className="text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">100% Natural</p>
                  <p className="text-xs text-muted">Quality guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
