import { useState, useEffect } from "react";

export function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar after scrolling past 85% of the hero viewport
      setVisible(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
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
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto bg-[#F4F1EA]/90 backdrop-blur-sm border-b border-[#8A8178]/10"
          : "opacity-0 -translate-y-2 pointer-events-none bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src="/logo-v2.png"
              alt="Velorah"
              className="h-9 w-auto rounded-sm"
            />
          </a>

          {/* Nav Links - hidden on mobile */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-xs tracking-[0.15em] uppercase text-[#8A8178] hover:text-ink transition-colors duration-500"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <button
              onClick={() => scrollToSection("#contact")}
              className="text-xs tracking-[0.15em] uppercase text-[#8A8178] hover:text-ink transition-colors duration-500"
            >
              留信
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
