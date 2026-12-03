import { useEffect, useState } from "react";

export default function SwipeIndicator() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    if (hide) return;
    const h = () => setHide(true);
    const opts = { passive: true };
    window.addEventListener("scroll", h, opts);
    window.addEventListener("touchstart", h, opts);
    window.addEventListener("wheel", h, opts);
    document.addEventListener("touchmove", h, opts);
    document.addEventListener("mousedown", h);
    return () => {
      window.removeEventListener("scroll", h);
      window.removeEventListener("touchstart", h);
      window.removeEventListener("wheel", h);
      document.removeEventListener("touchmove", h);
      document.removeEventListener("mousedown", h);
    };
  }, [hide]);
  return (
    <div id="swipe-indicator" className={hide ? "hide" : undefined}>
      <div className="swipe-arrow"></div>
    </div>
  );
}
