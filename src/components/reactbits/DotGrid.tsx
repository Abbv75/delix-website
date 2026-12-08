"use client";

import { useEffect, useRef } from "react";

interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  accentColor?: string;
  proximity?: number;
  className?: string;
}

interface Dot {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function DotGrid({
  dotSize = 2.2,
  gap = 30,
  baseColor = "rgba(8, 75, 173, 0.14)",
  activeColor = "rgba(15, 107, 233, 0.52)",
  accentColor = "rgba(255, 107, 0, 0.65)",
  proximity = 155,
  className = "",
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: Dot[] = [];
    let animId = 0;
    let isVisible = true;
    const mouse = { x: -9999, y: -9999 };

    const initDots = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(rect.width / gap) + 1;
      const rows = Math.ceil(rect.height / gap) + 1;
      const offsetX = (rect.width - (cols - 1) * gap) / 2;
      const offsetY = (rect.height - (rows - 1) * gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          dots.push({ originX: x, originY: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const render = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (!prefersReducedMotion && dist < proximity && dist > 0) {
          const force = (1 - dist / proximity) * 16;
          d.vx += (dx / dist) * force * 0.14;
          d.vy += (dy / dist) * force * 0.14;
        }

        d.vx += (d.originX - d.x) * 0.08;
        d.vy += (d.originY - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;

        d.x += d.vx;
        d.y += d.vy;

        let fill = baseColor;
        let radius = dotSize;

        if (dist < proximity * 0.42) {
          fill = accentColor;
          radius = dotSize * 1.65;
        } else if (dist < proximity) {
          fill = activeColor;
          radius = dotSize * 1.3;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId && !prefersReducedMotion) {
          animId = requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px" }
    );

    initDots();
    render();
    observer.observe(canvas);

    window.addEventListener("resize", initDots);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", initDots);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dotSize, gap, baseColor, activeColor, accentColor, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
