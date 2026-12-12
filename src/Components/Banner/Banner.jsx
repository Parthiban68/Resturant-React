import { useEffect, useRef, useState } from "react";
import {
  FiHeart,
  FiPlus,
  FiCheck,
  FiArrowUpRight,
  FiShoppingBag,
} from "react-icons/fi";
import { menuCategories } from "../../utils/link";
import { useCart } from "../../context/CartContext";

const meals = [
  {
    id: "avocado-bowl",
    name: "Avocado Green Bowl",
    desc: "Quinoa, avocado, kale, cucumber & herb dressing.",
    price: 14,
    kcal: 420,
    protein: 14,
    tag: "Bestseller",
    categories: ["Bowls", "Vegan"],
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "berry-bowl",
    name: "Berry Protein Bowl",
    desc: "Greek yogurt, wild berries, granola & honey drizzle.",
    price: 12,
    kcal: 350,
    protein: 24,
    tag: "Breakfast",
    categories: ["Breakfast", "High Protein"],
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "salmon-plate",
    name: "Salmon Nourish Plate",
    desc: "Grilled salmon, roasted veg, lemon & brown rice.",
    price: 18,
    kcal: 540,
    protein: 38,
    tag: "High protein",
    categories: ["Bowls", "High Protein"],
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "garden-salad",
    name: "Garden Fresh Salad",
    desc: "Seasonal greens, cherry tomato, seeds & citrus vinaigrette.",
    price: 11,
    kcal: 280,
    protein: 9,
    tag: "Light",
    categories: ["Salads", "Vegan"],
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "harissa-bowl",
    name: "Harissa Chickpea Bowl",
    desc: "Roasted chickpeas, charred greens, tahini & freekeh.",
    price: 13,
    kcal: 460,
    protein: 16,
    tag: "New",
    categories: ["Bowls", "Vegan"],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "goddess-salad",
    name: "Green Goddess Salad",
    desc: "Butter lettuce, herbs, cucumber & creamy avocado dressing.",
    price: 12,
    kcal: 320,
    protein: 12,
    tag: "Vegan",
    categories: ["Salads", "Vegan"],
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "chia-parfait",
    name: "Mango Chia Parfait",
    desc: "Coconut yogurt, mango, chia seeds & toasted almonds.",
    price: 9,
    kcal: 290,
    protein: 10,
    tag: "Breakfast",
    categories: ["Breakfast", "Vegan"],
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=800&fit=crop&auto=format&q=75",
  },
  {
    id: "chicken-caesar",
    name: "Grilled Chicken Caesar",
    desc: "Chargrilled chicken, romaine, parmesan & sourdough croutons.",
    price: 15,
    kcal: 480,
    protein: 34,
    tag: "High protein",
    categories: ["Salads", "High Protein"],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=800&fit=crop&auto=format&q=75",
  },
];

function Banner() {
  const { addItem, openCart, count } = useCart();
  const [active, setActive] = useState("All");
  const [favorites, setFavorites] = useState({});
  const [addedId, setAddedId] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const visible =
    active === "All"
      ? meals
      : meals.filter((meal) => meal.categories.includes(active));

  const toggleFavorite = (id) =>
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleAdd = (meal) => {
    addItem(meal);
    setAddedId(meal.id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <section id="menu" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p data-aos="fade-up" className="section-label mb-4">
              This week&apos;s menu
            </p>
            <h2 data-aos="fade-up" data-aos-delay="80" className="section-title">
              Made fresh.{" "}
              <span className="italic text-brand">Loved always.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="140"
              className="mt-4 text-lg leading-relaxed text-muted"
            >
              A rotating lineup of chef-crafted plates. Filter by what you love,
              tap to add, and we&apos;ll do the rest.
            </p>
          </div>

          <button
            onClick={openCart}
            data-aos="fade-up"
            data-aos-delay="180"
            className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand md:self-auto"
          >
            <FiShoppingBag className="text-base" />
            View bag
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>

        <div
          data-aos="fade-up"
          className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-1"
        >
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                active === category
                  ? "bg-brand text-cream shadow-soft"
                  : "border border-line bg-paper text-muted hover:border-brand/40 hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((meal, i) => {
            const isFav = favorites[meal.id];
            const isAdded = addedId === meal.id;
            return (
              <article
                key={meal.id}
                data-aos="fade-up"
                data-aos-delay={60 + i * 60}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-line/70 bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative aspect-[4/3.6] overflow-hidden">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 inline-block rounded-full bg-paper/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ink backdrop-blur-sm">
                    {meal.tag}
                  </span>
                  <button
                    onClick={() => toggleFavorite(meal.id)}
                    aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
                    className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur-sm transition-colors ${
                      isFav
                        ? "bg-ember text-white"
                        : "bg-paper/95 text-ink hover:text-ember"
                    }`}
                  >
                    <FiHeart className={`text-sm ${isFav ? "fill-current" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1.5 flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                      {meal.name}
                    </h3>
                    <span className="whitespace-nowrap font-display text-lg font-semibold text-brand">
                      ${meal.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{meal.desc}</p>

                  <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-muted">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand">
                      {meal.kcal} kcal
                    </span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand">
                      {meal.protein}g protein
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(meal)}
                    className={`mt-4 inline-flex w-full items-center justify-between gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      isAdded
                        ? "bg-brand text-cream"
                        : "bg-brand-50 text-brand hover:bg-brand hover:text-cream"
                    }`}
                  >
                    <span>{isAdded ? "Added to bag" : "Add to bag"}</span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-paper/20">
                      {isAdded ? <FiCheck /> : <FiPlus />}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div
          data-aos="fade-up"
          className="mt-10 flex items-center justify-between rounded-[1.5rem] border border-line/70 bg-paper px-6 py-5"
        >
          <p className="text-sm text-muted">
            Menus rotate weekly with the season. Never get bored, always eat well.
          </p>
          <a
            href="#plans"
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand transition-all hover:gap-3"
          >
            See all plans <FiArrowUpRight className="text-lg" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Banner;
