import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Calendar, Clock, User, ChevronRight } from "lucide-react";
import { getProjectById } from "@/data/projects";
import { FadeIn } from "@/components/FadeIn";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F4F1EA" }}>
        <div className="text-center">
          <h2 className="text-2xl mb-4" style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}>
            未找到此作品
          </h2>
          <Link
            to="/"
            className="text-sm inline-flex items-center gap-2 transition-colors duration-500 hover:opacity-70"
            style={{ color: "#8E1F1F" }}
          >
            <ArrowLeft className="w-4 h-4" />
            返回作品卷轴
          </Link>
        </div>
      </div>
    );
  }

  // Parse long description into paragraphs
  const paragraphs = project.longDescription.split("\\n\\n");

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F4F1EA" }}>
      {/* Fixed top bar with back button */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-4"
        style={{ backgroundColor: "rgba(244, 241, 234, 0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(138, 129, 120, 0.1)" }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500 group"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-500" />
            返回
          </button>

          <Link to="/" className="flex items-center">
            <img src="/logo-v2.png" alt="Velorah" className="h-7 w-auto rounded-sm" />
          </Link>

          <div className="w-16" /> {/* Spacer for centering */}
        </div>
      </motion.header>

      {/* Hero Cover Area */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden"
        style={{ backgroundColor: "#0E0E0E" }}
      >
        {/* Decorative line */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.3) 30%, rgba(142,31,31,0.3) 70%, transparent 100%)" }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs tracking-[0.15em] uppercase" style={{ color: "#B79A5B" }}>
                {project.year}
              </span>
              <div className="h-px w-8" style={{ backgroundColor: "rgba(183, 154, 91, 0.4)" }} />
              <span className="text-xs tracking-[0.15em] uppercase" style={{ color: "rgba(244, 241, 234, 0.5)" }}>
                {project.role}
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1
              className="text-4xl md:text-6xl mb-4"
              style={{ fontFamily: "var(--font-display)", color: "#F4F1EA", letterSpacing: "-0.02em" }}
            >
              {project.name}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-base md:text-lg max-w-2xl" style={{ color: "rgba(244, 241, 234, 0.7)", lineHeight: "1.8" }}>
              {project.description}
            </p>
          </FadeIn>

          {/* Meta info */}
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap gap-6 mt-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" style={{ color: "#B79A5B" }} />
                <span className="text-xs" style={{ color: "rgba(244, 241, 234, 0.5)" }}>{project.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" style={{ color: "#B79A5B" }} />
                <span className="text-xs" style={{ color: "rgba(244, 241, 234, 0.5)" }}>{project.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" style={{ color: "#B79A5B" }} />
                <span className="text-xs" style={{ color: "rgba(244, 241, 234, 0.5)" }}>{project.role}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </motion.section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left: Main Content */}
            <div className="lg:col-span-2">
              {/* Story */}
              <FadeIn>
                <div className="mb-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
                    <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
                      Story
                    </span>
                  </div>
                  <div className="space-y-6">
                    {paragraphs.map((para, i) => (
                      <p key={i} className="text-base leading-[1.9]" style={{ color: "#0E0E0E" }}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Highlights */}
              <FadeIn delay={0.15}>
                <div className="mb-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
                    <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
                      Highlights
                    </span>
                  </div>
                  <div className="space-y-8">
                    {project.highlights.map((h, i) => (
                      <motion.div
                        key={h.title}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="relative pl-6"
                      >
                        <div
                          className="absolute left-0 top-2 w-2 h-2 rounded-full"
                          style={{ backgroundColor: "#8E1F1F" }}
                        />
                        <h4
                          className="text-base mb-2"
                          style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                        >
                          {h.title}
                        </h4>
                        <p className="text-sm leading-relaxed" style={{ color: "#8A8178" }}>
                          {h.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Features */}
              <FadeIn delay={0.2}>
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
                    <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
                      Features
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 p-4"
                        style={{
                          backgroundColor: "rgba(232, 224, 210, 0.5)",
                          border: "1px solid rgba(138, 129, 120, 0.12)",
                        }}
                      >
                        <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#8E1F1F" }} />
                        <span className="text-sm" style={{ color: "#0E0E0E" }}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-1">
              <FadeIn delay={0.1}>
                <div
                  className="sticky top-24 p-6"
                  style={{
                    backgroundColor: "rgba(232, 224, 210, 0.4)",
                    border: "1px solid rgba(138, 129, 120, 0.15)",
                  }}
                >
                  {/* Tech Stack */}
                  <div className="mb-8">
                    <h4
                      className="text-xs tracking-[0.2em] uppercase mb-4"
                      style={{ color: "#B79A5B" }}
                    >
                      技术栈
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1.5"
                          style={{
                            backgroundColor: "rgba(14, 14, 14, 0.06)",
                            border: "1px solid rgba(138, 129, 120, 0.15)",
                            color: "#0E0E0E",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mb-8 space-y-3">
                    <h4
                      className="text-xs tracking-[0.2em] uppercase mb-4"
                      style={{ color: "#B79A5B" }}
                    >
                      信息
                    </h4>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#8A8178" }}>年份</span>
                      <span style={{ color: "#0E0E0E" }}>{project.year}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#8A8178" }}>周期</span>
                      <span style={{ color: "#0E0E0E" }}>{project.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#8A8178" }}>角色</span>
                      <span style={{ color: "#0E0E0E" }}>{project.role}</span>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="space-y-3">
                    <h4
                      className="text-xs tracking-[0.2em] uppercase mb-4"
                      style={{ color: "#B79A5B" }}
                    >
                      链接
                    </h4>
                    {project.github && (
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-sm transition-colors duration-500"
                        style={{ color: "#8A8178" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
                      >
                        <Github className="w-4 h-4" />
                        <span>源代码</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="flex items-center gap-2 text-sm transition-colors duration-500"
                        style={{ color: "#8A8178" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>在线演示</span>
                      </a>
                    )}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-12" style={{ borderTop: "1px solid rgba(138, 129, 120, 0.12)" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <FadeIn>
            <div className="flex justify-between items-center">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500"
                style={{ color: "#8A8178" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#8E1F1F"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
              >
                <ArrowLeft className="w-4 h-4" />
                返回作品卷轴
              </button>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500"
                style={{ color: "#8A8178" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#8E1F1F"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
              >
                返回首页
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ borderTop: "1px solid rgba(138, 129, 120, 0.08)" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
          <p className="text-xs" style={{ color: "rgba(138, 129, 120, 0.4)" }}>
            &copy; {new Date().getFullYear()} Velorah. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
