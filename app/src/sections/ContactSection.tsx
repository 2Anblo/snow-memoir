import { FadeIn } from "@/components/FadeIn";
import { Mail } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden" style={{ backgroundColor: "#F4F1EA" }}>
      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.3)" }} />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>Contact</span>
            <div className="h-px w-12" style={{ backgroundColor: "rgba(142, 31, 31, 0.3)" }} />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <h2 className="text-3xl md:text-5xl mb-8" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", color: "#0E0E0E" }}>
            留信
          </h2>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="text-base md:text-lg mb-4 max-w-xl mx-auto" style={{ color: "#8A8178", lineHeight: "1.9" }}>
            如果你对后端架构、AI 工程化，或者只是想聊聊技术与成长，欢迎给我写信。
          </p>
          <p className="text-sm mb-12" style={{ color: "rgba(138, 129, 120, 0.6)" }}>
            Java 后端是主业，AI 是探索方向，前端是兴趣使然。
          </p>
        </FadeIn>
        <FadeIn delay={0.45}>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-wide transition-all duration-700 group"
            style={{ border: "1px solid rgba(142, 31, 31, 0.3)", color: "#0E0E0E" }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(142, 31, 31, 0.05)"; e.currentTarget.style.borderColor = "rgba(142, 31, 31, 0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.borderColor = "rgba(142, 31, 31, 0.3)"; }}
          >
            <Mail className="w-4 h-4" style={{ color: "#B79A5B" }} />
            <span>hello@example.com</span>
          </a>
        </FadeIn>
        <FadeIn delay={0.6} className="mt-20">
          <div className="flex items-center justify-center gap-2">
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: "rgba(142, 31, 31, 0.3)" }} />
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: "rgba(142, 31, 31, 0.2)" }} />
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: "rgba(142, 31, 31, 0.1)" }} />
          </div>
        </FadeIn>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(142,31,31,0.2) 30%, rgba(142,31,31,0.2) 70%, transparent 100%)" }} />
    </section>
  );
}
