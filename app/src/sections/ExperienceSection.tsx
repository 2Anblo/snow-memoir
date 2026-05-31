import { FadeInStagger, FadeInStaggerChild, FadeIn } from "@/components/FadeIn";

const experiences = [
  {
    period: "2023 - 至今",
    title: "高级后端工程师",
    company: "某科技公司",
    description: "负责核心业务系统的架构设计与开发，主导微服务拆分和性能优化。开始探索 AI 在业务场景中的应用，包括智能客服和自动化代码审查。",
  },
  {
    period: "2021 - 2023",
    title: "后端工程师",
    company: "某互联网公司",
    description: "参与电商中台系统的建设，负责订单、库存等核心模块。从单体架构到微服务的迁移过程中，积累了丰富的分布式系统经验。",
  },
  {
    period: "2019 - 2021",
    title: "初级 Java 工程师",
    company: "某金融科技公司",
    description: "全栈开发的起点，从 CRUD 到理解设计模式，从单体应用到接触分布式。犯过很多错，但每一次修复都是成长。",
  },
  {
    period: "2015 - 2019",
    title: "自学与沉淀",
    company: "大学 / 自学",
    description: "非计算机科班出身，从 Java 基础语法开始啃，一本《Thinking in Java》翻了无数遍。那段孤独敲代码的日子，像雪夜里独自练刀。",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 md:py-40 overflow-hidden" style={{ backgroundColor: "#F4F1EA" }}>
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
        <FadeIn className="mb-16 md:mb-24">
          <div className="flex items-center gap-6 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>Experience</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}>
            来路
          </h2>
        </FadeIn>

        <FadeInStagger staggerDelay={0.2} className="relative">
          <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px" style={{ backgroundColor: "rgba(138, 129, 120, 0.15)" }} />
          <div className="space-y-12">
            {experiences.map((exp) => (
              <FadeInStaggerChild key={exp.period}>
                <div className="relative pl-8 md:pl-12 group">
                  <div className="absolute left-0 md:left-0 top-2">
                    <div className="w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border-2 flex items-center justify-center" style={{ borderColor: "rgba(138, 129, 120, 0.3)", backgroundColor: "#F4F1EA" }}>
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: "rgba(138, 129, 120, 0.4)" }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs tracking-[0.15em]" style={{ color: "#B79A5B" }}>{exp.period}</span>
                    <h3 className="text-lg" style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}>{exp.title}</h3>
                    <p className="text-sm" style={{ color: "#8A8178" }}>{exp.company}</p>
                    <p className="text-sm leading-relaxed pt-2 max-w-xl" style={{ color: "#8A8178" }}>{exp.description}</p>
                  </div>
                </div>
              </FadeInStaggerChild>
            ))}
          </div>
        </FadeInStagger>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.2) 30%, rgba(142,31,31,0.2) 70%, transparent 100%)" }} />
    </section>
  );
}
