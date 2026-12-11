import { FiArrowUpRight } from "react-icons/fi";

const meals = [
  {
    name: "Avocado Green Bowl",
    desc: "Quinoa, avocado, kale, cucumber & herb dressing.",
    price: "$14",
    kcal: "420 kcal",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    name: "Berry Protein Bowl",
    desc: "Greek yogurt, wild berries, granola & honey drizzle.",
    price: "$12",
    kcal: "350 kcal",
    tag: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    name: "Salmon Nourish Plate",
    desc: "Grilled salmon, roasted veg, lemon & brown rice.",
    price: "$18",
    kcal: "540 kcal",
    tag: "High protein",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    name: "Garden Fresh Salad",
    desc: "Seasonal greens, cherry tomato, seeds & citrus vinaigrette.",
    price: "$11",
    kcal: "280 kcal",
    tag: "Light",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=800&fit=crop&auto=format&q=75",
  },
];

function Banner() {
  return (
    <section id="menu" className="py-20 lg:py-28 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p data-aos="fade-up" className="section-label mb-4">
              Popular picks
            </p>
            <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
              Made fresh.{" "}
              <span className="text-brand italic">Loved always.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-4 text-muted text-lg leading-relaxed"
            >
              A few favorites from this week&apos;s menu. Simple ingredients,
              balanced flavors, and nothing you can&apos;t pronounce.
            </p>
          </div>
          <a
            data-aos="fade-up"
            data-aos-delay="200"
            href="#plans"
            className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all duration-300 self-start md:self-auto"
          >
            View all plans <FiArrowUpRight className="text-lg" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {meals.map((meal, i) => (
            <article
              key={meal.name}
              data-aos="fade-up"
              data-aos-delay={80 + i * 80}
              className="group bg-cream rounded-3xl overflow-hidden border border-line/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/4.5]">
                <img
                  src={meal.image}
                  alt={meal.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-ink bg-white/92 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {meal.tag}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-xl font-semibold text-ink leading-snug">
                    {meal.name}
                  </h3>
                  <span className="text-brand font-semibold text-[15px] whitespace-nowrap pt-1">
                    {meal.price}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">{meal.desc}</p>
                <div className="mt-4 pt-4 border-t border-line/70 flex items-center justify-between">
                  <span className="text-xs font-medium text-muted">{meal.kcal}</span>
                  <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all duration-200">
                    Add to plan <FiArrowUpRight />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Banner;
