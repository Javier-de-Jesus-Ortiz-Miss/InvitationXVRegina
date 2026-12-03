import { useEffect, useState } from "react";

const pad = (n) => n.toString().padStart(2, "0");

function calc(target) {
  const diff = target - new Date();
  if (diff <= 0) return { days: "0", hours: "00", minutes: "00", seconds: "00", done: true };
  return {
    days: String(Math.floor(diff / 86400000)),
    hours: pad(Math.floor((diff / 3600000) % 24)),
    minutes: pad(Math.floor((diff / 60000) % 60)),
    seconds: pad(Math.floor((diff / 1000) % 60)),
    done: false,
  };
}

export default function useCountdown(dateString) {
  const [time, setTime] = useState(() => calc(new Date(dateString)));
  useEffect(() => {
    const target = new Date(dateString);
    const id = setInterval(() => {
      const t = calc(target);
      setTime(t);
      if (t.done) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [dateString]);
  return time;
}
