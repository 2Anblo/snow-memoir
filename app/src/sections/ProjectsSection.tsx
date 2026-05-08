import { FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    name: "墨白",
    description: "一个极简主义的个人笔记应用，支持 Markdown 编辑与标签管理。设计灵感来自传统水墨画的留白美学。",
    stack: ["React", "TypeScript", "Electron"],
    link: "#",
    year: "2024",
  },
  {
    name: "霜刃",
    description: "AI 驱动的代码审查工具，帮助开发团队自动发现潜在问题。像一把经过千锤百炼的刀，精准而克制。",
    stack: ["Python", "OpenAI", "FastAPI"],
    link: "#",
    year: "2024",
  },
  {
    name: "归途",
    description: "一个记录城市老建筑的小程序，用照片和文字留住那些被时光遗忘的角落。",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    link: "#",
    year: "2023",
  },
  {
    name: "静火",
    description: "专注写作的工具，屏蔽一切干扰。只有你和文字，像雪夜中独对一盏灯。",
    stack: ["Vue.js", "Tailwind", "PWA"],
    link: "#",
    year: "2023",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative bg-ink py-32 md:py-40 overflow-hidden">
      {/* Subtle paper texture */}
      <div className="absolute inset-0 paper-texture opacity-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <SectionTitle title="作品卷轴" subtitle="Projects" />

        <FadeInStagger staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <FadeInStaggerChild key={project.name}>
              <a
                href={project.link}
                className="group block p-6 md:p-8 bg-paper/5 border border-warm-gray/15 rounded-sm hover:border-plum/30 transition-all duration-700 hover:bg-paper/[0.08]"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3
                    className="text-xl text-snow group-hover:text-antique-gold transition-colors duration-500"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-warm-gray/60">{project.year}</span>
                    <ExternalLink className="w-4 h-4 text-warm-gray/40 group-hover:text-antique-gold transition-colors duration-500" />
                  </div>
                </div>

                <p className="text-sm text-warm-gray leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 bg-ink border border-warm-gray/20 text-snow/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            </FadeInStaggerChild>
          ))}
        </FadeInStagger>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
