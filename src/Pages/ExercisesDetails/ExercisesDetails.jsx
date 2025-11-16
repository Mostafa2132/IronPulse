import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Loading from "../../Components/Loading/Loading";
import { Dumbbell, Flame, Timer, Target } from "lucide-react";
import { useState } from "react";
import { Helmet } from "react-helmet";

export default function ExercisesDetails() {
  const { muscle } = useParams(); // Get muscle from URL params
  const [page, setPage] = useState(1); // Pagination state
  const itemsPerPage = 10;

  // === Fetch exercises data using React Query ===
  const { data, isLoading, isError } = useQuery({
    queryKey: ["exercises", muscle, page],
    queryFn: async () => {
      const res = await fetch(
        `https://www.exercisedb.dev/api/v1/muscles/${muscle}/exercises?offset=${
          (page - 1) * itemsPerPage
        }&limit=${itemsPerPage}&includeSecondary=false`
      );
      return res.json();
    },
    enabled: !!muscle, // only fetch if muscle is defined
    keepPreviousData: true, // keep old data while fetching new
    staleTime: 1000 * 60 * 60, // cache for 1 hour
  });

  if (isLoading) return <Loading />; // show loading component
  if (isError)
    return (
      <div className="py-20 text-center text-red-400">
        ⚠️ Failed to load exercises for{" "}
        <span className="capitalize">{muscle}</span>.
      </div>
    );

  // Destructure fetched data
  const exercises = data?.data || [];
  const metadata = data?.metadata || { currentPage: page, totalPages: 1 };

  return (
    <>
      {/* === Page SEO / Title === */}
      <Helmet>
        <title>IronPulse | {muscle} Workouts</title>
      </Helmet>

      {/* === Main Content Section === */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">
        {/* Background Radial Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,178,0.08),transparent_70%)]" />

        {/* Page Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl md:text-5xl font-extrabold uppercase mb-20 bg-gradient-to-r from-primary to-primary-dark text-transparent bg-clip-text"
        >
          {muscle} Workouts
        </motion.h1>

        {/* === Exercises Grid === */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 relative z-10">
          {exercises.map((ex, i) => (
            <motion.div
              key={ex.exerciseId}
              initial={{ opacity: 0, y: 60 }} // fade-in from bottom
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col sm:flex-row bg-[#0a0e12]/80 border border-[#0f171d] rounded-2xl overflow-hidden hover:shadow-[0_0_25px_rgba(0,255,178,0.1)] transition-all duration-500"
            >
              {/* Exercise Image */}
              <motion.div
                className="sm:w-full lg:w-1/2 bg-black flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={ex.gifUrl}
                  alt={ex.name}
                  className="w-full h-[320px] object-contain p-4"
                />
              </motion.div>

              {/* Exercise Info */}
              <div className="sm:w-full lg:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  {/* Exercise Name */}
                  <h2 className="text-2xl font-bold capitalize text-primary mb-3">
                    {ex.name}
                  </h2>

                  {/* Exercise Details */}
                  <div className="flex flex-col gap-2 text-gray-300 text-sm mb-4">
                    <InfoLine
                      icon={<Target className="w-5 h-5 text-primary" />}
                      label="Target"
                      value={ex.targetMuscles?.join(", ")}
                    />
                    {ex.secondaryMuscles?.length > 0 && (
                      <InfoLine
                        icon={<Flame className="w-5 h-5 text-primary" />}
                        label="Secondary"
                        value={ex.secondaryMuscles.join(", ")}
                      />
                    )}
                    <InfoLine
                      icon={<Dumbbell className="w-5 h-5 text-primary" />}
                      label="Equipment"
                      value={ex.equipments?.join(", ") || "Body weight"}
                    />
                    <InfoLine
                      icon={<Timer className="w-5 h-5 text-primary" />}
                      label="Body Part"
                      value={ex.bodyParts?.join(", ")}
                    />
                  </div>

                  {/* Instructions */}
                  <h3 className="text-lg font-semibold text-gray-100 mb-1">
                    Instructions
                  </h3>
                  <ul className="list-decimal list-inside text-gray-400 text-sm space-y-1">
                    {ex.instructions?.map((step, idx) => (
                      <li key={idx}>{step.replace(/Step:\d+\s*/g, "")}</li>
                    ))}
                  </ul>
                </div>

                {/* Link to Exercise Details Page */}
                <Link
                  whileHover={{ scale: 1.07, boxShadow: "0 0 25px #00FFB2" }}
                  transition={{ duration: 0.3 }}
                  to={`/exById/${encodeURIComponent(ex.exerciseId)}`}
                  className="mt-6 self-start bg-primary text-black font-semibold px-6 py-2 rounded-lg uppercase tracking-wide hover:bg-[#00d9a2] transition-all"
                >
                  Show Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === Pagination Controls === */}
      <div className="mt-16 flex justify-center items-center gap-4">
        <button
          className="px-4 py-2 bg-primary disabled:bg-[#00d9a398] disabled:pointer-events-none disabled:cursor-not-allowed text-black font-semibold rounded-lg hover:bg-[#00d9a2] transition-all"
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>

        <span className="text-white font-medium">
          Page {metadata.currentPage} of {metadata.totalPages}
        </span>

        <button
          className="px-4 py-2 bg-primary disabled:bg-[#00d9a38e] disabled:pointer-events-none disabled:cursor-not-allowed text-black font-semibold rounded-lg hover:bg-[#00d9a2] transition-all"
          onClick={() =>
            setPage((old) => Math.min(old + 1, metadata.totalPages))
          }
          disabled={metadata.currentPage === metadata.totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
}

// === InfoLine Component ===
// Displays a single line of exercise info with icon, label, and value
function InfoLine({ icon, label, value }) {
  return (
    <p className="flex items-center gap-2">
      {icon}
      <span className="text-gray-200 font-medium">{label}:</span>{" "}
      <span>{value}</span>
    </p>
  );
}
