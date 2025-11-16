// components/SuperStatsSection.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Dumbbell, Flame, Timer, Trophy } from "lucide-react";

const STAT_ITEMS = [
  {
    id: 1,
    Icon: Dumbbell,
    title: "Exercises Tracked",
    value: 1340,
    suffix: "+",
    desc: "From abs to full-body routines",
    accent: "bg-gradient-to-br from-primary to-[#00c2ff]",
  },
  {
    id: 2,
    Icon: Flame,
    title: "Calories Burned",
    value: 85000,
    suffix: "+",
    desc: "Tracked across workouts",
    accent: "bg-gradient-to-br from-accent to-[#ff7a5a]",
  },
  {
    id: 3,
    Icon: Timer,
    title: "Workout Minutes",
    value: 24000,
    suffix: "+",
    desc: "Logged training time",
    accent: "bg-gradient-to-br from-[#00bfff] to-primary",
  },
  {
    id: 4,
    Icon: Trophy,
    title: "Goals Achieved",
    value: 730,
    suffix: "+",
    desc: "Users smashed their milestones",
    accent: "bg-gradient-to-br from-[#ffd54f] to-[#ffb84d]",
  },
];

function AnimatedNumber({ n, suffix = "", duration = 1.2, format = true }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 20, mass: 0.6 });
  const display = useTransform(spring, (v) => {
    const int = Math.round(v);
    if (!format) return `${int}${suffix}`;
    return `${int.toLocaleString()}${suffix}`;
  });

  useEffect(() => {
    mv.set(n);
  }, [n]);

  const [value, setValue] = React.useState("0");
  useEffect(() => {
    const unsub = display.on("change", (v) => setValue(v));
    return unsub;
  }, [display]);

  return <span className="text-2xl md:text-3xl font-extrabold text-white">{value}</span>;
}

export default function SuperStatsSection() {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });

  // ✅ تحديد حدود السحب الفعلية بناءً على عرض المحتوى
  useEffect(() => {
    const updateConstraints = () => {
      if (sliderRef.current && containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const contentWidth = sliderRef.current.scrollWidth;
        const dragLimit = contentWidth > containerWidth ? containerWidth - contentWidth : 0;
        setConstraints({ left: dragLimit, right: 0 });
      }
    };

    updateConstraints();
    window.addEventListener("resize", updateConstraints);
    return () => window.removeEventListener("resize", updateConstraints);
  }, []);

  const cardVariants = {
    initial: { opacity: 0, y: 16, scale: 0.98 },
    enter: (i) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" } }),
    hover: { scale: 1.02 },
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#07090c] to-[#0b0f14] overflow-hidden">
      {/* soft radial background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute left-0 top-0 w-1/2 h-full" style={{ background: "radial-gradient(circle at 20% 30%, rgba(0,255,178,0.04), transparent 25%)" }} />
        <div className="absolute right-0 bottom-0 w-1/2 h-full" style={{ background: "radial-gradient(circle at 80% 70%, rgba(255,0,124,0.03), transparent 25%)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Power in Every Rep</h2>
            <p className="text-gray-400 mt-2 max-w-xl">Track progress, set goals, and see your growth — in real time.</p>
          </div>

          <div className="flex gap-3 items-center">
            <button className="px-3 py-2 rounded-full bg-gradient-to-r from-primary to-[#00c2ff] text-black font-semibold shadow-md transform-gpu hover:scale-[1.03]">
              New Plan
            </button>
            <button className="px-3 py-2 rounded-full bg-white/6 text-white border border-white/6 hover:bg-white/8">
              Export
            </button>
          </div>
        </div>

        {/* ✅ Draggable safe zone */}
        <div className="relative overflow-hidden" ref={containerRef}>
          <motion.div
            ref={sliderRef}
            className="flex gap-6 md:gap-8 pb-2 touch-pan-y cursor-grab"
            drag="x"
            dragConstraints={constraints}
            dragElastic={0.15}
            whileTap={{ cursor: "grabbing" }}
          >
            <AnimatePresence initial={false}>
              {STAT_ITEMS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  custom={idx}
                  variants={cardVariants}
                  initial="initial"
                  animate="enter"
                  whileHover="hover"
                  className="min-w-[18rem] md:min-w-[20rem] flex-shrink-0 p-6 rounded-2xl bg-[#0f1418]/70 border border-[rgba(255,255,255,0.04)] backdrop-blur-md shadow-lg hover:shadow-[0_20px_60px_rgba(0,255,178,0.06)] transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl ${item.accent} shadow-sm`} style={{ boxShadow: "inset 0 -8px 24px rgba(0,0,0,0.45)" }}>
                        <item.Icon className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">{item.title}</div>
                        <div className="mt-1">
                          <AnimatedNumber n={item.value} suffix={item.suffix} />
                        </div>
                      </div>
                    </div>

                    <motion.div initial={{ opacity: 0, x: 6 }} whileHover={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="hidden md:flex flex-col items-end text-right">
                      <div className="text-sm text-white font-semibold">{Math.round(item.value / 100)}</div>
                      <div className="text-xs text-gray-400 mt-1">per week</div>
                    </motion.div>
                  </div>

                  <p className="text-sm text-gray-300 mt-4">{item.desc}</p>

                  <div className="mt-5">
                    <Sparkline accent={item.accent} />
                  </div>

                  <motion.div
                    initial={{ width: "6rem", opacity: 0.18 }}
                    whileHover={{ width: "100%", opacity: 0.9 }}
                    transition={{ duration: 0.45 }}
                    className="mt-4 h-1 rounded-full bg-gradient-to-r from-transparent to-transparent"
                    style={{ backgroundImage: "linear-gradient(90deg,#00ffb2 0%, rgba(0,255,178,0.06) 35%, rgba(255,0,124,0.06) 75%)" }}
                  />
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Sparkline() {
  const path = "M0 24 C20 8, 40 34, 60 20 C80 10, 100 30, 120 18";
  return (
    <svg viewBox="0 0 120 36" className="w-full h-9" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sG" x1="0" x2="1">
          <stop offset="0%" stopColor="#00FFB2" />
          <stop offset="100%" stopColor="#FF007C" />
        </linearGradient>
      </defs>
      <motion.path d={path} fill="none" stroke="url(#sG)" strokeWidth="2.2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: "easeOut" }} />
      <motion.circle r="2.6" fill="#00FFB2" initial={{ cx: 0 }} animate={{ cx: [0, 120] }} transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }} cy="22" />
    </svg>
  );
}
