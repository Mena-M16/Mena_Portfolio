
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open the visitor's email application
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:menmek1997@gmail.com?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-xl border bg-transparent px-4 py-3 outline-none transition focus:border-cyan-500";

  return (
    <section id="contact" className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl rounded-3xl border p-8 md:p-16"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mb-10 text-center">
          <p className="mb-4 font-mono text-sm tracking-widest text-cyan-500">
            GET IN TOUCH
          </p>

          <h2 className="mb-5 text-3xl font-bold md:text-5xl">
            Have an idea worth building?
          </h2>

          <p
            className="mx-auto max-w-xl"
            style={{ color: "var(--muted)" }}
          >
            I'm always open to discussing projects, opportunities,
            and interesting ideas.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl space-y-5"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              style={{
                borderColor: "var(--border)",
                color: "var(--text)",
              }}
              maxLength={100}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              style={{
                borderColor: "var(--border)",
                color: "var(--text)",
              }}
              maxLength={254}
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className={inputClass}
            style={{
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
            maxLength={150}
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className={`${inputClass} resize-y`}
            style={{
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
            maxLength={5000}
            required
          />

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-600"
          >
            Send Message
            <ArrowUpRight size={18} />
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default ContactCTA;
