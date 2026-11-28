"use client";

import { useEffect, useState } from "react";

type Spark = { id: number; x: number; y: number };

function Butterfly({ className = "" }: { className?: string }) {
  return (
    <svg className={`magic-butterfly ${className}`} viewBox="0 0 40 32" aria-hidden="true">
      <g className="magic-wing magic-wing-left"><path d="M19 16C13-2 1 0 3 10c1 4 6 7 14 8C7 16 4 19 6 25c2 5 9 3 13-7" /></g>
      <g className="magic-wing magic-wing-right"><path d="M21 16C27-2 39 0 37 10c-1 4-6 7-14 8 10-2 13 1 11 7-2 5-9 3-13-7" /></g>
      <path d="M20 11v13m0-13-3-5m3 5 3-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function EntranceButterflies() {
  return (
    <div className="butterfly-entrance" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <span className={`butterfly-scatter butterfly-scatter-${(index % 8) + 1} butterfly-group-${Math.floor(index / 8)}`} key={index}>
          <Butterfly />
        </span>
      ))}
    </div>
  );
}

export function ClickButterflies() {
  const [sparks, setSparks] = useState<Spark[]>([]);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let id = 0;
    const timers = new Set<number>();
    const click = (event: MouseEvent) => {
      if (reduced.matches || event.detail === 0) return;
      const spark = { id: ++id, x: event.clientX, y: event.clientY };
      setSparks(current => [...current, spark].slice(-8));
      const timer = window.setTimeout(() => {
        setSparks(current => current.filter(item => item.id !== spark.id));
        timers.delete(timer);
      }, 900);
      timers.add(timer);
    };
    window.addEventListener("click", click);
    return () => { window.removeEventListener("click", click); timers.forEach(window.clearTimeout); };
  }, []);
  return <div className="magic-click-layer" aria-hidden="true">{sparks.map(spark => <div key={spark.id} className="magic-spark" style={{ left: spark.x, top: spark.y }}><Butterfly className="magic-spark-left" /><Butterfly className="magic-spark-right" /></div>)}</div>;
}
