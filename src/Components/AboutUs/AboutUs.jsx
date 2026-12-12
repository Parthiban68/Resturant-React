import { FiCheckCircle, FiArrowRight } from "react-icons/fi";

const points = [
  "Nutritionist-planned, chef-crafted menus",
  "Locally sourced, seasonal ingredients",
  "No preservatives or artificial additives",
  "Eco-friendly packaging, always",
];

function AboutUs() {
  return (
    <section id="about" className="overflow-hidden bg-paper py-20 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1" data-aos="fade-right">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1540914124281-342587941389?w=700&h=900&fit=crop&auto=format&q=75"
                  alt="Fresh healthy salad being prepared"
                  loading="lazy"
                  className="h-64 w-full rounded-[1.75rem] object-cover sm:h-80"
                />
                <div className="rounded-[1.75rem] bg-brand p-6 text-cream">
                  <p className="font-display text-4xl font-semibold leading-none">8+</p>
                  <p className="mt-2 text-sm text-cream/70">Years of cooking fresh</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-[1.75rem] bg-ember-soft p-6">
                  <p className="font-display text-4xl font-semibold leading-none text-ember-dark">
                    98%
                  </p>
                  <p className="mt-2 text-sm text-ember-dark/70">
                    Customers come back
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=700&h=900&fit=crop&auto=format&q=75"
                  alt="A spread of fresh vegetables and ingredients"
                  loading="lazy"
                  className="h-64 w-full rounded-[1.75rem] object-cover sm:h-80"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-2xl border border-line/70 bg-paper px-5 py-3 shadow-card sm:flex">
              <div className="flex items-center gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-sm">
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs font-medium text-muted">
                Rated 4.9 by 2,000+ locals
              </span>
            </div>
          </div>

          <div className="order-1 lg:order-2" data-aos="fade-left" data-aos-delay="100">
            <p className="section-label mb-4">Our story</p>
            <h2 className="section-title">
              Real ingredients.{" "}
              <span className="italic text-brand">Real care.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              GoodFood started with a simple belief: everyone deserves food that
              is both nourishing and genuinely delicious. No shortcuts, no mystery
              ingredients — just honest cooking.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We partner with local growers and skilled chefs to bring you meals
              that feel good to eat and even better to come back to.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 flex-shrink-0 text-lg text-ember" />
                  <span className="text-[15px] text-ink">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=160&h=160&fit=crop&crop=face&auto=format&q=70"
                  alt="Head chef"
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-ink">Daniel Reeves</p>
                  <p className="text-sm text-muted">Head Chef & Co-founder</p>
                </div>
              </div>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-all hover:gap-3"
              >
                Taste the menu <FiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
