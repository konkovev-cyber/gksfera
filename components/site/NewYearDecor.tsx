"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isSnowEnabled, subscribeSnow } from "@/lib/newyear";
import { isMotionPaused, subscribeMotion } from "@/lib/motion";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  freq: number;
}

/**
 * Деликатный новогодний снегопад на Canvas.
 * Не мешает кликам (pointer-events-none), адаптируется под светлую и тёмную темы,
 * уважает prefers-reduced-motion, паузу анимаций в шапке и скрытую вкладку.
 */
export function NewYearDecor({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snowOn, setSnowOn] = useState(true);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    setSnowOn(isSnowEnabled());
    setMotionPaused(isMotionPaused());
    const unsubSnow = subscribeSnow(setSnowOn);
    const unsubMotion = subscribeMotion(setMotionPaused);
    return () => {
      unsubSnow();
      unsubMotion();
    };
  }, []);

  useEffect(() => {
    if (!enabled || isAdmin || !snowOn || motionPaused) return;
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 26 : 44;
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.32 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      freq: 0.008 + Math.random() * 0.012,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(32, now - lastTime) / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.freq * dt;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.35) * dt;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        else if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
          ctx.shadowColor = "rgba(186, 230, 253, 0.35)";
          ctx.shadowBlur = 4;
        } else {
          // В светлой теме — мягкий ледяной оттенок с деликатным ореолом,
          // чтобы снежинки читались на off-white фоне без визуального шума.
          ctx.fillStyle = `rgba(148, 179, 206, ${Math.min(0.75, f.alpha + 0.15)})`;
          ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
          ctx.shadowBlur = 3;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    const onReducedChange = () => {
      if (mq.matches) cancelAnimationFrame(rafId);
    };
    mq.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      mq.removeEventListener("change", onReducedChange);
    };
  }, [enabled, isAdmin, snowOn, motionPaused]);

  if (!enabled || isAdmin || !snowOn || motionPaused) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[45] pointer-events-none print:hidden"
      aria-hidden="true"
    />
  );
}
