import { FadeIn } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";

export function AboutSection() {
  return (
    <section id="about" className="relative bg-ink py-32 md:py-40 overflow-hidden">
      {/* Paper texture overlay */}
      <div className="absolute inset-0 paper-texture opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
        <SectionTitle title="关于" subtitle="About" />

        <FadeIn delay={0.2}>
          <div className="space-y-8">
            <p
              className="text-lg md:text-xl text-snow/90 leading-relaxed"
              style={{
                fontFamily: "var(--font-display)",
                lineHeight: "1.8",
              }}
            >
              雪落无声，刀收无痕。
            </p>

            <p className="text-warm-gray leading-[1.9] text-base md:text-lg">
              我是一名前端开发者，也涉猎 AI 与设计。和很多人一样，我不是从一开始就清楚自己要走向哪里——只是在每一个当下，把手中这件事做到最好。一行代码、一张设计稿、一篇笔记，都像是在雪地上留下的脚印，回头看时，才发现已经走出了一条路。
            </p>

            <p className="text-warm-gray leading-[1.9] text-base md:text-lg">
              我相信技术应该有温度。不是为了炫技而堆叠复杂度，而是用最恰当的方式解决问题。在代码之外，我也用文字记录思考——关于产品、关于设计、关于那些安静却重要的瞬间。
            </p>

            <div className="pt-8 flex items-center gap-4">
              <div className="h-px w-16 bg-plum/50" />
              <span className="text-sm text-antique-gold tracking-wide">
                 quiet strength, deliberate craft
              </span>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
