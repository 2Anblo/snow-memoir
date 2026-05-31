import { useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { skills, categories, getSkillById, statusLabels } from "@/data/skills";
import type { Skill } from "@/data/skills";

interface HoveredSkill {
  skill: Skill;
  relatedIds: string[];
}

// Star level (tiny)
function StarLevel({ level, size = 7 }: { level: number; size?: number }) {
  return (
    <div className="flex items-center gap-[1px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 12 12">
          <path
            d="M6 0.5L7.35 4.15L11.5 4.5L8.5 7L9.2 10.9L6 9L2.8 10.9L3.5 7L0.5 4.5L4.65 4.15Z"
            fill={i < level ? "#B79A5B" : "rgba(138, 129, 120, 0.15)"}
          />
        </svg>
      ))}
    </div>
  );
}

export function SkillGalaxy() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<HoveredSkill | null>(null);

  const categoryColor = useCallback((catId: string) => {
    return categories.find((c) => c.id === catId)?.color || "#8A8178";
  }, []);

  const getNodeOpacity = useCallback(
    (skillId: string) => {
      if (!hovered) return skillId === "java" ? 1 : 0.85;
      if (skillId === hovered.skill.id) return 1;
      if (hovered.relatedIds.includes(skillId)) return 0.9;
      return 0.12;
    },
    [hovered]
  );

  const getLineOpacity = useCallback(
    (fromId: string, toId: string) => {
      if (!hovered) return 0.12;
      if (fromId === hovered.skill.id && hovered.relatedIds.includes(toId)) return 0.7;
      if (toId === hovered.skill.id && hovered.relatedIds.includes(fromId)) return 0.7;
      return 0.04;
    },
    [hovered]
  );

  const handleMouseEnter = useCallback((skill: Skill) => {
    const relatedIds = skill.connections.map((c) => c.targetId);
    skills.forEach((s) => {
      if (s.connections.some((c) => c.targetId === skill.id)) relatedIds.push(s.id);
    });
    setHovered({ skill, relatedIds });
  }, []);

  const handleMouseLeave = useCallback(() => setHovered(null), []);

  const connections = useMemo(() => {
    const lines: { from: Skill; to: Skill; strength: string }[] = [];
    const seen = new Set<string>();
    skills.forEach((skill) => {
      skill.connections.forEach((conn) => {
        const target = getSkillById(conn.targetId);
        if (target) {
          const key = [skill.id, target.id].sort().join("-");
          if (!seen.has(key)) {
            seen.add(key);
            lines.push({ from: skill, to: target, strength: conn.strength });
          }
        }
      });
    });
    return lines;
  }, []);

  // Dot size based on level
  const getDotSize = (skill: Skill) => {
    if (skill.id === "java") return 5.5;
    if (skill.level >= 4) return 4;
    if (skill.level >= 3) return 3.5;
    if (skill.level >= 2) return 3;
    return 2.5;
  };

  // Label offset direction to avoid overlap
  const getLabelOffset = (skill: Skill): { dx: number; dy: number; anchor: "start" | "middle" | "end" } => {
    const offsets: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
      java: { dx: 0, dy: 10, anchor: "middle" },
      springboot: { dx: -9, dy: -5, anchor: "end" },
      springcloud: { dx: -7, dy: -4, anchor: "end" },
      mysql: { dx: 9, dy: -4, anchor: "start" },
      redis: { dx: 9, dy: 1, anchor: "start" },
      kafka: { dx: 8, dy: 3, anchor: "start" },
      llm: { dx: -8, dy: 1, anchor: "end" },
      rag: { dx: -8, dy: -2, anchor: "end" },
      docker: { dx: -7, dy: 4, anchor: "end" },
      k8s: { dx: -7, dy: 4, anchor: "end" },
      nacos: { dx: -7, dy: -3, anchor: "end" },
      react: { dx: 8, dy: -2, anchor: "start" },
      writing: { dx: 8, dy: 2, anchor: "start" },
    };
    return offsets[skill.id] || { dx: 8, dy: 0, anchor: "start" };
  };

  return (
    <div className="relative w-full">
      <svg viewBox="0 0 100 90" className="w-full" style={{ aspectRatio: "16 / 10" }}>
        {/* Background dots */}
        {[12, 28, 45, 62, 78].map((x, i) =>
          [15, 35, 55, 75].map((y, j) => (
            <circle key={`bg-${i}-${j}`} cx={x + (j * 7) % 10} cy={y + (i * 5) % 8} r={0.2} fill="rgba(138,129,120,0.1)" />
          ))
        )}

        {/* Connection lines */}
        {connections.map(({ from, to, strength }) => {
          const isStrong = strength === "strong";
          return (
            <line
              key={`${from.id}-${to.id}`}
              x1={from.x} y1={from.y}
              x2={to.x} y2={to.y}
              stroke={isStrong ? "#B79A5B" : "#8A8178"}
              strokeWidth={isStrong ? 0.35 : 0.2}
              strokeDasharray={isStrong ? "none" : "1.5,2"}
              opacity={getLineOpacity(from.id, to.id)}
              style={{ transition: "opacity 0.35s ease" }}
            />
          );
        })}

        {/* Skill nodes (small dots) */}
        {skills.map((skill, index) => {
          const size = getDotSize(skill);
          const isHovered = hovered?.skill.id === skill.id;
          const offset = getLabelOffset(skill);

          return (
            <motion.g
              key={skill.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: getNodeOpacity(skill.id), scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => handleMouseEnter(skill)}
              onMouseLeave={handleMouseLeave}
              onClick={() => navigate(`/skill/${skill.id}`)}
              style={{ cursor: "pointer" }}
            >
              {/* Glow ring on hover */}
              {isHovered && (
                <circle
                  cx={skill.x} cy={skill.y} r={size + 5}
                  fill="none" stroke={categoryColor(skill.category)}
                  strokeWidth={0.3} opacity={0.5}
                />
              )}

              {/* Core dot */}
              <circle
                cx={skill.x} cy={skill.y} r={size}
                fill={skill.status === "exploring" ? "transparent" : categoryColor(skill.category)}
                stroke={categoryColor(skill.category)}
                strokeWidth={skill.status === "exploring" ? 0.6 : 0}
                strokeDasharray={skill.status === "exploring" ? "1.5,1.5" : "none"}
                style={{ transition: "all 0.3s ease" }}
              />

              {/* Center white dot for mastered */}
              {skill.status === "mastered" && skill.level >= 3 && (
                <circle cx={skill.x} cy={skill.y} r={1.5} fill="#F4F1EA" />
              )}

              {/* Learning progress arc */}
              {skill.status === "learning" && (
                <circle
                  cx={skill.x} cy={skill.y} r={size + 2}
                  fill="none" stroke="#8E1F1F"
                  strokeWidth={0.5}
                  strokeDasharray={`${(skill.progress / 100) * 2 * Math.PI * (size + 2)} ${2 * Math.PI * (size + 2)}`}
                  transform={`rotate(-90 ${skill.x} ${skill.y})`}
                  opacity={0.6}
                />
              )}

              {/* Label */}
              <text
                x={skill.x + offset.dx}
                y={skill.y + offset.dy}
                textAnchor={offset.anchor}
                style={{
                  fontSize: skill.id === "java" ? "3.2px" : "2.8px",
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fill: isHovered ? "#0E0E0E" : "#8A8178",
                  fontWeight: isHovered ? 500 : 400,
                  transition: "all 0.3s ease",
                  pointerEvents: "none",
                }}
              >
                {skill.name}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* Hover Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-3 left-3 right-3 md:left-auto md:right-4 md:w-72 p-4 rounded-sm pointer-events-none z-10"
            style={{ backgroundColor: "rgba(14, 14, 14, 0.95)", backdropFilter: "blur(12px)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-sm font-medium" style={{ color: "#F4F1EA", fontFamily: "var(--font-display)" }}>
                {hovered.skill.name}
              </h4>
              <span
                className="text-[9px] px-1.5 py-0.5"
                style={{
                  color: hovered.skill.status === "mastered" ? "#B79A5B" : hovered.skill.status === "learning" ? "#8E1F1F" : "#8A8178",
                  border: `1px solid ${hovered.skill.status === "mastered" ? "rgba(183,154,91,0.3)" : hovered.skill.status === "learning" ? "rgba(142,31,31,0.3)" : "rgba(138,129,120,0.2)"}`,
                }}
              >
                {statusLabels[hovered.skill.status]}
              </span>
            </div>
            <StarLevel level={hovered.skill.level} size={7} />
            <p className="text-[11px] mt-2 leading-relaxed" style={{ color: "rgba(244,241,234,0.6)" }}>
              {hovered.skill.shortDescription}
            </p>
            {hovered.skill.status === "learning" && (
              <div className="mt-2 h-0.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(138,129,120,0.2)" }}>
                <div className="h-full rounded-full" style={{ width: `${hovered.skill.progress}%`, backgroundColor: "#8E1F1F" }} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
