"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Kinesis-inspired Magnetic CTA with layered inner pull & tactile press squish.
 */
export function MagneticButton({
  href,
  children,
  className = "",
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const innerX = useMotionValue(0);
  const innerY = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.4 });
  const springInnerX = useSpring(innerX, { stiffness: 280, damping: 22, mass: 0.4 });
  const springInnerY = useSpring(innerY, { stiffness: 280, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-24, Math.min(24, e.clientX - (rect.left + rect.width / 2)));
    const dy = Math.max(-16, Math.min(16, e.clientY - (rect.top + rect.height / 2)));
    x.set(dx * strength);
    y.set(dy * strength);
    innerX.set(dx * (strength * 0.45));
    innerY.set(dy * (strength * 0.45));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    innerX.set(0);
    innerY.set(0);
  };

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      className="inline-block"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
      >
        <motion.span
          style={{ x: springInnerX, y: springInnerY }}
          className="inline-flex items-center gap-1.5"
        >
          {children}
        </motion.span>
      </Link>
    </motion.div>
  );
}

interface TextRollLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

/**
 * Navigation/secondary link with a crisp vertical text-roll hover transition.
 */
export function TextRollLink({
  href,
  label,
  className = "",
  onClick,
}: TextRollLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative inline-flex overflow-hidden leading-tight ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {label}
      </span>
    </Link>
  );
}

interface SplitFlapMetricProps {
  target: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/**
 * Tabular-nums metric counter that rolls smoothly into place when scrolled into view.
 */
export function SplitFlapMetric({
  target,
  suffix = "",
  decimals = 0,
  className = "",
}: SplitFlapMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-US");

  return (
    <div ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </div>
  );
}

/**
 * Kinesis-style 3D Tilt + Pointer Spotlight container.
 * Uses damped springs and CSS --pointer-x / --pointer-y variables,
 * automatically respecting prefers-reduced-motion.
 */
export function KinesisTiltCard({
  children,
  className = "",
  maxTilt = 7,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 220, damping: 24 });
  const springRotY = useSpring(rotY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--pointer-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--pointer-y", `${(py * 100).toFixed(1)}%`);
    rotX.set((0.5 - py) * maxTilt * 2);
    rotY.set((px - 0.5) * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotX,
          rotateY: springRotY,
          transformStyle: "preserve-3d",
        }}
        className={`relative ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Kinesis-style multi-layer pointer parallax wrapper writing individual
 * x/y transforms so existing rotation/centering classes never collide.
 */
export function KinesisParallaxLayer({
  children,
  depth = 14,
  className = "",
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 140, damping: 22 });
  const springY = useSpring(y, { stiffness: 140, damping: 22 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      x.set(nx * depth);
      y.set(ny * depth);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [depth, x, y]);

  return (
    <motion.div style={{ x: springX, y: springY }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Kinesis-style continuous page scroll progress bar (2px hairline at top).
 */
export function KinesisScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = barRef.current;
      if (!el) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--text-accent-strong,#2CC84D)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
