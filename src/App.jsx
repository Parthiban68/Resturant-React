import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Home from "./Components/Home/Home";
import { CartProvider } from "./context/CartContext";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const value = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, value)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-[80] h-[3px] bg-ember transition-[width] duration-150 ease-out"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      offset: 70,
      duration: 750,
      easing: "ease-out-cubic",
      delay: 40,
      once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <CartProvider>
      <div className="relative overflow-x-hidden">
        <ScrollProgress />
        <Home />
      </div>
    </CartProvider>
  );
}

export default App;
