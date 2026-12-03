import { useEffect, useState } from "react";

const check = () => window.innerWidth >= 700;

export default function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(check);
  useEffect(() => {
    const onResize = () => setIsDesktop(check());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isDesktop;
}
