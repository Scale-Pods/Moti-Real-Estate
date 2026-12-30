"use client";

import { useEffect, useState } from "react";

// Counts a figure like "$25.51M", "38%" or "1,735" up from zero. Dates and words are left alone.
const pattern = /^(\$|−)?(\d[\d,]*(?:\.\d+)?)(.*)$/;

export function CountUp({ value }: { value: string }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const match = value.match(pattern);
    if (!match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const [, prefix = "", digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    const decimals = digits.split(".")[1]?.length ?? 0;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max((now - start) / 900, 0), 1);
      const current = target * (1 - Math.pow(1 - t, 3));
      setShown(
        t === 1
          ? value
          : `${prefix}${current.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`
      );
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{shown}</>;
}
