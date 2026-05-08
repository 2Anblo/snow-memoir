import { FadeIn } from "@/components/FadeIn";
import { Github, Twitter } from "lucide-react";

export function FooterSection() {
  return (
    <footer className="relative bg-ink py-12 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo / Name */}
            <div
              className="text-xl text-snow/60"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Velorah
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-warm-gray/50 hover:text-snow transition-colors duration-500"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="text-warm-gray/50 hover:text-snow transition-colors duration-500"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-xs text-warm-gray/40 tracking-wide">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
