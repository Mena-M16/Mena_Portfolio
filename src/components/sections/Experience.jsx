
import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    icon: GraduationCap,
    color: "#06B6D4",
    type: "EDUCATION",
    title: "Software Engineering Student",
    organization: "Wollo University",
    period: "Current",
    description:
      "Studying software engineering while developing knowledge in programming, software design, databases, and modern development technologies.",
  },
  {
    id: 2,
    icon: Code2,
    color: "#8B5CF6",
    type: "DEVELOPMENT",
    title: "Frontend & Backend Development",
    organization: "Personal Projects",
    period: "Ongoing",
    description:
      "Building web applications and responsive interfaces using React, JavaScript, Node.js, Express, and database technologies.",
  },
  {
    id: 3,
    icon: Users,
    color: "#F59E0B",
    type: "TEAMWORK",
    title: "Collaborative Software Development",
    organization: "University Projects",
    period: "Academic Projects",
    description:
      "Working with fellow students to plan, develop, and improve software solutions, including an inventory management system.",
  },
  {
    id: 4,
    icon: BriefcaseBusiness,
    color: "#10B981",
    type: "CAREER GOAL",
    title: "Growing as a Software Developer",
    organization: "Continuous Learning",
    period: "In Progress",
    description:
      "Strengthening my development skills through hands-on projects, technical learning, and preparation for professional opportunities.",
  },
];

function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="mb-4 font-mono text-sm tracking-[0.25em] text-cyan-500">
            MY JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Experience & <span className="text-cyan-500">Education</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-7"
            style={{ color: "var(--muted)" }}
          >
            Every project, collaboration, and learning experience
            is another step in my journey as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Central vertical line */}
          <div
            className="absolute bottom-8 left-5 top-8 w-px md:left-1/2 md:-translate-x-1/2"
            style={{ background: "var(--border)" }}
          />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 1;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-[40px_1fr] gap-5 md:grid-cols-[1fr_60px_1fr] md:gap-0"
                >

                  {/* Left card */}
                  <div
                    className={`hidden md:flex ${
                      isRight ? "justify-end" : "justify-end"
                    }`}
                  >
                    {!isRight && (
                      <ExperienceCard item={item} index={index} />
                    )}
                  </div>

                  {/* Timeline marker */}
                  <div className="relative z-10 flex justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border-4 shadow-md md:h-12 md:w-12"
                      style={{
                        background: "var(--surface)",
                        borderColor: item.color,
                        color: item.color,
                      }}
                    >
                      <Icon size={20} />
                    </motion.div>
                  </div>

                  {/* Right / mobile card */}
                  <div className="md:flex md:items-center">
                    {isRight ? (
                      <ExperienceCard item={item} index={index} />
                    ) : (
                      <div className="md:hidden">
                        <ExperienceCard item={item} index={index} />
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="w-full max-w-md rounded-2xl border p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span
          className="rounded-full px-3 py-1 font-mono text-xs tracking-wider"
          style={{
            background: `${item.color}15`,
            color: item.color,
          }}
        >
          {item.type}
        </span>

        <span className="text-xs" style={{ color: "var(--muted)" }}>
          {item.period}
        </span>
      </div>

      <h3 className="text-xl font-bold" style={{ color: "var(--text)" }}>
        {item.title}
      </h3>

      <p className="mt-2 font-medium" style={{ color: item.color }}>
        {item.organization}
      </p>

      <p
        className="mt-4 text-sm leading-7"
        style={{ color: "var(--muted)" }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

export default Experience;
