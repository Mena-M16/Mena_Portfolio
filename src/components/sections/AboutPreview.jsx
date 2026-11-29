
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

function AboutPreview() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-4 font-mono text-sm tracking-widest text-cyan-500">
            A LITTLE ABOUT ME
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">
            Curious by nature. Focused on building better software.
          </h2>

          <p className="text-lg leading-8" style={{ color: "var(--muted)" }}>
            I'm a Software Engineering student passionate about creating
            practical digital solutions. I enjoy working with React and
            Node.js while continuously learning and improving my skills.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-600 transition hover:gap-4"
          >
            Let's work together <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPreview;
