import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import Loading from "../../Components/Loading/Loading";
import { motion } from "framer-motion";
import { Dumbbell, Flame, Target, Timer } from "lucide-react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Helmet } from "react-helmet";

export default function ExercisesById() {
  const { id } = useParams(); // Get exercise ID from URL

  // === 1️⃣ Fetch Exercise Data ===
  const { data, isLoading, isError } = useQuery({
    queryKey: ["exercise", id],
    queryFn: async () => {
      const res = await fetch(`https://www.exercisedb.dev/api/v1/exercises/${id}`);
      return res.json();
    },
    enabled: !!id, // only fetch if ID exists
    staleTime: 1000 * 60 * 60, // cache 1 hour
  });

  const exercise = data?.data;

  // === 2️⃣ Fetch Related Exercises based on Target Muscle ===
  const { data: relatedExercises } = useQuery({
    queryKey: ["related", exercise?.targetMuscles?.[0]],
    queryFn: async () => {
      const muscle = exercise.targetMuscles[0];
      const res = await fetch(`https://www.exercisedb.dev/api/v1/muscles/${muscle}/exercises`);
      return res.json();
    },
    enabled: !!exercise, // only fetch after main exercise is loaded
  });

  if (isLoading) return <Loading />; // show loading
  if (isError)
    return (
      <div className="py-20 text-center text-red-400">
        ⚠️ Failed to load exercise.
      </div>
    );
  if (!exercise)
    return (
      <div className="py-20 text-center text-gray-400">No exercise found.</div>
    );

  // Filter out the current exercise from related exercises
  const relatedQuery = relatedExercises?.data?.filter(
    (ex) => ex.exerciseId !== exercise.exerciseId
  );

  return (
    <>
      {/* === Page Title for SEO === */}
      <Helmet>
        <title>IronPulse | {exercise?.name}</title>
      </Helmet>

      {/* === Main Exercise Section === */}
      <section className="relative min-h-screen bg-[#050709] text-white py-20 px-6 md:px-12 overflow-hidden">
        {/* Background Radial Gradient */}
        <div className="absolute -z-10 inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,178,0.08),transparent_70%)]"></div>

        {/* Exercise Title */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl md:text-5xl font-extrabold uppercase mb-20
                   bg-gradient-to-r from-primary to-primary-dark text-transparent bg-clip-text"
        >
          {exercise.name}
        </motion.h1>

        {/* === Main Card: GIF + Info === */}
        <motion.div
          key={exercise.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto flex flex-col lg:flex-row bg-[#0a0e12]/80 
                   border border-[#0f171d] rounded-2xl overflow-hidden 
                   hover:shadow-[0_0_25px_rgba(0,255,178,0.1)] transition-all duration-500"
        >
          {/* Exercise GIF */}
          <motion.div
            className="lg:w-1/2 bg-black flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src={exercise.gifUrl}
              alt={exercise.name}
              className="w-full h-[350px] object-contain p-6"
            />
          </motion.div>

          {/* Exercise Info */}
          <div className="lg:w-1/2 p-8 flex flex-col justify-between">
            <div>
              {/* Exercise Name */}
              <h2 className="text-2xl font-bold capitalize text-primary mb-4">
                {exercise.name}
              </h2>

              {/* Exercise Details */}
              <div className="flex flex-col gap-3 text-gray-300 text-sm mb-4">
                <InfoLine
                  icon={<Target className="w-5 h-5 text-primary" />}
                  label="Target"
                  value={exercise.targetMuscles?.join(", ")}
                />
                {exercise.secondaryMuscles?.length > 0 && (
                  <InfoLine
                    icon={<Flame className="w-5 h-5 text-primary" />}
                    label="Secondary"
                    value={exercise.secondaryMuscles.join(", ")}
                  />
                )}
                <InfoLine
                  icon={<Dumbbell className="w-5 h-5 text-primary" />}
                  label="Equipment"
                  value={exercise.equipments?.join(", ") || "Body weight"}
                />
                <InfoLine
                  icon={<Timer className="w-5 h-5 text-primary" />}
                  label="Body Part"
                  value={exercise.bodyParts?.join(", ")}
                />
              </div>

              {/* Exercise Instructions */}
              <h3 className="text-lg font-semibold text-gray-100 mb-2">
                Instructions
              </h3>
              <ul
                className="list-decimal list-inside text-gray-400 text-sm space-y-1 
                           max-h-64 overflow-y-auto pr-2"
              >
                {exercise.instructions?.map((step, idx) => (
                  <li key={idx}>{step.replace(/Step:\d+\s*/g, "")}</li>
                ))}
              </ul>
            </div>

            {/* Start Workout Button */}
            <motion.button
              whileHover={{ scale: 1.07, boxShadow: "0 0 25px #00FFB2" }}
              transition={{ duration: 0.3 }}
              className="mt-6 self-start bg-primary text-black font-semibold 
                       px-6 py-2 rounded-lg uppercase tracking-wide hover:bg-[#00d9a2] transition-all"
            >
              Start Workout
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* === Related Exercises Slider === */}
      {relatedQuery && relatedQuery.length > 0 && (
        <section className="mt-20 max-w-7xl mx-auto py-8 px-6">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Related Exercises
          </h2>

          <Splide
            options={{
              type: "loop",
              autoplay: true,
              interval: 3000,
              lazyLoad: "nearby",
              rewind: true,
              gap: "1rem",
              perPage: 6,
              arrows: false,
              pagination: false,
              keyboard: "global",
              breakpoints: {
                1400: { perPage: 5 },
                1200: { perPage: 4 },
                900: { perPage: 3 },
                640: { perPage: 2 },
                420: { perPage: 1 },
              },
            }}
          >
            {relatedQuery.map((ex) => (
              <SplideSlide key={ex.id}>
                <div
                  className="relative flex flex-col items-center rounded-2xl bg-[#0b0c10]/70 
                    border border-[rgba(255,255,255,0.08)] p-4 py-10 overflow-hidden
                    transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,178,0.3)]"
                >
                  {/* Exercise Image */}
                  <div className="w-full h-40 md:h-48 flex items-center justify-center mb-4">
                    <img
                      src={ex.gifUrl}
                      alt={ex.name}
                      className="max-h-full object-contain rounded-xl"
                    />
                  </div>

                  {/* Exercise Name */}
                  <h3 className="text-white font-semibold text-base md:text-md capitalize text-center line-clamp-1">
                    {ex.name}
                  </h3>

                  {/* View Exercise Button */}
                  <Link
                    to={`/exById/${ex.exerciseId}`}
                    className="mt-4 px-4 py-1 text-sm md:text-base font-medium 
                   rounded-full border border-primary/30 text-primary 
                   hover:bg-primary/10 transition-colors duration-300"
                  >
                    View Exercise
                  </Link>
                </div>
              </SplideSlide>
            ))}
          </Splide>
        </section>
      )}
    </>
  );
}

// === InfoLine Component ===
// Displays a single line of exercise info with icon, label, and value
function InfoLine({ icon, label, value }) {
  return (
    <p className="flex items-center gap-2">
      {icon}
      <span className="text-gray-200 font-medium">{label}:</span>
      <span>{value}</span>
    </p>
  );
}
