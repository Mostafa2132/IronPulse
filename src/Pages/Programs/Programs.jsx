// src/Pages/Programs/Programs.jsx

import { motion } from "framer-motion"; // Animation library
import { Link } from "react-router-dom"; // Navigation links
import { Helmet } from "react-helmet"; // SEO & page titles

// Importing Lucide icons
import { Bolt, Dumbbell, Flame, Heart } from "lucide-react";

// Importing programs data (list of all programs)
import { programsData } from "../../Data/Data";

export default function Programs() {
  // ============================================================
  // Icon Mapping:
  // The data file stores icon names as strings ("Dumbbell", "Bolt"...)
  // So we map these string names to actual imported icon components.
  // ============================================================
  const iconsMap = {
    Dumbbell,
    Bolt,
    Flame,
    Heart,
  };

  console.log(programsData); // Debug: verify the data loaded correctly

  return (
    <>
      {/* ============================================================
          📌 Page SEO Metadata
      ============================================================ */}
      <Helmet>
        <title>IronPulse | Programs</title>
      </Helmet>

      {/* ============================================================
          🏋️‍♂️ Programs Page Container
          - Background
          - Spacing
          - Overall page structure
      ============================================================ */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">

        {/* ============================================================
            🧨 Page Hero Title + Subtitle
        ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1
            className="text-5xl md:text-6xl font-extrabold uppercase
                       bg-gradient-to-r from-primary to-primary-dark
                       text-transparent bg-clip-text mb-4"
          >
            Programs
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Explore our curated fitness programs designed to take your workouts
            to the next level.
          </p>
        </motion.div>

        {/* ============================================================
            🧱 Programs Grid
            - Responsive grid
            - Iterates over programsData[]
        ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {programsData?.map((program, idx) => {
            // Get the actual icon component from the icon name string
            const Icon = iconsMap[program.icon];

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center bg-[#0b0c10]/70 backdrop-blur-sm
                           border border-[rgba(255,255,255,0.08)]
                           rounded-2xl p-8 shadow-md
                           hover:shadow-[0_0_25px_rgba(0,255,178,0.3)]
                           transition-transform duration-300 hover:scale-105
                           text-center"
              >
                {/* ============================================================
                    🔥 Program Icon
                ============================================================ */}
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-primary" />
                </div>

                {/* ============================================================
                    📝 Program Title + Description
                ============================================================ */}
                <h2 className="text-xl md:text-2xl font-bold mb-2 capitalize">
                  {program.name}
                </h2>

                <p className="text-gray-300 text-sm md:text-base mb-4">
                  {program.description}
                </p>

                {/* ============================================================
                    👉 View Program Button
                ============================================================ */}
                <Link
                  className="mt-auto inline-block bg-primary/20 text-primary
                             font-semibold px-6 py-2 rounded-full
                             hover:bg-primary/40 transition-colors duration-300"
                >
                  View Program
                </Link>
              </motion.div>
            );
          })}

        </div>
      </section>
    </>
  );
}
