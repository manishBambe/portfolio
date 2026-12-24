"use client";

import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { PointerEvent, ReactNode, useEffect, useRef, useState } from "react";

/** Network of drifting nodes that link to each other and to the cursor. */
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0, visible = true;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];

    function resize() {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(90, Math.floor((w * h) / 13000));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    }

    function line(ax: number, ay: number, bx: number, by: number, max: number, rgb: string) {
      const d = Math.hypot(ax - bx, ay - by);
      if (d > max) return;
      ctx!.strokeStyle = `rgba(${rgb},${(1 - d / max) * 0.35})`;
      ctx!.beginPath();
      ctx!.moveTo(ax, ay);
      ctx!.lineTo(bx, by);
      ctx!.stroke();
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      dots.forEach((a, i) => {
        if (!still) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        ctx!.fillStyle = "rgba(125,211,252,.55)";
        ctx!.fillRect(a.x, a.y, 1.6, 1.6);
        for (let j = i + 1; j < dots.length; j++) line(a.x, a.y, dots[j].x, dots[j].y, 110, "56,189,248");
        line(a.x, a.y, mouse.x, mouse.y, 180, "74,222,128");
      });
    }

    function loop() {
      draw();
      if (visible && !still) frame = requestAnimationFrame(loop);
    }

    const move = (e: globalThis.PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible) loop();
    });

    resize();
    io.observe(canvas);
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}

/** Card that rotates in 3D toward the pointer. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 150, damping: 18 });

  function move(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function reset() {
    px.set(0);
    py.set(0);
  }

  return (
    <div onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset} className={`[perspective:1100px] ${className}`}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

const glyphs = "01<>/{}[]#$%&*+=";

/** Text that "decrypts" into place. Server renders the final text. */
export function Scramble({ text, className }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    const id = setInterval(() => {
      step += 1 / 3;
      setShown([...text].map((c, i) => (c === " " || i < step ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(""));
      if (step >= text.length) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [text]);

  return <span className={className}>{shown}</span>;
}

/** Types, pauses, deletes and moves to the next phrase. */
export function Typewriter({ words }: { words: string[] }) {
  const [state, setState] = useState({ word: 0, len: words[0].length, deleting: false });

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = words[state.word];
    const done = !state.deleting && state.len === full.length;
    const id = setTimeout(
      () =>
        setState((s) => {
          if (done) return { ...s, deleting: true };
          if (s.deleting && s.len === 0) return { word: (s.word + 1) % words.length, len: 0, deleting: false };
          return { ...s, len: s.len + (s.deleting ? -1 : 1) };
        }),
      done ? 1600 : state.deleting ? 30 : 65,
    );
    return () => clearTimeout(id);
  }, [state, words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {words[state.word].slice(0, state.len)}
        <span className="cursor text-accent">▍</span>
      </span>
    </>
  );
}

export function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix]);

  return <span ref={ref}>{`${prefix}${to}${suffix}`}</span>;
}

/** Soft light following the mouse (desktop only). */
export function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);

  useEffect(() => {
    const move = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 size-[500px] rounded-full bg-[radial-gradient(circle,rgb(56_189_248/0.07),transparent_65%)]"
    />
  );
}
