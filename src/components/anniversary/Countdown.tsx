import { useEffect, useState } from "react";

const START = new Date("2026-03-01T00:00:00").getTime();

export function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, now - START);
  const totalDays = Math.floor(diff / 86400000);
  const months = Math.floor(totalDays / 30);
  const days = totalDays - months * 30;
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const items = [
    { label: "Months", value: months },
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-4">
      {items.map((it) => (
        <div key={it.label} className="glass rounded-2xl px-1 py-3 text-center sm:px-3 sm:py-5">
          <div className="shimmer-text text-2xl font-semibold sm:text-4xl">
            {String(it.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[oklch(0.88_0.08_350)] sm:text-xs">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}