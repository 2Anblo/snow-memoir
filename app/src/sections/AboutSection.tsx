import { FadeIn } from "@/components/FadeIn";

function SectionTitleLight({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <FadeIn className="mb-16 md:mb-24">
      <div className="flex items-center gap-6 mb-4">
        <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
        <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178", fontFamily: "var(--font-body)" }}>
          {subtitle}
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl font-normal" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}>
        {title}
      </h2>
    </FadeIn>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden" style={{ backgroundColor: "#F4F1EA" }}>
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
        <SectionTitleLight title="关于" subtitle="About" />
        <FadeIn delay={0.2}>
          <div className="space-y-8">
            <p className="text-lg md:text-xl leading-relaxed" style={{ fontFamily: "var(--font-display)", color: "#0E0E0E", lineHeight: "1.8" }}>
              代码如刀，后端为鞘。
            </p>
            <p className="leading-[1.9] text-base md:text-lg" style={{ color: "#8A8178" }}>
              我是一名后端 Java 工程师，日常与 Spring Boot、微服务架构、高并发系统打交道。写代码于我而言，不是堆砌功能，而是打磨一把趁手的工具——让它在关键时刻不出差错，在复杂场景中依然稳健。
            </p>
            <p className="leading-[1.9] text-base md:text-lg" style={{ color: "#8A8178" }}>
              AI 是我接下来想深入探索的方向。不是追逐风口，而是好奇它如何与工程实践结合——让系统更聪明，让开发更高效，让产品更有温度。前端则是兴趣使然，这个网站就是我自己动手写的，因为有时候用代码表达想法，和用文字一样让人满足。
            </p>
            <div className="pt-8 flex items-center gap-4">
              <div className="h-px w-16" style={{ backgroundColor: "rgba(142, 31, 31, 0.5)" }} />
              <span className="text-sm tracking-wide" style={{ color: "#B79A5B" }}>
                Java backend, AI curious, frontend by interest
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.2) 30%, rgba(142,31,31,0.2) 70%, transparent 100%)" }} />
    </section>
  );
}
