
import { ArrowUp } from "lucide-react";
import {
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTelegram,
} from "react-icons/bi";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t px-6 py-10"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          MENA<span className="text-cyan-500">.</span>
        </a>

        <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
          © {currentYear} Mena Mulugeta. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a href="mailto:menmek1997@gmail.com" aria-label="Email">
            Email
          </a>

          <a
            href="https://github.com/Mena-M16"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <BiLogoGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/mena-mulugeta"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BiLogoLinkedin size={19} />
          </a>

          <a
            href="https://t.me/menmek19"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
          >
            <BiLogoTelegram size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border p-2 transition hover:-translate-y-1 hover:text-cyan-500"
            style={{ borderColor: "var(--border)" }}
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
