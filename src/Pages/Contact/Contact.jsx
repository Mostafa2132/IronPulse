// src/Pages/Contact/Contact.jsx

import { motion } from "framer-motion";
import { FileAxis3D, Mail, MapPin, Phone } from "lucide-react";
import { Helmet } from "react-helmet";

export default function Contact() {
  return (
    <>
      {/* === Page Title (SEO) === */}
      <Helmet>
        <title>IronPulse | Contact</title>
      </Helmet>

      {/* === Page Wrapper === */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">
        
        {/* === Hero Section === */}
        <motion.div
          initial={{ opacity: 0, y: -50 }} // fade-in & slide-down animation
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Page Heading */}
          <h1
            className="text-5xl md:text-6xl font-extrabold uppercase
                       bg-gradient-to-r from-primary to-primary-dark text-transparent bg-clip-text mb-4"
          >
            Contact Us
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            Have a question or want to get in touch? Fill out the form below or
            use our contact info.
          </p>
        </motion.div>

        {/* === Contact Grid (Form + Info) === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* === Contact Form === */}
          <motion.form
            initial={{ opacity: 0, x: -50 }} // fade-in & slide-left
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 bg-[#0b0c10]/70 backdrop-blur-md p-8 rounded-2xl shadow-lg"
          >
            {/* Name Field */}
            <input
              type="text"
              placeholder="Your Name"
              className="bg-[#0a0e12]/50 placeholder-gray-400 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            {/* Email Field */}
            <input
              type="email"
              placeholder="Your Email"
              className="bg-[#0a0e12]/50 placeholder-gray-400 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            {/* Subject Field */}
            <input
              type="text"
              placeholder="Subject"
              className="bg-[#0a0e12]/50 placeholder-gray-400 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            {/* Message Field */}
            <textarea
              rows={5}
              placeholder="Your Message"
              className="bg-[#0a0e12]/50 placeholder-gray-400 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
            />
            {/* Submit Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-primary to-primary-dark text-black font-bold px-6 py-3 rounded-full
                       hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,178,0.5)] transition-all duration-300"
            >
              Send Message
            </button>
          </motion.form>

          {/* === Contact Info Section === */}
          <motion.div
            initial={{ opacity: 0, x: 50 }} // fade-in & slide-right
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 bg-[#0b0c10]/70 backdrop-blur-md p-8 rounded-2xl shadow-lg"
          >
            {/* Section Heading */}
            <h2 className="text-2xl font-bold text-primary mb-4">
              Get in Touch
            </h2>

            {/* Info Subtitle */}
            <p className="text-gray-300">
              We are here to help you. Contact us through any of the methods
              below:
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-3 mt-4">
              {/* Email */}
              <p className="flex items-center gap-2 text-gray-200">
                <span className="font-semibold flex items-center gap-2">
                  <Mail className="text-primary w-5" /> Email:
                </span>{" "}
                info@fitnessgym.com
              </p>
              {/* Phone */}
              <p className="flex items-center gap-2 text-gray-200">
                <span className="font-semibold flex items-center gap-2">
                  <Phone className="text-primary w-5" /> Phone:
                </span>{" "}
                +20 123 456 789
              </p>
              {/* Address */}
              <p className="flex items-center gap-2 text-gray-200">
                <span className="font-semibold flex items-center gap-2">
                  <MapPin className="text-primary w-5" /> Address:
                </span>{" "}
                123 Fitness Street, Cairo, Egypt
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
