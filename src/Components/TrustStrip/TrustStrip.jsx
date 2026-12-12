import { FaAsterisk } from "react-icons/fa6";

const items = [
  "Locally sourced",
  "Nutritionist-approved",
  "Zero preservatives",
  "Eco packaging",
  "Chef-crafted daily",
  "Pause anytime",
];

function Row() {
  return (
    <div className="flex items-center gap-8 pr-8">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-8">
          <span className="whitespace-nowrap font-display text-lg font-medium tracking-tight text-cream/90 sm:text-xl">
            {item}
          </span>
          <FaAsterisk className="h-3.5 w-3.5 flex-shrink-0 text-gold" />
        </div>
      ))}
    </div>
  );
}

function TrustStrip() {
  return (
    <div className="relative overflow-hidden border-y border-brand-dark/40 bg-brand-deep py-4">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row aria-hidden="true" />
      </div>
    </div>
  );
}

export default TrustStrip;
