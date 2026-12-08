"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface WindowParallaxProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function WindowParallax({
  src,
  alt,
  className = "",
  imgClassName = "",
}: WindowParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className={`w-full h-[118%] -top-[9%] relative object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
