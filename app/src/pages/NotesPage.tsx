import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notes } from "@/data/notes";
import { FadeIn } from "@/components/FadeIn";

export function NotesPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      {/* Fixed top bar */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-4"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(138, 129, 120, 0.08)",
        }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            to="/#notes"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            <ArrowLeft className="w-4 h-4" />
            首页
          </Link>

          <Link to="/" className="flex items-center">
            <img src="/logo-v2.png" alt="Velorah" className="h-7 w-auto rounded-sm" />
          </Link>

          <div className="w-16" />
        </div>
      </motion.header>

      {/* Page Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-28 pb-12 md:pt-36 md:pb-20"
        style={{ backgroundColor: "#F4F1EA" }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <FadeIn>
            <div className="flex items-center gap-6 mb-4">
              <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.4)" }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
                All Notes
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1
              className="text-4xl md:text-6xl mb-4"
              style={{
                fontFamily: "var(--font-display)",
                color: "#0E0E0E",
                letterSpacing: "-0.02em",
              }}
            >
              手记
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-base max-w-xl" style={{ color: "#8A8178", lineHeight: "1.8" }}>
              关于设计、代码、产品与成长的思考碎片。像雪夜里写的日记，安静但真诚。
            </p>
          </FadeIn>
        </div>
      </motion.section>

      {/* Notes List */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="space-y-1">
            {notes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  to={`/note/${note.id}`}
                  className="group block py-8 md:py-12 transition-all duration-500"
                  style={{
                    borderBottom: "1px solid rgba(138, 129, 120, 0.1)",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(244, 241, 234, 0.3)";
                    e.currentTarget.style.paddingLeft = "24px";
                    e.currentTarget.style.paddingRight = "24px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.paddingLeft = "0px";
                    e.currentTarget.style.paddingRight = "0px";
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                    {/* Left: Number + Meta */}
                    <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-2 md:pt-1">
                      <span
                        className="text-xs tabular-nums"
                        style={{ color: "#B79A5B", minWidth: "24px" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 md:px-0 md:py-0"
                        style={{ color: "#8E1F1F", border: "1px solid rgba(142, 31, 31, 0.2)" }}
                      >
                        {note.tag}
                      </span>
                    </div>

                    {/* Right: Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <span className="text-xs block mb-2" style={{ color: "#8A8178" }}>
                            {note.date}
                          </span>

                          <h2
                            className="text-xl md:text-2xl mb-3 transition-colors duration-500"
                            style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                          >
                            {note.title}
                          </h2>

                          <p className="text-sm leading-relaxed" style={{ color: "#8A8178" }}>
                            {note.preview || note.content[0].slice(0, 80) + "..."}
                          </p>

                          {note.quote && (
                            <p
                              className="text-sm italic mt-4 pl-4"
                              style={{
                                fontFamily: "var(--font-display)",
                                color: "rgba(142, 31, 31, 0.6)",
                                borderLeft: "2px solid rgba(142, 31, 31, 0.2)",
                              }}
                            >
                              {note.quote}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center pt-1">
                          <ArrowRight
                            className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-0 group-hover:translate-x-1"
                            style={{ color: "#8E1F1F" }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12"
        style={{
          borderTop: "1px solid rgba(138, 129, 120, 0.08)",
          backgroundColor: "#F4F1EA",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <Link
            to="/"
            className="text-xs tracking-[0.15em] uppercase transition-colors duration-500"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            返回首页
          </Link>
          <p className="text-xs mt-4" style={{ color: "rgba(138, 129, 120, 0.4)" }}>
            &copy; {new Date().getFullYear()} Velorah
          </p>
        </div>
      </footer>
    </div>
  );
}
