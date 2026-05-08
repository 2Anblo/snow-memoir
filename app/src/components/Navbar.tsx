import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "关于", href: "#about" },
    { label: "技艺", href: "#skills" },
    { label: "作品", href: "#projects" },
    { label: "来路", href: "#experience" },
    { label: "手记", href: "#notes" },
    { label: "留信", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-sm border-b border-warm-gray/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="text-lg tracking-tight text-snow"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Velorah
          </a>

          {/* Nav Links - hidden on mobile */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-xs tracking-[0.15em] uppercase text-warm-gray/70 hover:text-snow transition-colors duration-500"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile menu - simplified */}
          <div className="md:hidden">
            <button
              onClick={() => scrollToSection("#contact")}
              className="text-xs tracking-[0.15em] uppercase text-warm-gray/70 hover:text-snow transition-colors duration-500"
            >
              留信
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
