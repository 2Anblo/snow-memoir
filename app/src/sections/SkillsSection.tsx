import { FadeIn, FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";

const skillGroups = [
  {
    category: "前端",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vue.js", "Node.js"],
  },
  {
    category: "AI",
    items: ["Prompt Engineering", "LLM Integration", "AI Workflow", "Data Analysis"],
  },
  {
    category: "设计",
    items: ["UI/UX Design", "Figma", "Motion Design", "Visual Storytelling"],
  },
  {
    category: "产品",
    items: ["Product Strategy", "User Research", "Prototyping", "Growth"],
  },
  {
    category: "写作",
    items: ["Technical Writing", "Blogging", "Documentation", "Storytelling"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="relative bg-ink py-32 md:py-40 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <SectionTitle title="技艺" subtitle="Skills" />

        <FadeInStagger staggerDelay={0.15} className="space-y-12">
          {skillGroups.map((group) => (
            <FadeInStaggerChild key={group.category}>
              <div className="group">
                <div className="flex items-baseline gap-6 mb-4">
                  <h3
                    className="text-sm tracking-[0.2em] uppercase text-antique-gold min-w-[60px]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {group.category}
                  </h3>
                  <div className="h-px flex-1 bg-warm-gray/20 group-hover:bg-plum/30 transition-colors duration-700" />
                </div>
                <div className="flex flex-wrap gap-3 pl-0 md:pl-[84px]">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 text-sm text-snow/80 border border-warm-gray/20 rounded-sm hover:border-plum/40 hover:text-snow transition-all duration-500 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInStaggerChild>
          ))}
        </FadeInStagger>

        {/* Decorative element */}
        <FadeIn delay={0.8} className="mt-20 flex justify-center">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-plum/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-plum/50" />
            <div className="h-px w-8 bg-plum/30" />
          </div>
        </FadeIn>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
