import { motion } from "framer-motion";

const categories = [
  {
    title: "Programming",
    color: "hsl(195,100%,55%)",
    colorBg: "hsl(195 100% 55% / 0.08)",
    colorBorder: "hsl(195 100% 55% / 0.2)",
    skills: [
      { name: "Python", level: 88 },
      { name: "Java", level: 75 },
      { name: "JavaScript", level: 82 },
    ],
  },
  {
    title: "Web Technologies",
    color: "hsl(320,90%,60%)",
    colorBg: "hsl(320 90% 60% / 0.08)",
    colorBorder: "hsl(320 90% 60% / 0.2)",
    skills: [
      { name: "React JS", level: 85 },
      { name: "Django", level: 74 },
      { name: "Flask / REST APIs", level: 76 },
    ],
  },
  {
    title: "AI & Machine Learning",
    color: "hsl(280,80%,65%)",
    colorBg: "hsl(280 80% 65% / 0.08)",
    colorBorder: "hsl(280 80% 65% / 0.2)",
    skills: [
      { name: "Face Recognition (OpenCV)", level: 85 },
      { name: "Machine Learning", level: 80 },
      { name: "Deep Learning", level: 72 },
    ],
  },
  {
    title: "Tools & Platforms",
    color: "hsl(45,100%,60%)",
    colorBg: "hsl(45 100% 60% / 0.08)",
    colorBorder: "hsl(45 100% 60% / 0.2)",
    skills: [
      { name: "Git & GitHub", level: 82 },
      { name: "MongoDB / SQLite", level: 72 },
      { name: "IBM Cloud", level: 68 },
    ],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">Technologies I work with</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.12 }}
            className="glass-3d card-3d gradient-border rounded-xl p-6"
            style={{ borderColor: cat.colorBorder }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-2 h-8 rounded-full"
                style={{ background: `linear-gradient(to bottom, ${cat.color}, transparent)` }}
              />
              <h3 className="text-base font-semibold" style={{ color: cat.color }}>{cat.title}</h3>
            </div>
            <div className="space-y-5">
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="font-mono text-xs" style={{ color: cat.color }}>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                      className="h-full rounded-full relative"
                      style={{
                        background: `linear-gradient(90deg, ${cat.color}, hsl(280,80%,65%))`,
                        boxShadow: `0 0 8px ${cat.color}50`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
