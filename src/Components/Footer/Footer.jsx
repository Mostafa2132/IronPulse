// components/SuperFooter.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FacebookIcon, Instagram, TwitterIcon } from "lucide-react";

/**
 * SuperFooter — a high-impact footer component
 * - Tailwind CSS required
 * - Framer Motion for micro-interactions
 *
 * Props (optional):
 *  - logoText (string)
 *  - year (number)
 *  - links (object: { product: [], company: [], resources: [], legal: [] })
 *  - onSubscribe(email) => Promise or function (optional)
 *
 * Usage:
 * <SuperFooter logoText="BrandName" />
 */

export default function Footer({
  logoText = "IronPulse ",
  year = new Date().getFullYear(),
  onSubscribe,
}) {
  // form state
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  // back to top visibility
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const validateEmail = (e) =>
    String(e)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      if (onSubscribe) {
        await onSubscribe(email);
      } else {
        // fake delay to simulate API
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError("Subscription failed. Try again later.");
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // default links
  const defaultLinks = {
    product: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/changelog" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
    resources: [
      { label: "Blog", href: "/blog" },
      { label: "Guides", href: "/guides" },
      { label: "Support", href: "/support" },
    ],
    legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  };

  const L = { ...defaultLinks };

  return (
    <footer className="relative bg-[#05070a] text-white mt-16">
      {/* top decorative neon wave */}
      <div className="pointer-events-none -mt-1">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-14"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="g" x1="0" x2="1">
              <stop offset="0%" stopColor="#00ffb2" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#00c2ff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ff4f9b" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M0 30 C300 0, 600 60, 900 30 C1200 0, 1440 60,1440 60 L1440 0 L0 0 Z"
            fill="url(#g)"
          ></path>
        </svg>
      </div>

      <div className="max-w-[84rem] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* brand & social */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-[0_8px_30px_rgba(0,255,178,0.06)]"
                style={{
                  background: "linear-gradient(135deg,#001f15,#002447)",
                }}
              >
                {/* mini logo  */}
                <img src="/imgs/logo.jpg" alt="" />
              </div>
              <div>
                <div className="text-xl font-bold">{logoText}</div>
                <div className="text-xs text-gray-400">
                  Train smarter. Look sharper. Perform better.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* social icons */}
              <div className="size-12 cursor-pointer bg-white text-black rounded-lg flex items-center justify-center ">
                <FacebookIcon className="hover:text-sky-500  duration-150" />
              </div>
              <div className="size-12 cursor-pointer bg-white text-black rounded-lg flex items-center justify-center ">
                <TwitterIcon className="hover:text-sky-700  duration-150" />
              </div>
              <div className="size-12 cursor-pointer bg-white text-black rounded-lg flex items-center justify-center ">
                <Instagram className="hover:text-pink-600  duration-150" />
              </div>

              {/* <Instagram/> */}
            </div>

            <div className="mt-4 text-xs text-gray-400">
              Built By <span className="text-primary">Mostafa M.Ebrahem </span>♥ — high-performance UI components. ©{" "}
              {year} {logoText}
            </div>
          </div>

          {/* links columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:col-span-2">
            <LinksColumn title="Product" items={L.product || []} />
            <LinksColumn title="Company" items={L.company || []} />
            <LinksColumn title="Resources" items={L.resources || []} />
            <LinksColumn title="Legal" items={L.legal || []} />
          </div>

          {/* newsletter */}
          <div className="md:col-span-1">
            <h4 className="text-white text-lg font-semibold">
              Stay in the loop
            </h4>
            <p className="text-sm text-gray-300 mt-2">
              Get pro training tips, updates and early releases — no spam.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex items-center gap-3"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 bg-[#061018] border border-white/6 placeholder-gray-400 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                aria-label="Email address"
              />
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark text-black font-semibold shadow-md"
                aria-label="Subscribe"
              >
                {status === "loading" ? "..." : "Subscribe"}
              </motion.button>
            </form>

            <div className="mt-3">
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-green-400"
                  >
                    Subscribed — check your inbox!
                  </motion.div>
                )}
                {status === "error" && error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-rose-400"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-6 text-xs text-gray-500">
              We respect your privacy. Unsubscribe at any time.
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/6">
        <div className="max-w-[84rem] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <div>
            © {year} {logoText}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="/sitemap" className="hover:underline">
              Sitemap
            </a>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
            <a href="/support" className="hover:underline">
              Support
            </a>
          </div>
        </div>
      </div>

      {/* back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleBackToTop}
            className="fixed right-6 bottom-6 z-50 bg-[#041014]/80 backdrop-blur-md border border-white/6 p-3 rounded-full shadow-lg"
            aria-label="Back to top"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white"
            >
              <path d="M12 5l7 7H5l7-7z" fill="#00ffb2" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );

  // ---- subcomponents ----
  function LinksColumn({ title, items = [] }) {
    return (
      <div>
        <h5 className="text-sm font-semibold text-primary mb-3">{title}</h5>
        <ul className="flex flex-col gap-2">
          {items.map((it, i) => (
            <li key={i}>
              <a
                href={it.href || "#"}
                className="text-gray-400 text-sm hover:text-primary transition"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }


}
