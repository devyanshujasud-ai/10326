import { useEffect, useMemo, useState } from "react";

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function FloatingHearts({ count = 18 }: { count?: number }) {
  const mounted = useMounted();
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 10 + Math.random() * 18,
        size: 10 + Math.random() * 20,
        opacity: 0.3 + Math.random() * 0.5,
        symbol: ["❤", "♥", "❤", "✦", "❤"][Math.floor(Math.random() * 5)],
      })),
    [count],
  );
  if (!mounted) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart-float absolute"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            color: h.symbol === "✦" ? "oklch(0.85 0.14 85)" : "oklch(0.78 0.16 350)",
            opacity: h.opacity,
            filter: "drop-shadow(0 0 6px currentColor)",
          }}
        >
          {h.symbol}
        </span>
      ))}
    </div>
  );
}

export function Sparkles({ count = 40 }: { count?: number }) {
  const mounted = useMounted();
  const stars = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        delay: Math.random() * 3,
      })),
    [count],
  );
  if (!mounted) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.id}
          className="sparkle absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            boxShadow: "0 0 6px white",
          }}
        />
      ))}
    </div>
  );
}