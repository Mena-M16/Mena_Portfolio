
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { BiLogoGithub } from "react-icons/bi";
import { projects } from "../../data/projects";

function Projects() {
  const featuredProjects = projects.filter(
    (project) =>
      project.status === "completed" &&
      project.showInPortfolio
  );

  return (
    <section
      id="projects"
      className="px-6 py-28"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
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
            SELECTED WORK
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Things I've <span style={{ color: "var(--accent)" }}>built.</span>
            </h2>

            <p
              className="max-w-sm text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              A collection of projects that reflect my creativity,
              technical skills, and passion for building useful
              digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Project cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border shadow-sm transition-shadow duration-300 hover:shadow-xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {/* Image area */}
              <div
                className="relative aspect-video overflow-hidden"
                style={{ backgroundColor: "var(--border)" }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span style={{ color: "var(--muted)" }}>
                      Project screenshot coming soon
                    </span>
                  </div>
                )}

                {/* Category label */}
                <div className="absolute left-5 top-5">
                  <span className="rounded-full border border-white/30 bg-black/50 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Project number */}
                <div className="absolute bottom-4 right-5 font-mono text-sm text-white drop-shadow-lg">
                  0{index + 1} / 0{featuredProjects.length}
                </div>
              </div>

              {/* Card content */}
              <div className="p-6 md:p-8">

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-cyan-500">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={23}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <p
                  className="mt-4 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6">
                  <p
                    className="mb-3 font-mono text-xs uppercase tracking-widest"
                    style={{ color: "var(--muted)" }}
                  >
                    Technologies used
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border px-3 py-2 text-xs font-medium transition-colors duration-300 hover:border-cyan-500 hover:text-cyan-500"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--text)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>\
                {/* Project highlights */}
<div className="mt-6">
  <p
    className="mb-3 font-mono text-xs uppercase tracking-widest"
    style={{ color: "var(--muted)" }}
  >
    Key Features
  </p>

  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
    {project.highlights?.map((highlight) => (
      <li
        key={highlight}
        className="flex items-start gap-2 text-sm"
        style={{ color: "var(--muted)" }}
      >
        <span style={{ color: "var(--accent)" }}>✓</span>
        {highlight}
      </li>
    ))}
  </ul>
</div>

                {/* Footer links */}
                <div
                  className="mt-7 flex flex-wrap items-center gap-6 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-cyan-500"
                    >
                      <BiLogoGithub size={19} />
                      Source Code
                      <ExternalLink size={13} />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-cyan-500"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
