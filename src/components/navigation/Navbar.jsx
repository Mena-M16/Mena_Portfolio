import { useState} from "react";
import {motion, AnimatePresence} from "motion/react";
import { Menu, X, ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  {name: "Experience", href: "#experience"},
  {name: "Skills", href: "#skills"},
  { name: "Contact", href: "#contact" },
];

function  Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.header
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed left-0 right-0 top-5 z-50 px-4"
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 shadow-lg backdrop-blur-xl"
style={{
  backgroundColor: "var(--surface)",
  borderColor: "var(--border)",
}}>
            
             {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
style={{ color: "var(--text)" }}
        >
          MENA<span className="text-cyan-500">.</span>
        </a>

         {/* Desktop navigation */}
         <div className="hidden items-center gap-6 lg:flex"
style={{ color: "var(--muted)" }}>
           {navLinks.map((link) => (
  <motion.a
    key={link.name}
    href={link.href}
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.95 }}
    className="group relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
    style={{ color: "var(--muted)" }}
  >
    {/* Background hover effect */}
    <span
      className="absolute inset-0 -z-10 scale-75 rounded-full
      bg-cyan-500/10 opacity-0 transition-all duration-300
      group-hover:scale-100 group-hover:opacity-100"
    />

    {/* Navigation text */}
    <span className="relative z-10 transition-colors duration-300 group-hover:text-cyan-500">
      {link.name}
    </span>

    {/* Animated underline */}
    <motion.span
      className="absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2
      rounded-full bg-cyan-500"
      initial={{ width: 0 }}
      whileHover={{ width: "55%" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    />
  </motion.a>
))}
         </div>

         <a
  href="/Mena%20Mulugeta_Resume.pdf"
  download="Mena-Mulugeta-CV.pdf"
  className="hidden items-center gap-1 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-600 lg:inline-flex"
>
  My CV
  <ArrowUpRight size={16} />
</a>

        <button
  onClick={toggleTheme}
  aria-label="Toggle color theme"
  className="rounded-full border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100"
>
  {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
</button>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-full p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        </nav>

         {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-slate-200 bg-white p-5 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-slate-700 transition hover:text-cyan-600"
                >
                  {link.name}
                </a>
              ))}

             <a
  href="/Mena%20Mulugeta_Resume.pdf"
  download="Mena-Mulugeta-CV.pdf"
  className="flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-cyan-600"
>
  Download CV
  <ArrowUpRight size={16} />
</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </motion.header>
    );
}

export default Navbar;