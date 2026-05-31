import { FadeIn } from "@/components/FadeIn";
import { Github, Twitter } from "lucide-react";

export function FooterSection() {
  return (
    <footer
      className="relative py-12 overflow-hidden"
      style={{ backgroundColor: "#F4F1EA" }}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.15) 30%, rgba(142,31,31,0.15) 70%, transparent 100%)" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <img
              src="/logo-v2.png"
              alt="Velorah"
              className="h-7 w-auto opacity-30 rounded-sm"
            />

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="transition-colors duration-500"
                style={{ color: "rgba(138, 129, 120, 0.5)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(138, 129, 120, 0.5)"; }}
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="transition-colors duration-500"
                style={{ color: "rgba(138, 129, 120, 0.5)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(138, 129, 120, 0.5)"; }}
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-xs tracking-wide" style={{ color: "rgba(138, 129, 120, 0.4)" }}>
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
