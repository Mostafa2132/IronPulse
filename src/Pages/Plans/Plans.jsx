// src/Pages/Plans/UltimatePlans.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Helmet } from "react-helmet";
import { plansData } from "../../Data/Data";

export default function UltimatePlans() {
  const [hovered, setHovered] = useState(null); // Track hovered card for 3D effect

  return (
    <>
      {/* === Page Title (SEO) === */}
      <Helmet>
        <title>IronPulse | Plans</title>
      </Helmet>

      {/* === Page Wrapper === */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">
        
        {/* === Hero Section === */}
        <motion.div
          initial={{ opacity: 0, y: -50 }} // fade-in & slide-down animation
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Page Heading */}
          <h1
            className="text-5xl md:text-6xl font-extrabold uppercase
                       bg-gradient-to-r from-primary to-primary-dark text-transparent bg-clip-text mb-4"
          >
            Ultimate Fitness Plans
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            Choose the perfect plan tailored for your fitness level and goals.
            Experience interactive, 3D cards with dynamic gradients.
          </p>
        </motion.div>

        {/* === Plans Slider / Cards Section === */}
        <div className="relative flex justify-center items-center gap-8 overflow-x-auto py-10">
          {plansData.map((plan, idx) => (
            
            /* === Individual Plan Card === */
            <motion.div
              key={plan.id}
              onMouseEnter={() => setHovered(plan.id)} // enable 3D hover effect
              onMouseLeave={() => setHovered(null)}
              className="relative flex-shrink-0 w-80 md:w-96 bg-[#0b0c10]/60 backdrop-blur-md rounded-3xl p-8
                       shadow-lg hover:shadow-[0_0_40px_rgba(0,255,178,0.6)]
                       transition-transform duration-300 cursor-pointer"
              style={{
                transform:
                  hovered === plan.id
                    ? "rotateY(5deg) scale(1.05)" // 3D tilt + scale effect
                    : "rotateY(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              {/* === Animated Gradient Overlay === */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/20 via-primary-dark/10 to-transparent pointer-events-none animate-gradient-slow"></div>

              {/* === Badge (Optional) === */}
              {plan.badge && (
                <span className="absolute top-4 right-4 bg-primary text-black px-3 py-1 rounded-full text-xs font-semibold uppercase z-10">
                  {plan.badge}
                </span>
              )}

              {/* === Plan Info === */}
              <h2 className="text-2xl md:text-3xl font-bold mb-2 z-10 relative">
                {plan.name}
              </h2>
              <p className="text-primary font-bold text-xl md:text-2xl mb-1 z-10 relative">
                {plan.price}
              </p>
              <p className="text-gray-400 text-sm md:text-base mb-4 z-10 relative">
                {plan.duration}
              </p>
              <p className="text-gray-300 text-sm mb-6 z-10 relative">
                {plan.description}
              </p>

              {/* === Features List === */}
              <ul className="flex flex-col gap-2 mb-6 z-10 relative">
                {plan.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-gray-300 text-sm md:text-base"
                  >
                    <Check className="w-4 h-4 text-primary animate-pulse" />{" "}
                    {feat}
                  </li>
                ))}
              </ul>

              {/* === Subscribe Button === */}
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px #00FFB2" }}
                transition={{ duration: 0.3 }}
                // href={`/subscribe/${plan.id}`}
                className="mt-auto inline-block text-center bg-gradient-to-r from-primary/30 to-primary-dark/30
                         text-primary font-bold px-6 py-3 rounded-full
                         hover:from-primary hover:to-primary-dark hover:text-black
                         transition-all duration-300 relative z-10"
              >
                Subscribe Now
              </motion.a>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
