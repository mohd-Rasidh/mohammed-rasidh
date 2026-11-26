import { motion } from "framer-motion";
import { Trophy, Award, Star, Users, Building2, Zap } from "lucide-react";

const achievements = [
  {
    rank: "4th",
    rankLabel: "Place",
    title: "National Level Hackathon",
    organizer: "St. Xavier's Catholic Engineering College",
    collaboration: "CapeStart Software Private Limited",
    description:
      "Competed against top engineering students from across India in a National Level Hackathon. Secured 4th place with an innovative AI-powered solution, demonstrating strong problem-solving, teamwork, and technical expertise under time constraints.",
    reward: "Won 1-Month Free Internship at CapeStart Software Pvt. Ltd.",
    rewardIcon: Zap,
    color: "hsl(45,100%,60%)",
    colorBg: "hsl(45 100% 60% / 0.08)",
    colorBorder: "hsl(45 100% 60% / 0.3)",
    tags: ["National Level", "AI/ML", "Hackathon", "Team Competition"],
    icon: Trophy,
  },
];

const AchievementsSection = () => (
  <section id="achievements" className="section-padding">
    <div className="container mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          <span className="text-gradient">Achievements</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">
          Milestones & Recognition
        </p>
      </motion.div>

      <div className="space-y-6">
        {achievements.map((item, i) => {
          const Icon = item.icon;
          const RewardIcon = item.rewardIcon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-3d card-3d gradient-border rounded-2xl p-7 relative overflow-hidden"
              style={{ borderColor: item.colorBorder }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl pointer-events-none"
                style={{ background: `radial-gradient(circle, ${item.color}18, transparent 70%)` }}
              />
              <div
                className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl pointer-events-none"
                style={{ background: `radial-gradient(circle, hsl(280 80% 65% / 0.1), transparent 70%)` }}
              />

              <div className="relative flex flex-col md:flex-row md:items-start gap-6">
                {/* Rank badge */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div
                    className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}25, hsl(280 80% 65% / 0.15))`,
                      border: `2px solid ${item.colorBorder}`,
                      boxShadow: `0 0 25px ${item.color}30, inset 0 1px 0 ${item.color}20`,
                    }}
                  >
                    <Icon size={28} style={{ color: item.color }} />
                    <span
                      className="text-xl font-black leading-none mt-1"
                      style={{ color: item.color }}
                    >
                      {item.rank}
                    </span>
                    <span
                      className="text-xs font-mono uppercase tracking-wider"
                      style={{ color: item.color, opacity: 0.8 }}
                    >
                      {item.rankLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl md:text-2xl font-bold">{item.title}</h3>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full font-semibold"
                      style={{
                        background: `${item.color}18`,
                        color: item.color,
                        border: `1px solid ${item.colorBorder}`,
                        boxShadow: `0 0 10px ${item.color}25`,
                      }}
                    >
                      🏆 {item.rank} Place
                    </span>
                  </div>

                  {/* Organizers */}
                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 size={14} style={{ color: "hsl(195,100%,55%)" }} />
                      <span>
                        Organized by{" "}
                        <span className="text-foreground font-medium">
                          {item.organizer}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users size={14} style={{ color: "hsl(280,80%,65%)" }} />
                      <span>
                        In Collaboration with{" "}
                        <span className="font-medium" style={{ color: "hsl(195,100%,60%)" }}>
                          {item.collaboration}
                        </span>
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-5 text-sm">
                    {item.description}
                  </p>

                  {/* Reward banner */}
                  <div
                    className="flex items-center gap-3 rounded-xl px-4 py-3 mb-5"
                    style={{
                      background: `linear-gradient(135deg, hsl(195 100% 55% / 0.1), hsl(280 80% 65% / 0.08))`,
                      border: `1px solid hsl(195 100% 55% / 0.25)`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "hsl(195 100% 55% / 0.15)", border: "1px solid hsl(195 100% 55% / 0.3)" }}
                    >
                      <RewardIcon size={16} style={{ color: "hsl(195,100%,60%)" }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Reward</p>
                      <p className="text-sm font-semibold" style={{ color: "hsl(195,100%,60%)" }}>
                        {item.reward}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-full"
                        style={{
                          background: item.colorBg,
                          color: item.color,
                          border: `1px solid ${item.colorBorder}`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Star decorations */}
              {[...Array(3)].map((_, j) => (
                <motion.div
                  key={j}
                  className="absolute pointer-events-none"
                  style={{
                    top: `${15 + j * 25}%`,
                    right: `${5 + j * 4}%`,
                    opacity: 0.3,
                  }}
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ duration: 4 + j, repeat: Infinity, delay: j * 0.8 }}
                >
                  <Star size={10 + j * 4} style={{ color: item.color }} />
                </motion.div>
              ))}
            </motion.div>
          );
        })}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mt-10">
        {[
          { value: "National", label: "Level", color: "hsl(45,100%,60%)" },
          { value: "4th", label: "Rank Achieved", color: "hsl(195,100%,55%)" },
          { value: "1 Month", label: "Internship Won", color: "hsl(280,80%,65%)" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="glass-3d rounded-xl p-5 text-center"
            style={{ border: `1px solid ${s.color}25` }}
          >
            <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
