
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Send } from "lucide-react";

function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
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

  // Submit contact form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setStatus({
        type: "success",
        message: "Your message was sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to send your message.",
      });
    } finally {
      setLoading(false);
    }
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

          {status.message && (
            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${
                status.type === "success"
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
            {loading ? (
              <Send size={18} />
            ) : (
              <ArrowUpRight size={18} />
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default ContactCTA;
