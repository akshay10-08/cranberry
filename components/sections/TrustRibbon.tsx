"use client";

import { useEffect, useRef, useState } from "react";
import { TRUST } from "@/lib/constants";

export default function TrustRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-cranberry py-6 border-y border-gold/20"
    >
      <div className="max-w-[1100px] mx-auto px-6 flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-4">
        {TRUST.trustPoints.map((point, i) => (
          <div key={i} className="flex flex-col items-center text-center min-w-[130px]">
            <span className="text-gold font-serif text-3xl md:text-4xl font-bold tabular-nums">
              {inView ? (
                <CountUp
                  value={'numericValue' in point ? point.numericValue : undefined}
                  display={point.value}
                  isRating={point.value === "4.5★"}
                />
              ) : (
                <span className="opacity-0">{point.value}</span>
              )}
            </span>
            <span className="text-ivory/70 text-xs uppercase tracking-wider font-sans mt-1">
              {point.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CountUp({
  value,
  display,
  isRating,
}: {
  value?: number;
  display: string;
  isRating?: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current || !value) return;
    hasAnimated.current = true;

    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * value);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  if (!value) return <>{display}</>;

  if (isRating) {
    return <>{count.toFixed(1)}★</>;
  }

  return (
    <>
      {Math.round(count)}
      {display.includes("+") ? "+" : ""}
    </>
  );
}
