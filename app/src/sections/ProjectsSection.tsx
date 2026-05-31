import { FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { FadeIn } from "@/components/FadeIn";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

const featuredProjects = projects.slice(0, 4);

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ backgroundColor: "#E8E0D2" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <FadeIn className="mb-16 md:mb-24">
          <div className="flex items-center gap-6 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
              Projects
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-normal"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}
          >
            作品卷轴
          </h2>
        </FadeIn>

        <FadeInStagger staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <FadeInStaggerChild key={project.id}>
              <Link
                to={`/project/${project.id}`}
                className="group block p-6 md:p-8 rounded-sm transition-all duration-700"
                style={{
                  backgroundColor: "rgba(244, 241, 234, 0.6)",
                  border: "1px solid rgba(138, 129, 120, 0.15)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(142, 31, 31, 0.3)";
                  e.currentTarget.style.backgroundColor = "rgba(244, 241, 234, 0.9)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(138, 129, 120, 0.15)";
                  e.currentTarget.style.backgroundColor = "rgba(244, 241, 234, 0.6)";
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3
                    className="text-xl transition-colors duration-500"
                    style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
                  >
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: "#8A8178" }}>{project.year}</span>
                    <ArrowRight className="w-4 h-4 transition-all duration-500 group-hover:translate-x-1" style={{ color: "#8A8178" }} />
                  </div>
                </div>

                <p className="text-sm leading-relaxed mb-6" style={{ color: "#8A8178" }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1"
                      style={{
                        backgroundColor: "rgba(14, 14, 14, 0.05)",
                        border: "1px solid rgba(138, 129, 120, 0.15)",
                        color: "#0E0E0E",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </FadeInStaggerChild>
          ))}
        </FadeInStagger>

        {/* View All Link */}
        <FadeIn delay={0.6} className="mt-12 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-3 text-sm tracking-wide transition-all duration-500 group"
            style={{ color: "#0E0E0E" }}
          >
            <span className="relative">
              查看全部作品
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
