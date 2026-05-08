import { FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";

const experiences = [
  {
    period: "2023 - 至今",
    title: "高级前端工程师",
    company: "某科技公司",
    description:
      "负责核心产品的前端架构设计与开发，带领团队完成从旧架构向新技术的迁移。专注于性能优化与用户体验。",
  },
  {
    period: "2021 - 2023",
    title: "前端开发工程师",
    company: "某互联网公司",
    description:
      "参与多个产品线的开发，从 0 到 1 搭建了两款内部工具。开始接触 AI 相关的项目集成。",
  },
  {
    period: "2019 - 2021",
    title: "初级开发工程师",
    company: "某初创公司",
    description:
      "全栈开发的起点。写了大量代码，也犯了很多错误。正是这些经历，让我明白了什么是好的工程实践。",
  },
  {
    period: "2015 - 2019",
    title: "自学与沉淀",
    company: "大学 / 自学",
    description:
      "非计算机专业出身，从一本书、一个教程开始。那段独处的时光，像雪夜里独自练刀，安静但充实。",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative bg-ink py-32 md:py-40 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
        <SectionTitle title="来路" subtitle="Experience" />

        <FadeInStagger staggerDelay={0.2} className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-warm-gray/15" />

          <div className="space-y-12">
            {experiences.map((exp) => (
              <FadeInStaggerChild key={exp.period}>
                <div className="relative pl-8 md:pl-12 group">
                  {/* Timeline dot - like a footprint in snow */}
                  <div className="absolute left-0 md:left-0 top-2">
                    <div className="w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border-2 border-warm-gray/30 bg-ink group-hover:border-plum/60 transition-colors duration-700 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-warm-gray/40 group-hover:bg-plum transition-colors duration-700" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs tracking-[0.15em] text-antique-gold">
                      {exp.period}
                    </span>
                    <h3
                      className="text-lg text-snow"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {exp.title}
                    </h3>
                    <p className="text-sm text-warm-gray/70">{exp.company}</p>
                    <p className="text-sm text-warm-gray leading-relaxed pt-2 max-w-xl">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </FadeInStaggerChild>
            ))}
          </div>
        </FadeInStagger>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
