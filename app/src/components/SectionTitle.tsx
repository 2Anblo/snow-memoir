import { FadeIn } from "./FadeIn";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <FadeIn className="mb-16 md:mb-24">
      <div className="flex items-center gap-6 mb-4">
        <div className="h-px w-12 bg-plum/40" />
        <span
          className="text-xs tracking-[0.3em] uppercase text-warm-gray"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {subtitle}
        </span>
      </div>
      <h2
        className="text-3xl md:text-4xl text-snow font-normal"
        style={{
          fontFamily: "var(--font-display)",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
    </FadeIn>
  );
}
