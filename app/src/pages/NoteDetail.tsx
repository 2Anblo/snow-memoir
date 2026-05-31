import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getNoteById, notes } from "@/data/notes";
import { FadeIn } from "@/components/FadeIn";

export function NoteDetail() {
  const { id } = useParams<{ id: string }>();
  const note = id ? getNoteById(id) : undefined;

  // Find prev/next for navigation
  const currentIndex = notes.findIndex((n) => n.id === id);
  const prevNote = currentIndex > 0 ? notes[currentIndex - 1] : null;
  const nextNote = currentIndex < notes.length - 1 ? notes[currentIndex + 1] : null;

  if (!note) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="text-center">
          <h2 className="text-2xl mb-4" style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}>
            未找到此手记
          </h2>
          <Link
            to="/#notes"
            className="text-sm inline-flex items-center gap-2 transition-colors duration-500"
            style={{ color: "#8E1F1F" }}
          >
            <ArrowLeft className="w-4 h-4" />
            返回手记
          </Link>
        </div>
      </div>
    );
  }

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
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link
            to="/#notes"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            <ArrowLeft className="w-4 h-4" />
            手记
          </Link>

          <Link to="/" className="flex items-center">
            <img src="/logo-v2.png" alt="Velorah" className="h-7 w-auto rounded-sm" />
          </Link>

          <div className="w-16" />
        </div>
      </motion.header>

      {/* Article Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-28 pb-12 md:pt-36 md:pb-16"
      >
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <span
                className="text-xs px-2.5 py-1 tracking-wide"
                style={{ color: "#8E1F1F", border: "1px solid rgba(142, 31, 31, 0.25)" }}
              >
                {note.tag}
              </span>
              <span className="text-xs tracking-[0.15em]" style={{ color: "#8A8178" }}>
                {note.date}
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1
              className="text-3xl md:text-5xl mb-6"
              style={{
                fontFamily: "var(--font-display)",
                color: "#0E0E0E",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              {note.title}
            </h1>
          </FadeIn>

          {note.quote && (
            <FadeIn delay={0.2}>
              <div
                className="py-6 pl-6 border-l-2"
                style={{ borderColor: "rgba(142, 31, 31, 0.35)" }}
              >
                <p
                  className="text-lg md:text-xl italic"
                  style={{ fontFamily: "var(--font-display)", color: "#8E1F1F", lineHeight: 1.6 }}
                >
                  {note.quote}
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </motion.section>

      {/* Article Body */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <article className="space-y-8">
            {note.content.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: 0,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-base md:text-lg leading-[1.9]"
                style={{ color: "rgba(14, 14, 14, 0.85)" }}
              >
                {paragraph}
              </motion.p>
            ))}
          </article>

          {/* Divider */}
          <FadeIn className="mt-16">
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.2)" }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
              <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.2)" }} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Prev/Next Navigation */}
      <section
        className="py-12"
        style={{ borderTop: "1px solid rgba(138, 129, 120, 0.1)", backgroundColor: "#F4F1EA" }}
      >
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <div className="flex justify-between items-start">
            {prevNote ? (
              <Link
                to={`/note/${prevNote.id}`}
                className="group max-w-[45%]"
              >
                <span
                  className="text-xs tracking-[0.15em] uppercase mb-2 flex items-center gap-1"
                  style={{ color: "#8A8178" }}
                >
                  <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform duration-500" />
                  上一篇
                </span>
                <span
                  className="text-sm md:text-base group-hover:opacity-70 transition-opacity duration-500"
                  style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                >
                  {prevNote.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextNote ? (
              <Link
                to={`/note/${nextNote.id}`}
                className="group max-w-[45%] text-right"
              >
                <span
                  className="text-xs tracking-[0.15em] uppercase mb-2 flex items-center gap-1 justify-end"
                  style={{ color: "#8A8178" }}
                >
                  下一篇
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-500" />
                </span>
                <span
                  className="text-sm md:text-base group-hover:opacity-70 transition-opacity duration-500"
                  style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                >
                  {nextNote.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10" style={{ backgroundColor: "#F4F1EA" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-8 flex flex-col items-center gap-4">
          <Link
            to="/#notes"
            className="text-xs tracking-[0.15em] uppercase transition-colors duration-500"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            返回手记列表
          </Link>
          <p className="text-xs" style={{ color: "rgba(138, 129, 120, 0.4)" }}>
            &copy; {new Date().getFullYear()} Velorah
          </p>
        </div>
      </footer>
    </div>
  );
}
