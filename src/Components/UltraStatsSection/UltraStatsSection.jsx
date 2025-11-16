// components/UltraStatsSection.jsx
import React, { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Activity, Zap, Clock8, Medal } from "lucide-react"; // 👈 أيقونات جديدة (أكثر احترافية)

/**
 * UltraStatsSection (Enhanced Version)
 * - Refined icons
 * - Polished color gradients
 * - Smooth motion interactions
 * - Perfectly responsive
 */

const ITEMS = [
  {
    id: 1,
    Icon: Activity,
    title: "Total Workouts",
    value: 1560,
    suffix: "+",
    desc: "Intense sessions tracked & logged",
    accentFrom: "#00ffb2",
    accentTo: "#00c2ff",
  },
  {
    id: 2,
    Icon: Zap,
    title: "Calories Burned",
    value: 92500,
    suffix: "+",
    desc: "Energy spent across all challenges",
    accentFrom: "#ff007c",
    accentTo: "#ff7a5a",
  },
  {
    id: 3,
    Icon: Clock8,
    title: "Active Minutes",
    value: 27400,
    suffix: "+",
    desc: "Time under tension that counts",
    accentFrom: "#00bfff",
    accentTo: "#00ffb2",
  },
  {
    id: 4,
    Icon: Medal,
    title: "Goals Crushed",
    value: 820,
    suffix: "+",
    desc: "Users smashing milestones every day",
    accentFrom: "#ffd54f",
    accentTo: "#ffb84d",
  },
];

function AnimatedCounter({ to, suffix = "", duration = 1.1 }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 22, mass: 0.6 });
  const [display, setDisplay] = React.useState("0");

  useEffect(() => {
    mv.set(to);
    const un = spring.on("change", (v) => {
      const rounded = Math.round(v).toLocaleString();
      setDisplay(`${rounded}${suffix}`);
    });
    return () => un();
  }, [to]);

  return (
    <span className="text-2xl md:text-3xl font-extrabold text-white leading-none">
      {display}
    </span>
  );
}

export default function UltraStatsSection({ items = ITEMS }) {
  return (
    <section className="relative py-20 bg-gradient-to-b from-[#050607] via-[#0b0e12] to-[#0e1318] overflow-hidden">
      {/* Ambient Glow Background */}
      <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-[-15%] top-[-25%] w-[40%] h-[60%] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,255,178,0.05),transparent_60%)] blur-[60px]" />
        <div className="absolute right-[-10%] bottom-[-25%] w-[48%] h-[70%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,0,124,0.05),transparent_60%)] blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Strength in Every Move
            </h2>
            <p className="text-gray-400 mt-3 max-w-lg">
              Push limits, track results, and dominate your fitness journey.
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <button className="px-4 py-2 rounded-full bg-gradient-to-r from-[#00ffb2] to-[#00c2ff] text-black font-semibold shadow-lg hover:scale-[1.05] transition-all">
              Start Training
            </button>
            <button className="px-4 py-2 rounded-full border border-white/10 text-white hover:bg-white/10 transition-all">
              View Stats
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, idx) => (
            <StatCard key={it.id} item={it} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ item, index }) {
  const ref = useRef(null);
  const mvX = useMotionValue(0.5);
  const mvY = useMotionValue(0.5);
  const rotateX = useTransform(mvY, (v) => (v - 0.5) * 6);
  const rotateY = useTransform(mvX, (v) => (v - 0.5) * -8);
  const glareX = useTransform(mvX, (v) => `${(v - 0.5) * 40 + 50}%`);
  const glareY = useTransform(mvY, (v) => `${(v - 0.5) * 40 + 20}%`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX ?? (e.touches?.[0]?.clientX)) - rect.left) / rect.width;
      const y = ((e.clientY ?? (e.touches?.[0]?.clientY)) - rect.top) / rect.height;
      mvX.set(x);
      mvY.set(y);
    };
    const onLeave = () => {
      mvX.set(0.5);
      mvY.set(0.5);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.07 }}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className="relative rounded-2xl p-6 bg-[#10141a]/80 border border-white/5 backdrop-blur-md shadow-xl hover:shadow-[0_0_25px_rgba(0,255,178,0.15)] transition-all duration-300"
    >
      {/* moving glare */}
      <motion.div
        style={{ left: glareX, top: glareY }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div
          style={{
            width: "250%",
            height: "250%",
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.04), transparent 30%)`,
          }}
        />
      </motion.div>

      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <motion.div
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.15, rotate: 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className="p-3 rounded-xl shadow-inner"
          style={{
            background: `linear-gradient(180deg, ${item.accentFrom}, ${item.accentTo})`,
          }}
        >
          <item.Icon className="w-6 h-6 text-black" />
        </motion.div>

        <div>
          <h3 className="text-sm text-gray-300">{item.title}</h3>
          <AnimatedCounter to={item.value} suffix={item.suffix} />
        </div>
      </div>

      <p className="text-gray-400 text-sm">{item.desc}</p>

      {/* Sparkline */}
      <svg
        viewBox="0 0 120 36"
        className="w-full h-9 mt-4"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id={`g-${item.id}`} x1="0" x2="1">
            <stop offset="0%" stopColor={item.accentFrom} stopOpacity="0.7" />
            <stop offset="100%" stopColor={item.accentTo} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M0 24 C20 8, 40 34, 60 20 C80 10, 100 30, 120 18"
          stroke={`url(#g-${item.id})`}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <motion.circle
          r="2.6"
          fill={item.accentFrom}
          initial={{ cx: 0 }}
          animate={{ cx: [0, 120] }}
          transition={{ repeat: Infinity, duration: 4.6, ease: "linear" }}
          cy="22"
        />
      </svg>
    </motion.article>
  );
}
