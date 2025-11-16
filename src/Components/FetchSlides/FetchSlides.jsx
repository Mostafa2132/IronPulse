import { useQuery } from "@tanstack/react-query";
import Loading from "../Loading/Loading";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import MuscleCard from "../MuscleCard/MuscleCard";

export default function FetchSlides({ endpoint, title, dir = "ltr" }) {
  const { isLoading, error, data } = useQuery({
    queryKey: ["muscleParts"],
    queryFn: () =>
      fetch(`https://www.exercisedb.dev/api/v1/${endpoint}`).then((res) =>
        res.json()
      ),
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  if (isLoading) return <Loading />;
  if (error)
    return (
      <div className="py-20 text-center text-red-400">
        Failed to load muscles.
      </div>
    );

  const items = Array.isArray(data) ? data : data?.data || [];

  return (
    <>
      <div className="my-12 max-w-[84rem] mx-auto px-6">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-6 text-center">
          {title}
        </h2>

        <Splide
          className="py-6"
          options={{
            type: "loop",
            autoplay: true,
            interval: 3000,
            lazyLoad: "nearby",
            rewind: true,
            gap: "1rem",
            direction: `${dir}`,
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
          aria-label="Muscle groups carousel"
        >
          {items.map((item) => {
            const name = item?.name || item || "Unknown";

            return (
              <SplideSlide key={item.id ?? name}>
                <MuscleCard name={name} />
              </SplideSlide>
            );
          })}
        </Splide>
      </div>
    </>
  );
}
