// components/AnimatedDividerSection.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * Clean, professional AnimatedDividerSection
 * - simpler, high-contrast, mobile-first
 * - no external assets (SVG gradients inline)
 * - Framer Motion for subtle entrance + hover micro-interactions
 *
 * Props: eyebrow, title, subtitle, statLeft, statRight, ctas, className
 */

export default function AnimatedDividerSection({
  eyebrow,
  title,
  subtitle,
  statLeft,
  statRight,
  ctas = [],
  className = "",
}) {
  const container = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } },
  };
  const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.42 } } };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={`relative max-w-[84rem] mx-auto overflow-hidden rounded-2xl p-5 md:p-8 my-12 ${className}`}
      style={{
        background: "linear-gradient(180deg, #07101a 0%, #0b1318 100%)",
        border: "1px solid rgba(255,255,255,0.04)",
        boxShadow: "0 8px 30px rgba(2,6,23,0.55)",
      }}
    >
      {/* subtle background gradients (pure CSS shapes) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          style={{
            position: "absolute",
            left: "-8%",
            top: "-18%",
            width: "36%",
            height: "36%",
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, rgba(0,255,178,0.06), transparent 40%)",
            filter: "blur(28px)",
            opacity: 0.95,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-6%",
            bottom: "-20%",
            width: "44%",
            height: "44%",
            borderRadius: "50%",
            background: "radial-gradient(circle at 70% 70%, rgba(0,190,255,0.04), transparent 40%)",
            filter: "blur(36px)",
            opacity: 0.75,
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* LEFT STAT */}
        <motion.div variants={item} className="md:col-span-1">
          {statLeft ? (
            <div className="flex items-center gap-3">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white leading-none">{statLeft.value}</div>
                <div className="text-xs text-gray-400 mt-1">{statLeft.label}</div>
              </div>
            </div>
          ) : (
            <div className="hidden md:block" />
          )}
        </motion.div>

        {/* CENTER */}
        <motion.div variants={item} className="text-center md:col-span-1">
          {eyebrow && (
            <div className="mb-2">
              <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#00e6a9] bg-white/6 rounded-full">
                {eyebrow}
              </span>
            </div>
          )}

          <h3 className="text-white text-xl md:text-3xl font-extrabold leading-tight">{title}</h3>

          {subtitle && <p className="mt-3 text-sm md:text-base text-gray-300 max-w-xl mx-auto">{subtitle}</p>}

          {/* CTAs */}
          {ctas && ctas.length > 0 && (
            <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
              {ctas.map((c, i) => {
                const primary = c.variant !== "ghost";
                return (
                  <motion.button
                    key={i}
                    whileHover={{ translateY: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={c.onClick}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-shadow focus:outline-none ${
                      primary
                        ? "bg-[#00e6a9] text-black shadow-[0_10px_30px_rgba(0,230,169,0.08)]"
                        : "bg-white/6 text-white border border-white/6"
                    }`}
                  >
                    {c.label}
                  </motion.button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* RIGHT STAT */}
        <motion.div variants={item} className="md:col-span-1 flex items-center justify-end">
          {statRight ? (
            <div className="text-right">
              <div className="text-3xl md:text-4xl font-bold text-white leading-none">{statRight.value}</div>
              <div className="text-xs text-gray-400 mt-1">{statRight.label}</div>
            </div>
          ) : (
            <div className="hidden md:block" />
          )}
        </motion.div>
      </div>

      {/* thin accent line with soft shimmer */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-6 h-px bg-gradient-to-r from-transparent via-[#00e6a980] to-transparent"
      />

      <motion.p variants={item} className="mt-4 text-xs text-gray-400">
        Tip: small consistent actions compound. Hover the buttons to see subtle motion.
      </motion.p>
    </motion.section>
  );
}
