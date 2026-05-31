import { FadeIn } from "@/components/FadeIn";
import { ProfileCard } from "@/components/skill/ProfileCard";
import { SkillGalaxy } from "@/components/skill/SkillGalaxy";
import { Sparkles } from "lucide-react";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-32 md:py-40 overflow-hidden" style={{ backgroundColor: "#F0EDE6" }}>
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Title */}
        <FadeIn className="mb-10">
          <div className="flex items-center gap-6 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>
              Skills
            </span>
          </div>
          <div className="flex items-end justify-between">
            <h2
              className="text-3xl md:text-4xl font-normal"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}
            >
              技艺星图
            </h2>
            <span className="hidden md:block text-xs" style={{ color: "#8A8178" }}>
              悬停探索星域
            </span>
          </div>
        </FadeIn>

        {/* Profile Card */}
        <ProfileCard />

        {/* Skill Galaxy */}
        <SkillGalaxy />

        {/* Legend */}
        <FadeIn delay={0.8} className="mt-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]" style={{ color: "#8A8178" }}>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#0E0E0E" }} />
              <span>已掌握</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full relative">
                <span className="absolute inset-0 rounded-full" style={{ backgroundColor: "#8E1F1F", opacity: 0.6 }} />
                <span className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: "#8E1F1F" }} />
              </span>
              <span>学习中</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border" style={{ borderColor: "#8A8178", borderStyle: "dashed" }} />
              <span>待探索</span>
            </div>
            <div className="w-px h-3" style={{ backgroundColor: "rgba(138, 129, 120, 0.2)" }} />
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3" style={{ color: "#B79A5B" }} />
              <span>实线 = 强关联 · 虚线 = 弱关联</span>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.2) 30%, rgba(142,31,31,0.2) 70%, transparent 100%)" }} />
    </section>
  );
}
