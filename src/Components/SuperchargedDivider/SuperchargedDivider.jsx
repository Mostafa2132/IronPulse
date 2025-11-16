// components/SuperchargedDivider.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

/**
 * SuperchargedDivider
 * - Ultra-stylish, interactive divider section
 * - Parallax reaction to mouse, floating cards, neon SVG accent, glassmorphism
 *
 * Props:
 *  - eyebrow, title, subtitle
 *  - stats: [{ value, label }] (up to 2 shown left/right)
 *  - ctas: [{ label, href, onClick, variant }] (variant: primary|ghost)
 *  - className
 *
 * Notes: self-contained visuals (no external images)
 */

export default function SuperchargedDivider({
  eyebrow,
  title,
  subtitle,
  stats = [], // [leftStat, rightStat]
  ctas = [],
  className = "",
}) {
  const wrapRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useTransform(mvY, (v) => (v - 0.5) * 6); // tilt
  const rotateY = useTransform(mvX, (v) => (v - 0.5) * -8);
  const glowX = useTransform(mvX, (v) => `${(v - 0.5) * 40}px`);
  const glowY = useTransform(mvY, (v) => `${(v - 0.5) * 40}px`);

  useEffect(() => {
    // animate motion values toward mouse position
    const raf = () => {
      mvX.set((prev) => {
        const next = prev + (mouse.x - prev) * 0.12;
        return next;
      });
      mvY.set((prev) => {
        const next = prev + (mouse.y - prev) * 0.12;
        return next;
      });
      requestAnimationFrame(raf);
    };
    const id = requestAnimationFrame(raf);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mouse]);

  const onMouseMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMouse({ x, y });
  };

  const onTouchMove = (e) => {
    const touch = e.touches[0];
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (touch.clientX - rect.left) / rect.width;
    const y = (touch.clientY - rect.top) / rect.height;
    setMouse({ x, y });
  };

  // motion variants
  const container = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } } };
  const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

  return (
    <section
      ref={wrapRef}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
      className={`relative max-w-[90rem] mx-auto my-12 px-6 ${className}`}
    >
      {/* big glass card */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
        style={{ perspective: 1200 }}
        className="relative rounded-3xl overflow-hidden"
      >
        {/* neon glow element that moves with cursor */}
        <motion.div
          style={{ translateX: glowX, translateY: glowY }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div
            style={{
              position: "absolute",
              left: "10%",
              top: "-12%",
              width: "36rem",
              height: "36rem",
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, rgba(0,255,178,0.08), transparent 30%), radial-gradient(circle at 70% 70%, rgba(0,140,255,0.04), transparent 30%)",
              filter: "blur(72px)",
              transform: "translate3d(0,0,0)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "6%",
              bottom: "-18%",
              width: "44rem",
              height: "44rem",
              borderRadius: "50%",
              background: "radial-gradient(circle at 60% 60%, rgba(255,40,120,0.05), transparent 30%)",
              filter: "blur(90px)",
            }}
          />
        </motion.div>

        {/* glass panel */}
        <motion.div
          style={{ transformStyle: "preserve-3d", rotateX, rotateY }}
          className="relative rounded-3xl p-6 md:p-10"
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          <div
            className="relative overflow-hidden rounded-2xl border"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
              borderColor: "rgba(255,255,255,0.04)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02), 0 12px 40px rgba(2,6,23,0.6)",
            }}
          >
            {/* top SVG neon frame */}
            <svg className="absolute inset-0 w-full h-full -z-0" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="strokeN" x1="0" x2="1">
                  <stop offset="0%" stopColor="#00ffb2" stopOpacity="0.14" />
                  <stop offset="50%" stopColor="#00c2ff" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#ff4f9b" stopOpacity="0.04" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect x="10" y="10" width="calc(100% - 20)" height="calc(100% - 20)" rx="18" ry="18" fill="transparent" stroke="url(#strokeN)" strokeWidth="1.5" filter="url(#glow)" opacity="0.9" />
            </svg>

            {/* CONTENT GRID */}
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 items-center p-4 md:p-6">
              {/* LEFT: small stacked stats (floating) */}
              <motion.div variants={item} className="md:col-span-1 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white/4 px-3 py-2 border border-white/6 shadow-sm">
                    <span className="text-xs text-gray-200 uppercase">Focus</span>
                    <div className="text-lg font-bold text-white">Hypertrophy</div>
                  </div>
                  {stats[0] ? (
                    <div className="ml-2">
                      <div className="text-2xl font-extrabold text-white">{stats[0].value}</div>
                      <div className="text-xs text-gray-400">{stats[0].label}</div>
                    </div>
                  ) : null}
                </div>

                {/* floating mini card */}
                <motion.div whileHover={{ y: -6 }} className="w-full md:w-56 rounded-xl bg-gradient-to-b from-white/4 to-white/2 px-4 py-3 border border-white/6 shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
                  <div className="text-sm text-gray-200 font-semibold">Quick Tip</div>
                  <div className="text-xs text-gray-300 mt-1">Pause at peak contraction for stronger activation.</div>
                </motion.div>
              </motion.div>

              {/* CENTER: big headline */}
              <motion.div variants={item} className="md:col-span-1 text-center">
                {eyebrow && <div className="mb-2"><span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary bg-black/30 rounded-full">{eyebrow}</span></div>}
                <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">{title}</h2>
                {subtitle && <p className="mt-3 text-sm md:text-base text-gray-300 max-w-xl mx-auto">{subtitle}</p>}

                {/* CTA row */}
                <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
                  {ctas.length === 0 ? (
                    <button className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-primary-dark text-black font-semibold shadow-[0_12px_40px_rgba(0,255,178,0.12)]">Get Plan</button>
                  ) : (
                    ctas.map((c, i) => (
                      <motion.button key={i} whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} onClick={c.onClick} className={`px-4 py-2 rounded-full font-semibold ${c.variant === "ghost" ? "bg-white/6 text-white border border-white/8" : "bg-gradient-to-r from-primary to-primary-dark text-black shadow-[0_12px_40px_rgba(0,255,178,0.12)]"}`}>
                        {c.label}
                      </motion.button>
                    ))
                  )}
                </div>
              </motion.div>

              {/* RIGHT: stats & floating badge */}
              <motion.div variants={item} className="md:col-span-1 flex flex-col items-end gap-4">
                {stats[1] ? (
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-white">{stats[1].value}</div>
                    <div className="text-xs text-gray-400">{stats[1].label}</div>
                  </div>
                ) : null}

                <motion.div whileHover={{ scale: 1.03 }} className="rounded-xl bg-gradient-to-b from-white/4 to-white/2 px-4 py-3 border border-white/6 shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
                  <div className="text-sm text-gray-200 font-semibold">Pro Feature</div>
                  <div className="text-xs text-gray-300 mt-1">Track sets, reps & progress automatically.</div>
                </motion.div>
              </motion.div>
            </div>

            {/* bottom neon path (animated stroke) */}
            <svg className="w-full h-8 md:h-10" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="ng" x1="0" x2="1">
                  <stop offset="0%" stopColor="#00ffb2" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#00c2ff" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ff4f9b" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M0 30 C150 5, 300 35, 450 20 C600 5, 750 35, 900 18 C1050 2, 1200 30, 1200 30" fill="none" stroke="url(#ng)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9" />
              <motion.circle
                r="5"
                fill="#00ffb2"
                initial={{ cx: 0 }}
                animate={{ cx: [0, 1200] }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                cy="24"
              />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
