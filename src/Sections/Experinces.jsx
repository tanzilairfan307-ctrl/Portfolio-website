import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Experience() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Opacity steps
  const card1Opacity = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);
  const card2Opacity = useTransform(scrollYProgress, [0.35, 0.5], [0, 1]);
  const card3Opacity = useTransform(scrollYProgress, [0.45, 0.6], [0, 1]);

  // X movement (horizontal slide)
  const card1X = useTransform(scrollYProgress, [0.15, 0.3], [60, 0]);
  const card2X = useTransform(scrollYProgress, [0.35, 0.5], [60, 0]);
  const card3X = useTransform(scrollYProgress, [0.45, 0.6], [60, 0]);

  // Timeline width (horizontal line)
  const lineWidth = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      id="experience"
      className="relative w-full min-h-[120vh] bg-black text-white px-4 sm:px-6 md:px-10 py-32 overflow-x-hidden"
    >
      <h2 className="text-center text-4xl sm:text-5xl font-bold mb-32 z-10">
        Experience
      </h2>

      <div className="relative max-w-6xl mx-auto">

        {/* Horizontal Timeline Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-white/20 -translate-y-1/2">
          <motion.div
            style={{ width: lineWidth }}
            className="absolute top-0 left-0 h-full bg-white"
          />
        </div>

        {/* Timeline Dots */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white z-10" />
        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white z-10" />

        {/* Cards Container */}
        <div className="relative flex flex-col md:flex-row md:justify-between mt-32 gap-12 md:gap-0">

          {/* Card 1 */}
          <motion.div
            style={{ opacity: card1Opacity, x: card1X }}
            className="relative md:-top-32 bg-[#0f172a] border border-white/10 rounded-xl p-6 shadow-lg w-full md:w-72 mx-auto"
          >
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[3px] h-8 bg-white/30" />
            <h3 className="text-lg font-semibold">Web Developer</h3>
            <p className="text-sm text-gray-400 mb-3">Brain Mentors | 2022</p>
            <p className="text-sm text-gray-300">
              Worked with team to build high-performance apps, integrated AI
              features, and improved engagement by 10%.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            style={{ opacity: card2Opacity, x: card2X }}
            className="relative md:top-32 bg-[#0f172a] border border-white/10 rounded-xl p-6 shadow-lg w-full md:w-72 mx-auto"
          >
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[3px] h-8 bg-white/30" />
            <h3 className="text-lg font-semibold">Web Developer Intern</h3>
            <p className="text-sm text-gray-400 mb-3">
              Mobisoft Technologies | 2022 – 2023
            </p>
            <p className="text-sm text-gray-300">
              Gained valuable hands-on experience and exposure to various aspects
              of web development.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            style={{ opacity: card3Opacity, x: card3X }}
            className="relative md:-top-32 bg-[#0f172a] border border-white/10 rounded-xl p-6 shadow-lg w-full md:w-72 mx-auto"
          >
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[3px] h-8 bg-white/30" />
            <h3 className="text-lg font-semibold">Graduate Engineer</h3>
            <p className="text-sm text-gray-400 mb-3">HCL Technologies | 2024 – 2025</p>
            <p className="text-sm text-gray-300">
              Built the frontend of a GenAI-powered PV intake application using
              Next.js and TypeScript for a US life sciences client.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



