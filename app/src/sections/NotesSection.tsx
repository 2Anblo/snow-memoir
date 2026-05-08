import { FadeInStagger, FadeInStaggerChild } from "@/components/FadeIn";
import { SectionTitle } from "@/components/SectionTitle";
import { ArrowRight } from "lucide-react";

const notes = [
  {
    title: "关于克制的设计",
    date: "2024.12",
    preview:
      "最好的设计不是加得最多的，而是减到不能再减的。每一个元素都应该有它存在的理由...",
    tag: "设计",
  },
  {
    title: "AI 时代的开发者",
    date: "2024.10",
    preview:
      "当代码可以自动生成，开发者的价值在哪里？我认为答案不在于代码本身，而在于判断与品味...",
    tag: "AI",
  },
  {
    title: "雪夜读代码",
    date: "2024.08",
    preview:
      "有些代码像诗，简洁而有力；有些像散文，平实但温暖。好的代码应该像好的文字...",
    tag: "随笔",
  },
  {
    title: "从 0 到 1 的产品思考",
    date: "2024.06",
    preview:
      "做一个产品最难的不是写代码，而是想清楚到底要解决什么问题。技术永远服务于需求...",
    tag: "产品",
  },
  {
    title: "东方美学与界面设计",
    date: "2024.03",
    preview:
      "留白、不对称、自然纹理——东方美学中的这些元素，恰恰是现代界面设计中最稀缺的...",
    tag: "设计",
  },
  {
    title: "学习的孤独",
    date: "2024.01",
    preview:
      "所有真正的学习都是孤独的。没有人能代替你思考，没有人能代替你犯错。但正是这些孤独的时刻...",
    tag: "成长",
  },
];

export function NotesSection() {
  return (
    <section id="notes" className="relative bg-ink py-32 md:py-40 overflow-hidden">
      {/* Paper texture */}
      <div className="absolute inset-0 paper-texture opacity-15" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <SectionTitle title="手记" subtitle="Notes" />

        <FadeInStagger staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {notes.map((note) => (
            <FadeInStaggerChild key={note.title}>
              <a
                href="#"
                className="group block p-6 border-b md:border-r border-warm-gray/10 hover:bg-paper/[0.04] transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-antique-gold tracking-wide">
                    {note.date}
                  </span>
                  <span className="text-xs px-2 py-0.5 border border-warm-gray/20 text-warm-gray/60">
                    {note.tag}
                  </span>
                </div>

                <h3
                  className="text-lg text-snow mb-2 group-hover:text-antique-gold transition-colors duration-500"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {note.title}
                </h3>

                <p className="text-sm text-warm-gray leading-relaxed mb-4">
                  {note.preview}
                </p>

                <div className="flex items-center gap-2 text-xs text-warm-gray/50 group-hover:text-plum/70 transition-colors duration-500">
                  <span>阅读</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-500" />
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
