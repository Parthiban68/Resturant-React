/* eslint-disable react/prop-types */
import { FiUser } from "react-icons/fi";

function AccountButton({ className = "", full = false }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-brand px-5 py-2.5 font-semibold text-brand transition-colors duration-300 hover:bg-brand hover:text-cream ${
        full ? "w-full" : ""
      } ${className}`}
    >
      <FiUser className="text-base" />
      <span>Sign in</span>
    </button>
  );
}

export default AccountButton;
