import { useEffect } from "react";
import Home from "./Components/Home/Home";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      offset: 80,
      duration: 700,
      easing: "ease-out-cubic",
      delay: 60,
      once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="overflow-x-hidden bg-cream">
      <Home />
    </div>
  );
}

export default App;
