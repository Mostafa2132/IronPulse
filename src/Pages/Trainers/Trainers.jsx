// src/Pages/Trainers/Trainers.jsx

import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { trainersData } from "../../Data/Data";

export default function Trainers() {
  return (
    <>
      {/* === Page Title (SEO) === */}
      <Helmet>
        <title>IronPulse | Trainers</title>
      </Helmet>

      {/* === Page Wrapper === */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">
        
        {/* === Hero Section === */}
        <motion.div
          initial={{ opacity: 0, y: -50 }} // fade-in & slide-down effect
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Page Heading */}
          <h1
            className="text-5xl md:text-6xl font-extrabold uppercase
                       bg-gradient-to-r from-primary to-primary-dark text-transparent bg-clip-text mb-4"
          >
            Trainers
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Meet our professional trainers who will guide you to achieve your
            fitness goals.
          </p>
        </motion.div>

        {/* === Trainers Cards Grid === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainersData?.map((trainer, idx) => (
            
            /* === Trainer Card === */
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }} // animate card on load
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }} // stagger animation
              className="flex flex-col items-center bg-[#0b0c10]/70 backdrop-blur-sm border border-[rgba(255,255,255,0.08)]
                       rounded-2xl p-6 shadow-md hover:shadow-[0_0_25px_rgba(0,255,178,0.3)]
                       transition-transform duration-300 text-center"
            >
              {/* === Avatar Placeholder with Trainer Initials === */}
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary mb-4">
                {trainer.name
                  .split(" ") // split words
                  .map((n) => n[0]) // take first letter
                  .join("")}        
              </div>

              {/* === Trainer Name === */}
              <h2 className="text-xl md:text-2xl font-bold mb-1">
                {trainer.name}
              </h2>

              {/* === Trainer Specialty === */}
              <p className="text-gray-300 text-sm md:text-base">
                {trainer.specialty}
              </p>

              {/* === Experience Years === */}
              <p className="text-gray-400 text-xs mt-1">
                {trainer.experience}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
