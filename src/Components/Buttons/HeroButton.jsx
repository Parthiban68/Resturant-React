/* eslint-disable react/prop-types */
import { FaArrowRight } from "react-icons/fa";

function HeroButton({ children = "Explore Menu", onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full bg-ember py-2 pl-7 pr-2 text-[15px] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-ember-dark ${className}`}
    >
      <span>{children}</span>
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white/25">
        <FaArrowRight className="text-sm" />
      </span>
    </button>
  );
}

export default HeroButton;
