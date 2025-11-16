// src/pages/Home.jsx

// Importing all homepage sections
import Hero from "../../Components/Hero/Hero";
import SuperStatsSection from "../../Components/SuperStatsSection/SuperStatsSection";
import UltraStatsSection from "../../Components/UltraStatsSection/UltraStatsSection";
import SuperchargedDivider from "../../Components/SuperchargedDivider/SuperchargedDivider";
import FetchSlides from "../../Components/FetchSlides/FetchSlides";
import AnimatedDividerSection from "../../Components/AnimatedDividerSection/AnimatedDividerSection";
import { Helmet } from "react-helmet";

export default function Home() {
  return (
    <>
      {/* ============================================================
          📌 Page Metadata (SEO) using react-helmet
      ============================================================ */}
      <Helmet>
        <title>IronPulse</title>
      </Helmet>

      {/* ============================================================
          🏋️‍♂️ Hero Section
          - Main top section of the homepage (headline, CTA, visuals)
      ============================================================ */}
      <Hero />

      {/* ============================================================
          📊 Super Stats Section
          - Displays highlighted numbers and statistics
      ============================================================ */}
      <SuperStatsSection />

      {/* ============================================================
          🧩 Dynamic FetchSlides (Muscle Groups)
          - Fetches data from API based on the endpoint prop
          - Displays slider for muscle groups
      ============================================================ */}
      <FetchSlides endpoint="muscles" title="Muscle Groups" />

      {/* ============================================================
          ⚡ Ultra Stats Section
          - Another stats section with different visual style
      ============================================================ */}
      <UltraStatsSection />

      {/* ============================================================
          🧩 Dynamic FetchSlides (Body Parts)
          - Displays slider for body parts
          - dir="rtl": Makes the slider move right-to-left
      ============================================================ */}
      <FetchSlides endpoint="bodyParts" title="Body Parts" dir="rtl" />

      {/* ============================================================
          🚀 Supercharged Divider
          - Animated glowing divider between sections
      ============================================================ */}
      <SuperchargedDivider />

      {/* ============================================================
          🧩 Dynamic FetchSlides (Equipment Types)
          - Displays slider for types of gym equipment
      ============================================================ */}
      <FetchSlides endpoint="equipment" title="Equipment Types" />

      {/* ============================================================
          🌟 Animated Divider Section
          - Fully customizable section with a headline, stats, and CTA button
          - Uses props to dynamically render text and content
      ============================================================ */}
      <AnimatedDividerSection
        eyebrow="Explore More" // Small top label
        title="Discover More Exercises" // Main section title
        statLeft="Some Stat" // Left-side statistic
        statRight="Another Stat" // Right-side statistic
        subtitle="Find exercises tailored to your needs and preferences." // Description
        ctas={[{ label: "Get Started", href: "#get-started" }]} // CTA button(s)
        key="animated-divider-section"
        className="mb-20" // Adds spacing below the section
      />


    </>
  );
}
