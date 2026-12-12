import { useEffect, useState } from "react";
import {
  FiX,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { useCart } from "../../context/CartContext";

function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    subtotal,
    count,
    clear,
  } = useCart();
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) setPlaced(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  const freeDelivery = subtotal >= 40;
  const progress = Math.min(100, (subtotal / 40) * 100);

  const handleCheckout = () => {
    setPlaced(true);
    clear();
  };

  return (
    <div
      className={`fixed inset-0 z-[70] ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-light text-brand">
              <FiShoppingBag />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-ink">Your order</p>
              <p className="text-xs text-muted">
                {count} {count === 1 ? "item" : "items"} in the bag
              </p>
            </div>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-brand/5"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {placed ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-brand text-cream">
              <FiCheck className="text-3xl" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
              Order placed!
            </h3>
            <p className="mt-2 text-muted">
              Our kitchen is firing up your meals. You&apos;ll get a text the
              moment they&apos;re on the way.
            </p>
            <button onClick={closeCart} className="btn-primary mt-8">
              Keep browsing
              <FiArrowRight />
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-brand-light text-brand">
              <FiShoppingBag className="text-3xl" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
              Your bag is empty
            </h3>
            <p className="mt-2 text-muted">
              Fresh meals are waiting. Add a few favourites to get started.
            </p>
            <button onClick={closeCart} className="btn-primary mt-8">
              Browse the menu
              <FiArrowRight />
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-4 rounded-3xl border border-line/70 bg-brand-50/60 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 flex-shrink-0 rounded-2xl object-cover"
                      loading="lazy"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold leading-snug text-ink">{item.name}</p>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-muted transition-colors hover:text-ember"
                        >
                          <FiTrash2 className="text-sm" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">${item.price} each</p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-line bg-paper">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="grid h-8 w-8 place-items-center rounded-full text-ink transition-colors hover:bg-brand/5"
                          >
                            <FiMinus className="text-xs" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="grid h-8 w-8 place-items-center rounded-full text-ink transition-colors hover:bg-brand/5"
                          >
                            <FiPlus className="text-xs" />
                          </button>
                        </div>
                        <span className="font-display text-lg font-semibold text-ink">
                          ${item.price * item.qty}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line bg-paper px-6 py-5">
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted">
                  <span>
                    {freeDelivery
                      ? "You've unlocked free delivery"
                      : `$${Math.max(0, 40 - subtotal)} away from free delivery`}
                  </span>
                  <span>{freeDelivery ? "100%" : `${Math.round(progress)}%`}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-brand-light">
                  <div
                    className="h-full rounded-full bg-ember transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Subtotal</span>
                <span className="font-display text-2xl font-semibold text-ink">
                  ${subtotal}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Taxes & delivery calculated at checkout.
              </p>

              <button onClick={handleCheckout} className="btn-primary mt-5 w-full">
                Checkout
                <FiArrowRight />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
