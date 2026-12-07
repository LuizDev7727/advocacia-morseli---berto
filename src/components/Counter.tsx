"use client";

import { useEffect, useRef, useState } from "react";

// Contador animado (como o "Animated Counter" do Framer): vai de `start` até `end` ao entrar na tela.
export function Counter({
  end,
  start = 0,
  duration = 2000,
  className = "",
}: {
  end: number;
  start?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(start);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - t0) / duration, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
        setValue(Math.round(start + (end - start) * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [end, start, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("pt-BR")}
    </span>
  );
}
