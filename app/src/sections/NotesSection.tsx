import { FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { FadeIn } from "@/components/FadeIn";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { notes } from "@/data/notes";

export function NotesSection() {
  return (
    <section
      id="notes"
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <FadeIn className="mb-16 md:mb-24">
          <div className="flex items-center gap-6 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
              Notes
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-normal"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}
          >
            手记
          </h2>
        </FadeIn>

        <FadeInStagger staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {notes.map((note) => (
            <FadeInStaggerChild key={note.id}>
              <Link
                to={`/note/${note.id}`}
                className="group block p-6 transition-all duration-500"
                style={{ borderBottom: "1px solid rgba(138, 129, 120, 0.1)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(244, 241, 234, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs tracking-wide" style={{ color: "#B79A5B" }}>
                    {note.date}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5"
                    style={{ color: "#8A8178", border: "1px solid rgba(138, 129, 120, 0.2)" }}
                  >
                    {note.tag}
                  </span>
                </div>

                <h3
                  className="text-lg mb-2 transition-colors duration-500"
                  style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                >
                  {note.title}
                </h3>

                <p className="text-sm leading-relaxed mb-4" style={{ color: "#8A8178" }}>
                  {note.preview || note.content[0].slice(0, 60) + "..."}
                </p>

                <div className="flex items-center gap-2 text-xs transition-colors duration-500" style={{ color: "#8A8178" }}>
                  <span>阅读</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-500" />
                </div>
              </Link>
            </FadeInStaggerChild>
          ))}
        </FadeInStagger>

        {/* View All Link */}
        <FadeIn delay={0.6} className="mt-12 flex justify-center">
          <Link
            to="/notes"
            className="inline-flex items-center gap-3 text-sm tracking-wide transition-all duration-500 group"
            style={{ color: "#0E0E0E" }}
          >
            <span className="relative">
              查看全部手记
              <span
                className="absolute left-0 bottom-0 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: "#8E1F1F" }}
              />
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500" style={{ color: "#8E1F1F" }} />
          </Link>
        </FadeIn>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.2) 30%, rgba(142,31,31,0.2) 70%, transparent 100%)" }} />
    </section>
  );
}
