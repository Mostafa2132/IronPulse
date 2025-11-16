import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>IronPulse | Page Not Found</title>
      </Helmet>
      <section className="flex flex-col items-center justify-center min-h-screen bg-[#050709] text-white px-6 relative overflow-hidden">
        {/* Glow background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,178,0.1),transparent_70%)]"></div>

        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-7xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark mb-6"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold mb-4 text-gray-200"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 mb-8 text-center max-w-md"
        >
          Oops! Looks like you’ve ventured into uncharted territory. Let’s take
          you back home.
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00FFB2" }}
          className=""
        ></motion.div>
        <Link
          to="/"
          className="px-8 py-3 z-40 bg-primary text-black font-semibold rounded-lg uppercase tracking-wide hover:bg-[#00d9a2] transition-all"
        >
          Go Home
        </Link>
      </section>
    </>
  );
}
