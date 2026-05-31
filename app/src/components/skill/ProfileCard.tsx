import { motion } from "framer-motion";
import { TrendingUp, Flame, Star, Sparkles, CircleDot } from "lucide-react";
import { playerProfile } from "@/data/skills";

export function ProfileCard() {
  const progress = (playerProfile.totalExperience / playerProfile.nextLevelExperience) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10 p-6 md:p-8 rounded-sm"
      style={{
        backgroundColor: "rgba(14, 14, 14, 0.03)",
        border: "1px solid rgba(138, 129, 120, 0.12)",
      }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3
            className="text-xl md:text-2xl mb-1"
            style={{ fontFamily: "var(--font-display)", color: "#0E0E0E" }}
          >
            {playerProfile.title}
          </h3>
          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: "#8A8178" }}>
              Lv.{playerProfile.level}
            </span>
            <div className="flex items-center gap-1">
              <Flame className="w-3 h-3" style={{ color: "#B79A5B" }} />
              <span className="text-xs" style={{ color: "#B79A5B" }}>
                {playerProfile.streakDays} 天连续
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5" style={{ color: "#B79A5B" }} />
            <span className="text-xs" style={{ color: "#0E0E0E" }}>
              {playerProfile.masteredCount} 已掌握
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <CircleDot className="w-3.5 h-3.5" style={{ color: "#8E1F1F" }} />
            <span className="text-xs" style={{ color: "#0E0E0E" }}>
              {playerProfile.learningCount} 学习中
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#8A8178" }} />
            <span className="text-xs" style={{ color: "#0E0E0E" }}>
              {playerProfile.exploringCount} 待探索
            </span>
          </div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-2">
          <span style={{ color: "#8A8178" }}>经验值</span>
          <span style={{ color: "#0E0E0E" }}>
            {playerProfile.totalExperience.toLocaleString()} /{" "}
            {playerProfile.nextLevelExperience.toLocaleString()}
          </span>
        </div>
        <div
          className="h-1.5 w-full rounded-full overflow-hidden"
          style={{ backgroundColor: "rgba(138, 129, 120, 0.15)" }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="h-full rounded-full"
            style={{ backgroundColor: "#8E1F1F" }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <TrendingUp className="w-3 h-3" style={{ color: "#5B7A6E" }} />
        <span className="text-xs" style={{ color: "#5B7A6E" }}>
          本月 +{playerProfile.monthlyGrowth} XP
        </span>
      </div>
    </motion.div>
  );
}
