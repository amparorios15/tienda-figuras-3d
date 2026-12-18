"use client";

import { useMemo } from "react";

export function NieveAnimada({ activo }) {
  const copos = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        delay: `${(i * 0.7) % 8}s`,
        duration: `${7 + (i % 6) * 1.5}s`,
        size: i % 3 === 0 ? "text-base" : "text-xs",
      })),
    []
  );

  if (!activo) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {copos.map((copo) => (
        <span
          key={copo.id}
          className={`animate-snowfall absolute -top-6 select-none text-white/80 drop-shadow ${copo.size}`}
          style={{
            left: copo.left,
            animationDelay: copo.delay,
            animationDuration: copo.duration,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}