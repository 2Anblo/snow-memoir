import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Lock, Circle, Zap, TrendingUp } from "lucide-react";
import { getSkillById, skills, statusLabels, categories } from "@/data/skills";

export function SkillDetailPage() {
  const { id } = useParams<{ id: string }>();
  const skill = id ? getSkillById(id) : undefined;

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F4F1EA" }}>
        <div className="text-center">
          <h2 className="text-2xl mb-4" style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}>
            未找到此技能
          </h2>
          <Link to="/" className="text-sm" style={{ color: "#8E1F1F" }}>返回星图</Link>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === skill.category);

  // Find connected skills
  const connectedSkills = skill.connections
    .map((conn) => {
      const target = skills.find((s) => s.id === conn.targetId);
      return target ? { ...target, connection: conn } : null;
    })
    .filter(Boolean);

  // Find skills that connect TO this skill
  const reverseConnections = skills
    .filter((s) => s.connections.some((c) => c.targetId === skill.id))
    .map((s) => ({
      ...s,
      connection: s.connections.find((c) => c.targetId === skill.id)!,
    }));

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F4F1EA" }}>
      {/* Fixed Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-4"
        style={{ backgroundColor: "rgba(244, 241, 234, 0.94)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(138, 129, 120, 0.1)" }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/#skills" className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-500" style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}>
            <ArrowLeft className="w-4 h-4" />
            星图
          </Link>
          <Link to="/" className="flex items-center">
            <img src="/logo-v2.png" alt="Velorah" className="h-7 w-auto rounded-sm" />
          </Link>
          <div className="w-16" />
        </div>
      </motion.header>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-28 pb-12 md:pt-36 md:pb-16"
        style={{ backgroundColor: "#0E0E0E" }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs tracking-[0.15em]" style={{ color: "#B79A5B" }}>
                {category?.name}
              </span>
              <div className="h-px w-6" style={{ backgroundColor: "rgba(183, 154, 91, 0.3)" }} />
              <span
                className="text-xs px-2 py-0.5"
                style={{
                  color: skill.status === "mastered" ? "#B79A5B" : skill.status === "learning" ? "#8E1F1F" : "#8A8178",
                  border: `1px solid ${skill.status === "mastered" ? "rgba(183, 154, 91, 0.3)" : skill.status === "learning" ? "rgba(142, 31, 31, 0.3)" : "rgba(138, 129, 120, 0.2)"}`,
                }}
              >
                {statusLabels[skill.status]}
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl mb-4"
            style={{ fontFamily: "var(--font-display)", color: "#F4F1EA", letterSpacing: "-0.02em" }}
          >
            {skill.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base max-w-xl mb-6"
            style={{ color: "rgba(244, 241, 234, 0.65)", lineHeight: "1.8" }}
          >
            {skill.description}
          </motion.p>

          {/* Stars + Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width={16} height={16} viewBox="0 0 12 12">
                  <path
                    d="M6 0.5L7.35 4.15L11.5 4.5L8.5 7L9.2 10.9L6 9L2.8 10.9L3.5 7L0.5 4.5L4.65 4.15Z"
                    fill={i < skill.level ? "#B79A5B" : "rgba(138, 129, 120, 0.2)"}
                  />
                </svg>
              ))}
              <span className="text-xs ml-2" style={{ color: "#8A8178" }}>
                Lv.{skill.level}
              </span>
            </div>

            <div className="flex items-center gap-4 max-w-md">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(138, 129, 120, 0.2)" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.progress}%` }}
                  transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.status === "learning" ? "#8E1F1F" : "#B79A5B" }}
                />
              </div>
              <span className="text-xs tabular-nums" style={{ color: "#8A8178" }}>
                {skill.progress}%
              </span>
            </div>

            <div className="flex items-center gap-1 mt-2">
              <Zap className="w-3 h-3" style={{ color: "#B79A5B" }} />
              <span className="text-xs" style={{ color: "rgba(244, 241, 234, 0.4)" }}>
                {skill.experience.toLocaleString()} / {skill.maxExperience.toLocaleString()} XP
              </span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main: Milestones */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
                  <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>Milestones</span>
                </div>

                <div className="space-y-6">
                  {skill.milestones.map((milestone, i) => (
                    <motion.div
                      key={milestone.id}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex items-start gap-4"
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {milestone.completed ? (
                          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(14, 14, 14, 0.08)" }}>
                            <Check className="w-3.5 h-3.5" style={{ color: "#5B7A6E" }} />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ border: "1px dashed rgba(138, 129, 120, 0.3)" }}>
                            <Lock className="w-3 h-3" style={{ color: "#8A8178" }} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs" style={{ color: "#B79A5B" }}>{milestone.date}</span>
                          {milestone.completed && (
                            <span className="text-[10px] px-1.5 py-0.5" style={{ color: "#5B7A6E", backgroundColor: "rgba(91, 122, 110, 0.1)" }}>
                              +{milestone.xpReward} XP
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm mb-1" style={{ color: milestone.completed ? "#0E0E0E" : "#8A8178" }}>
                          {milestone.title}
                        </h4>
                        <p className="text-xs leading-relaxed" style={{ color: "#8A8178" }}>
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Heatmap */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-12"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px w-8" style={{ backgroundColor: "rgba(142, 31, 31, 0.35)" }} />
                  <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#8A8178" }}>Activity</span>
                </div>

                <div className="flex items-center gap-3">
                  {["一", "二", "三", "四", "五", "六", "日"].map((day, i) => (
                    <div key={day} className="flex flex-col items-center gap-1.5">
                      <div
                        className="w-8 h-8 rounded-sm"
                        style={{
                          backgroundColor: `rgba(142, 31, 31, ${skill.heatmap[i] * 0.5})`,
                          opacity: skill.heatmap[i] > 0 ? 1 : 0.2,
                        }}
                      />
                      <span className="text-[10px]" style={{ color: "#8A8178" }}>{day}</span>
                    </div>
                  ))}
                  <div className="ml-2 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" style={{ color: "#5B7A6E" }} />
                    <span className="text-xs" style={{ color: "#5B7A6E" }}>
                      {Math.round(skill.heatmap.reduce((a, b) => a + b, 0) / skill.heatmap.length * 100)}% 平均活跃度
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar: Connections */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="sticky top-24 p-6"
                style={{ backgroundColor: "rgba(232, 224, 210, 0.4)", border: "1px solid rgba(138, 129, 120, 0.15)" }}
              >
                {/* Category */}
                <div className="mb-6">
                  <h4 className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#B79A5B" }}>分类</h4>
                  <span
                    className="text-xs px-3 py-1.5"
                    style={{ backgroundColor: "rgba(14, 14, 14, 0.06)", border: "1px solid rgba(138, 129, 120, 0.15)", color: "#0E0E0E" }}
                  >
                    {category?.name}
                  </span>
                </div>

                {/* Stats */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#B79A5B" }}>状态</h4>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "#8A8178" }}>星阶</span>
                    <span style={{ color: "#0E0E0E" }}>Lv.{skill.level}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "#8A8178" }}>进度</span>
                    <span style={{ color: "#0E0E0E" }}>{skill.progress}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "#8A8178" }}>里程碑</span>
                    <span style={{ color: "#0E0E0E" }}>
                      {skill.milestones.filter((m) => m.completed).length}/{skill.milestones.length}
                    </span>
                  </div>
                </div>

                {/* Connected Skills */}
                {connectedSkills.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#B79A5B" }}>关联技能</h4>
                    <div className="space-y-2">
                      {connectedSkills.map((s) => s && (
                        <Link
                          key={s.id}
                          to={`/skill/${s.id}`}
                          className="flex items-center justify-between text-sm py-1.5 transition-colors duration-300 group"
                          style={{ color: "#8A8178" }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
                        >
                          <span>{s.name}</span>
                          <Circle className="w-1.5 h-1.5" style={{ color: categories.find((c) => c.id === s.category)?.color }} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {reverseConnections.length > 0 && (
                  <div>
                    <h4 className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#B79A5B" }}>被引用</h4>
                    <div className="space-y-2">
                      {reverseConnections.map((s) => (
                        <Link
                          key={s.id}
                          to={`/skill/${s.id}`}
                          className="flex items-center justify-between text-sm py-1.5 transition-colors duration-300 group"
                          style={{ color: "#8A8178" }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
                        >
                          <span>{s.name}</span>
                          <Circle className="w-1.5 h-1.5" style={{ color: categories.find((c) => c.id === s.category)?.color }} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ borderTop: "1px solid rgba(138, 129, 120, 0.1)" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <Link
            to="/#skills"
            className="text-xs tracking-[0.15em] uppercase transition-colors duration-500"
            style={{ color: "#8A8178" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0E0E0E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#8A8178"; }}
          >
            返回技艺星图
          </Link>
        </div>
      </footer>
    </div>
  );
}
