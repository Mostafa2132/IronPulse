import { Link } from "react-router-dom";

 export default function MuscleCard({ name }) {
 ;
  const letter = (name && String(name).trim().charAt(0).toUpperCase()) || "?";

  return (
    <article
      className="group relative overflow-hidden rounded-2xl shadow-2xl
        bg-gradient-to-b from-[#0b0f14]/70 to-[#07101a]/60 border border-[rgba(255,255,255,0.04)]
        hover:scale-[1.02] transform-gpu transition-all duration-300"
    >
      {/* Image / Letter area */}
      <div className="relative h-48 md:h-56 lg:h-64 flex  items-center justify-center">
        { (
          // Letter fallback block
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,15,20,0.9) 0%, rgba(7,16,26,0.9) 100%)",
            }}
          >
            <div
              className="flex items-center justify-center rounded-md w-28 h-28 md:w-32 md:h-32"
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,255,178,0.06), rgba(0,255,178,0.02))",
                border: "1px solid rgba(0,255,178,0.08)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
              }}
            >
              <span className="text-white text-4xl md:text-5xl font-bold tracking-tight">
                {letter}
              </span>
            </div>
          </div>
        )}

        {/* small name tag */}
        <span className="absolute  right-3 top-3 bg-black/40 text-xs text-white px-2 py-1 rounded-md backdrop-blur-sm">
          {name}
        </span>
      </div>

      {/* content */}
      <div className="p-4 text-left md:p-5">
        <h3 className="text-white text-base md:text-lg font-semibold mb-1 capitalize">
          {name}
        </h3>
        <p className="text-sm text-gray-300/80">
          Click to explore exercises for the <span className="font-medium">{name}</span>.
        </p>

        <div className="mt-4 flex  items-center gap-2 flex-wrap">
          <Link
            className="text-xs md:text-sm px-3 py-1 rounded-full border border-primary/20 text-primary hover:bg-primary/8 transition"
            to={`/exercises/${encodeURIComponent(name)}`}
          >
            View exercises
          </Link>

          <span className="text-xs text-left text-gray-400 px-2 py-1 rounded-full bg-white/3">
            Anatomy
          </span>
        </div>
      </div>
    </article>
  );
}