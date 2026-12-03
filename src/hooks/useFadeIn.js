import { useEffect } from "react";

// Agrega la clase "visible" a cada .fade-in-opacity cuando entra en pantalla.
export default function useFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in-opacity");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
