import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { FadeIn } from "@/components/FadeIn";

export function ProjectsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F4F1EA" }}>
      {/* Fixed top bar */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-4"
        style={{
          backgroundColor: "rgba(244, 241, 234, 0.94)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(138, 129, 120, 0.1)",
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/#projects"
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
        style={{ backgroundColor: "#E8E0D2" }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <FadeIn>
            <div className="flex items-center gap-6 mb-4">
              <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.4)" }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
                All Projects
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
              作品卷轴
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-base max-w-xl" style={{ color: "#8A8178", lineHeight: "1.8" }}>
              每一件作品都是一段旅程的记录。有的已经完成，有的仍在路上。
            </p>
          </FadeIn>
        </div>
      </motion.section>

      {/* Project List */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <div className="space-y-1">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  to={`/project/${project.id}`}
                  className="group block py-8 md:py-12 transition-all duration-500"
                  style={{
                    borderBottom: "1px solid rgba(138, 129, 120, 0.12)",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
                    e.currentTarget.style.paddingLeft = "24px";
                    e.currentTarget.style.paddingRight = "24px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.paddingLeft = "0px";
                    e.currentTarget.style.paddingRight = "0px";
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="text-xs font-medium tabular-nums"
                          style={{ color: "#B79A5B", minWidth: "24px" }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs" style={{ color: "#8A8178" }}>
                          {project.year}
                        </span>
                      </div>

                      <h2
                        className="text-2xl md:text-3xl mb-3 transition-colors duration-500"
                        style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                      >
                        {project.name}
                      </h2>

                      <p className="text-sm leading-relaxed max-w-lg" style={{ color: "#8A8178" }}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-1"
                            style={{
                              backgroundColor: "rgba(14, 14, 14, 0.05)",
                              border: "1px solid rgba(138, 129, 120, 0.12)",
                              color: "#0E0E0E",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-4 md:mt-0 md:pt-12">
                      <span
                        className="text-xs tracking-[0.1em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0"
                        style={{ color: "#8E1F1F" }}
                      >
                        查看
                      </span>
                      <ArrowRight
                        className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-0 group-hover:translate-x-1"
                        style={{ color: "#8E1F1F" }}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ borderTop: "1px solid rgba(138, 129, 120, 0.1)" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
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
