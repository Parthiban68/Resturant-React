const items = [
  { label: "Locally sourced", note: "From trusted farms" },
  { label: "Nutritionist-approved", note: "Balanced every meal" },
  { label: "Eco packaging", note: "Kind to the planet" },
  { label: "Flexible plans", note: "Skip or cancel anytime" },
];

function TrustStrip() {
  return (
    <div className="border-y border-line bg-white/70">
      <div className="container py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="text-xs text-muted mt-0.5">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrustStrip;
