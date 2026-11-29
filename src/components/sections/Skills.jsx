
import { motion } from "motion/react";
import {
  Code2,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiVite,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    color: "#06B6D4",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#EAB308" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    icon: Server,
    color: "#8B5CF6",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#65A30D" },
      { name: "Express.js", icon: SiExpress, color: "currentColor" },
    ],
  },
  {
    title: "Databases",
    description: "Working with relational database systems.",
    icon: Database,
    color: "#F59E0B",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    ],
  },
  {
    title: "Development Tools",
    description: "Tools I use to build and manage projects.",
    icon: Wrench,
    color: "#10B981",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "currentColor" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="px-6 py-28"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p
            className="mb-4 font-mono text-sm tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            MY TOOLKIT
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Skills & <span style={{ color: "var(--accent)" }}>Technologies.</span>
            </h2>

            <p
              className="max-w-sm text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              Technologies and tools I use to turn ideas
              into functional digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Skill cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border p-7 transition-shadow duration-300 hover:shadow-xl md:p-8"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                {/* Card heading */}
                <div className="mb-7 flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${group.color}15`,
                      color: group.color,
                    }}
                  >
                    <GroupIcon size={24} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    style={{ color: "var(--muted)" }}
                  />
                </div>

                <h3 className="text-xl font-bold">
                  {group.title}
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  {group.description}
                </p>

                {/* Skill items */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg)",
                        }}
                      >
                        <SkillIcon
                          size={19}
                          style={{ color: skill.color }}
                        />

                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
