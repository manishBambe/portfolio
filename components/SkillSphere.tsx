"use client";

import { PointerEvent, useEffect, useRef } from "react";
import { skills } from "@/lib/content";

const words = skills.flatMap((s) => s.items).filter((w) => w.length <= 18);

/** Rotating 3D cloud of skills. Drag or swipe to spin it. */
export function SkillSphere() {
  const box = useRef<HTMLDivElement>(null);
  const spin = useRef({ vx: 0.0012, vy: 0.003, last: null as null | [number, number] });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const items = [...el.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = items.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / items.length;
      const r = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(a) * r, y, z: Math.sin(a) * r };
    });
    let frame = 0;

    function render() {
      const { vx, vy } = spin.current;
      const radius = el!.clientWidth / 2 - 48;
      points.forEach((p, i) => {
        const x = p.x * Math.cos(vy) + p.z * Math.sin(vy);
        const z1 = p.z * Math.cos(vy) - p.x * Math.sin(vy);
        const y = p.y * Math.cos(vx) - z1 * Math.sin(vx);
        const z = z1 * Math.cos(vx) + p.y * Math.sin(vx);
        Object.assign(p, { x, y, z });
        const scale = (z + 3) / 4;
        items[i].style.transform = `translate(-50%,-50%) translate(${x * radius}px,${y * radius}px) scale(${scale})`;
        items[i].style.opacity = String(0.25 + ((z + 1) / 2) * 0.75);
        items[i].style.zIndex = String(Math.round(z * 100) + 100);
      });
      // drift back to a gentle idle spin after a drag
      spin.current.vx += (0.0012 - vx) * 0.03;
      spin.current.vy += (0.003 - vy) * 0.03;
    }

    const loop = () => {
      render();
      frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) loop();
    });
    render();
    io.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  function drag(e: PointerEvent) {
    const s = spin.current;
    if (!s.last) return;
    s.vy = (e.clientX - s.last[0]) * 0.006;
    s.vx = -(e.clientY - s.last[1]) * 0.006;
    s.last = [e.clientX, e.clientY];
  }
  const stop = () => (spin.current.last = null);

  return (
    <div
      ref={box}
      aria-hidden
      onPointerDown={(e) => (spin.current.last = [e.clientX, e.clientY])}
      onPointerMove={drag}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      className="relative mx-auto aspect-square w-full max-w-[440px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      {words.map((w) => (
        <span key={w} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs">
          {w}
        </span>
      ))}
    </div>
  );
}
