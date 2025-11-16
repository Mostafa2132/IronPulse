// components/LoadingScreen.jsx
import { motion } from "framer-motion"
import { Dumbbell } from "lucide-react"

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0c12] overflow-hidden">
      {/* خلفيات متحركة خفيفة */}
      <motion.div
        className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-primary/20 blur-[100px] rounded-full"
        animate={{ x: [0, 10, -10, 0], y: [0, 10, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-[35rem] h-[35rem] bg-[#ff007c]/20 blur-[120px] rounded-full"
        animate={{ x: [0, -12, 12, 0], y: [0, -8, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* أيقونة الدمبل المتحركة */}
      <motion.div
        initial={{ scale: 0.8, rotate: 0 }}
        animate={{ scale: [0.8, 1.1, 0.8], rotate: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <Dumbbell className="w-16 h-16 text-primary" />
        <motion.div
          className="absolute inset-0 blur-lg bg-primary/40 rounded-full"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>

      {/* نص متحرك */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: [0, 1, 0.7, 1], y: [10, 0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-6 text-white text-lg sm:text-xl font-semibold tracking-widest"
      >
        Loading <span className="text-primary">Gains...</span>
      </motion.h2>

      {/* شريط تحميل متوهّج */}
      <motion.div
        className="mt-8 w-48 h-1.5 rounded-full bg-white/10 overflow-hidden"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-primary-dark to-[#ff007c]"
          initial={{ x: "-100%" }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  )
}
