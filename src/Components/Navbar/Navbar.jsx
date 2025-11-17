import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Menu, Search, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: 1, label: "Home", href: "/" },
    { id: 2, label: "Programs", href: "/programs" },
    { id: 3, label: "Trainers", href: "/trainers" },
    { id: 4, label: "Plans", href: "/plans" },
    { id: 5, label: "Contact", href: "/contact" },
  ];

  const { data, isLoading } = useQuery({
    queryKey: ["searchData", searchQuery],
    queryFn: async () => {
      const res = await fetch(
        `https://www.exercisedb.dev/api/v1/exercises/search?q=${searchQuery}&limit=20`
      );
      return res.json();
    },
    enabled: searchOpen && searchQuery.length > 2,
  });
  const filtered = data?.data.filter((item) =>
    item.targetMuscles?.some((muscle) =>
      muscle.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0b0f14]/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-white font-extrabold text-xl tracking-wide"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Dumbbell className="text-primary w-6 h-6" />
          <span>IronPulse</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
          {navLinks.map((link) => (
            <motion.li
              key={link.id}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <NavLink
                to={link.href}
                // className="hover:text-primary transition-colors duration-300"
                className={({ isActive }) =>
                  `hover:text-primary transition-colors duration-300 ${
                    isActive && "text-primary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </motion.li>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Search
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchQuery("");
            }}
            className="w-6 h-6 text-white hover:text-primary cursor-pointer transition-colors duration-300"
          />
        </div>
        {searchOpen && (
          <div className="absolute top-full right-6 mt-2 w-80 bg-[#0b0f14]/95 backdrop-blur-lg border border-white/10 rounded-md p-4">
            {/* Search input */}
            <input
              type="search"
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              placeholder="Search exercises..."
              className="w-full px-3 py-2 rounded-md bg-[#1a1f27] text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {/* Results */}
            <div className="mt-3 max-h-64 overflow-y-auto custom-scroll">
              {isLoading && <p className="text-gray-400 text-sm">Loading…</p>}

              {!isLoading &&
                searchQuery.length > 2 &&
                filtered.length === 0 && (
                  <p className="text-red-400 text-sm">No results found.</p>
                )}

              {!isLoading &&
                filtered?.map((item) => (
                  <Link
                    to={`/exById/${encodeURIComponent(item.exerciseId)}`}
                    key={item.exerciseId}
                    className="flex items-center gap-3 mb-2 p-3 rounded-lg bg-[#161b22] hover:bg-[#1f252e] transition-all duration-300 cursor-pointer border border-white/5 hover:border-primary/40 group"
                  >
                    {/* Image */}
                    <img
                      src={item.gifUrl}
                      alt={item.name}
                      className="w-14 h-14 rounded-md object-cover border border-white/10 group-hover:scale-110 transition-all duration-300"
                    />

                    {/* Text Content */}
                    <div className="flex flex-col">
                      <p className="text-white font-semibold text-sm capitalize group-hover:text-primary transition-all">
                        {item.name}
                      </p>

                      <p className="text-gray-400 text-xs capitalize">
                        Target:{" "}
                        <span className="text-gray-300">
                          {item.targetMuscles?.[0]}
                        </span>
                      </p>

                      <p className="text-gray-500 text-xs capitalize">
                        Equipment:{" "}
                        <span className="text-gray-300">
                          {item.equipments?.[0]}
                        </span>
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#0b0f14]/95 backdrop-blur-lg border-t border-white/10"
          >
            <ul className="flex flex-col gap-4 p-6 text-gray-200 text-lg font-medium">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="block py-2 hover:text-primary transition-colors duration-300"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Search
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="w-6 h-6 text-white hover:text-primary cursor-pointer transition-colors duration-300"
                />
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
