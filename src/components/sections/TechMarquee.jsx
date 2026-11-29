
import { motion, useReducedMotion } from "motion/react";

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MySQL",
  "PostgreSQL",
  "Git",
];

function TechMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="overflow-hidden border-y py-7"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
      aria-label="Technologies I work with"
    >
      <div className="mb-5 text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.25em]"
          style={{ color: "var(--muted)" }}
        >
          Technologies I work with
        </p>
      </div>

      <div className="group relative flex overflow-hidden">
        <motion.div
          className="flex w-max items-center gap-12 pr-12"
          animate={
            shouldReduceMotion
              ? {}
              : { x: ["0%", "-50%"] }
          }
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[...technologies, ...technologies].map((tech, index) => (
            <div
              key={`${tech}-${index}`}
              className="flex shrink-0 items-center gap-12"
            >
              <span
                className="whitespace-nowrap text-lg font-semibold tracking-tight transition-colors duration-300 hover:text-cyan-500 sm:text-xl"
                style={{ color: "var(--muted)" }}
              >
                {tech}
              </span>

              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default TechMarquee;
