/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { navLinks } from "../../utils/link";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowRight, FiShoppingBag, FiUser } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa6";
import { useCart } from "../../context/CartContext";

function Logo({ onClick }) {
  return (
    <a href="#home" onClick={onClick} className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-deep text-cream">
        <FaLeaf className="text-lg text-gold" />
      </span>
      <span className="font-display text-[1.7rem] font-semibold leading-none tracking-tight text-ink">
        goodfood<span className="text-ember">.</span>
      </span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="relative z-50 overflow-hidden bg-brand-deep text-cream/85">
        <div className="container flex items-center justify-center gap-3 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <span className="hidden sm:inline">Free delivery on orders over $40</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:inline" />
          <span>Fresh menus drop every Monday</span>
          <a
            href="#plans"
            className="hidden items-center gap-1 font-semibold text-gold transition-colors hover:text-cream md:inline-flex"
          >
            See plans <FiArrowRight className="text-[10px]" />
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line/70  shadow-soft backdrop-blur-xl"
            : " backdrop-blur-sm"
        }`}
      >
        <div className="container flex items-center justify-between py-3.5 lg:py-4">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="group relative text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                {link.name}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={openCart}
              aria-label="Open cart"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <FiShoppingBag className="text-lg" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[10px] font-bold text-white animate-pop-in">
                  {count}
                </span>
              )}
            </button>

            <a
              href="#plans"
              className="hidden items-center gap-2 rounded-full px-3 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:text-brand xl:inline-flex"
            >
              <FiUser className="text-base" />
              Sign in
            </a>

            <a href="#menu" className="btn-ember hidden md:inline-flex py-3 px-6">
              Order now
              <FiArrowRight className="text-sm" />
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-brand/5 lg:hidden"
            >
              {open ? <HiX className="text-2xl" /> : <HiOutlineMenuAlt3 className="text-2xl" />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-line bg-cream/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden ${
            open ? "max-h-[520px]" : "max-h-0"
          }`}
        >
          <nav className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-brand/5 hover:text-brand"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  setOpen(false);
                  openCart();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-paper px-5 py-3 font-semibold text-ink"
              >
                <FiShoppingBag /> Cart ({count})
              </button>
              <a
                href="#menu"
                onClick={() => setOpen(false)}
                className="btn-ember flex-1 py-3"
              >
                Order now
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Navbar;
