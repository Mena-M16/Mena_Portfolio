import { FaReact, FaNodeJs } from "react-icons/fa";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTelegram,
  BiLogoGmail,
} from "react-icons/bi";
import menaPortrait from "../../assets/mena_protrait.png";

const socialLinkClass =
  "flex items-center justify-center rounded-full border p-3 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:text-cyan-500";

function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-2"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="hero-blue-shape" aria-hidden="true" />
      {/* Left: Introduction */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <p
          className="mb-5 text-sm font-semibold uppercase tracking-[0.2em]"
          style={{ color: "var(--accent)" }}
        >
          Software Engineering Student · Developer
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
          style={{ color: "var(--text)" }}
        >
          Turning ideas into{" "}
          <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
            meaningful
          </span>{" "}
          digital solutions.
        </motion.h1>

        <p
          className="mt-6 max-w-xl text-base leading-8 sm:text-lg"
          style={{ color: "var(--muted)" }}
        >
          I'm Mena Mulugeta, a Software Engineering student and
          Full-Stack Developer focused on React, Node.js, and
          building practical, user-centered web applications.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <motion.a
            href="#projects"
            whileHover={{
              scale: 1.05,
              y: -4,
              boxShadow: "0 12px 30px rgba(6,182,212,0.25)",
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-7 py-4 font-semibold text-white transition-colors hover:bg-cyan-600"
          >
            Explore My Work
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="inline-flex items-center justify-center rounded-full border px-7 py-4 font-semibold transition-colors hover:border-cyan-500 hover:text-cyan-500"
            style={{
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            Let's Connect
          </motion.a>
        </div>

        {/* Location */}
        <div
          className="mt-10 flex items-center gap-2 text-sm"
          style={{ color: "var(--muted)" }}
        >
          <MapPin size={17} />
          Ethiopia
          <span className="mx-2">·</span>
          React · Node.js · JavaScript
        </div>

      {/* Social media links */}
        <div className="mt-6 flex items-center gap-5">
          <a
            href="https://github.com/Mena-M16"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className={socialLinkClass}
          >
            <BiLogoGithub className="h-6 w-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/mena-mulugeta"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className={socialLinkClass}
          >
            <BiLogoLinkedin className="h-6 w-6" />
          </a>

          <a
            href="https://t.me/menmek19"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className={socialLinkClass}
          >
            <BiLogoTelegram className="h-6 w-6" />
          </a>

          <a
            href="mailto:menmek1997@gmail.com"
            aria-label="Email"
            title="Email"
            className={socialLinkClass}
          >
            <BiLogoGmail className="h-6 w-6" />
          </a>
        </div>
      </motion.div>

      {/* Right: Reserved portrait area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative mx-auto flex w-full max-w-md items-center justify-center"
      >
        {/* Portrait composition */}
        <motion.div
          className="relative mx-auto flex h-[520px] w-full max-w-[460px] items-end justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          whileHover={{ y: -6 }}
        >
          {/* Background gradient shape */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-40"
            style={{
              background: "linear-gradient(135deg, #06B6D4, #818CF8)",
            }}
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Decorative circle */}
          <div
            className="absolute right-5 top-12 h-[340px] w-[340px] rounded-full border-2 opacity-40"
            style={{ borderColor: "var(--accent)" }}
          />

          <motion.img
            src={menaPortrait}
            alt="Mena Mulugeta"
            className="relative z-10 h-[90%] w-[78%] rounded-t-[48%] object-cover object-top shadow-xl"
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />

          {/* React label */}
          <motion.div
            className="absolute left-0 top-[28%] z-20 rounded-2xl border px-5 py-3 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
            whileHover={{
              scale: 1.1,
              y: -5,
              rotate: -2,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 12,
            }}
          >
            <FaReact className="text-xl text-cyan-500" />
            <span className="font-semibold">React.js</span>
          </motion.div>

          {/* Node label */}
          <motion.div
            className="absolute bottom-[25%] right-0 z-20 rounded-2xl border px-5 py-3 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
            whileHover={{
              scale: 1.1,
              y: -5,
              rotate: -2,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 12,
            }}
          >
            <FaNodeJs className="text-xl text-green-600" />
            <span className="font-semibold">Node.js</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
