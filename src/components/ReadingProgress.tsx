"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      if (total <= 0) return setPct(0);
      setPct(Math.min(100, Math.max(0, (h.scrollTop / total) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-16 left-0 right-0 h-1 z-40 bg-transparent pointer-events-none">
      <div
        className="h-full bg-[#b85d3b] transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
