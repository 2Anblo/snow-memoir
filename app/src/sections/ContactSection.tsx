import { FadeIn } from "@/components/FadeIn";
import { Mail } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="relative bg-ink py-32 md:py-48 overflow-hidden">
      {/* Paper texture */}
      <div className="absolute inset-0 paper-texture opacity-10" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-plum/30" />
            <span className="text-xs tracking-[0.3em] uppercase text-warm-gray">
              Contact
            </span>
            <div className="h-px w-12 bg-plum/30" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2
            className="text-3xl md:text-5xl text-snow mb-8"
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.02em",
            }}
          >
            留信
          </h2>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-warm-gray leading-[1.9] text-base md:text-lg mb-4 max-w-xl mx-auto">
            如果你对我的作品感兴趣，或者只是想聊聊技术、设计与生活，欢迎给我写信。
          </p>
          <p className="text-warm-gray/60 text-sm mb-12">
            像雪夜里的旅人，在温暖的灯火处停下脚步。
          </p>
        </FadeIn>

        <FadeIn delay={0.45}>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-3 px-8 py-4 border border-plum/30 text-snow hover:bg-plum/10 hover:border-plum/60 transition-all duration-700 group"
          >
            <Mail className="w-4 h-4 text-antique-gold" />
            <span className="text-sm tracking-wide">hello@example.com</span>
          </a>
        </FadeIn>

        <FadeIn delay={0.6} className="mt-20">
          <div className="flex items-center justify-center gap-2">
            <div className="w-1 h-1 rounded-full bg-plum/30" />
            <div className="w-1 h-1 rounded-full bg-plum/20" />
            <div className="w-1 h-1 rounded-full bg-plum/10" />
          </div>
        </FadeIn>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
