// components/HeroSection.jsx
import { motion } from "framer-motion"
import { Dumbbell, Flame, Power } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg">
      {/* 🔥 BACKGROUND GRADIENTS + BLURS */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-[35rem] h-[35rem] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-primary-dark/20 blur-[130px] rounded-full animate-pulse" />
      </div>

      {/* 💪 CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-white/10 backdrop-blur-md border border-white/10"
        >
          <Flame className="w-4 h-4 text-accent" />
          <span className="text-xs font-semibold uppercase text-white tracking-wider">
            Transform Your Power
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight"
        >
          Unleash <span className="text-primary">Your Strength</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-5 text-gray-400 text-sm sm:text-base max-w-xl mx-auto"
        >
          Discover targeted exercises, track your progress, and build the body you’ve always dreamed of. 
          Every rep, every move — perfectly guided.
        </motion.p>

        {/* ⚡ CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <motion.a
            href="#exercises"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-[#00c2ff] text-black font-semibold text-sm shadow-[0_8px_30px_rgba(0,255,178,0.15)] transition"
          >
            Explore Exercises
          </motion.a>

          <motion.a
            href="#plans"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition"
          >
            View Workout Plans
          </motion.a>
        </motion.div>
      </div>

      {/* 🏋️‍♂️ DECORATIVE ICONS FLOATING */}
      <motion.div
        className="absolute top-20 left-10 text-primary/20"
        animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Dumbbell className="w-16 h-16" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-10 text-primary/20"
        animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Dumbbell className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="absolute bottom-24 right-10 text-accent/25"
        animate={{ y: [0, 12, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Flame className="w-14 h-14" />
      </motion.div>
      <motion.div
        className="absolute top-24 right-10 text-accent/25"
        animate={{ y: [0, 12, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Power className="w-14 h-14" />
      </motion.div>
    </section>
  )
}
