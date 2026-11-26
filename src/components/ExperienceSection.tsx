import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

const experiences = [
  {
    role: "AI & Data Science Intern",
    company: "CapeStart Software Private Limited",
    duration: "June 2026 – July 2026",
    color: "hsl(195,100%,55%)",
    colorBg: "hsl(195 100% 55% / 0.08)",
    colorBorder: "hsl(195 100% 55% / 0.3)",
    highlights: [
      "Developed and contributed to real-world software projects in a professional environment",
      "Worked on AI-based face recognition attendance system (FabSense) using Python & OpenCV",
      "Collaborated with cross-functional teams on full-stack development tasks",
      "Gained hands-on experience in software engineering best practices and agile workflows",
      "Integrated machine learning models into production-ready applications",
    ],
    tags: ["Python", "OpenCV", "Machine Learning", "Full Stack", "Agile"],
  },
  {
    role: "AI & IBM Cloud Intern",
    company: "Edunet Foundation",
    duration: "1 Month (4 Weeks)",
    color: "hsl(280,80%,65%)",
    colorBg: "hsl(280 80% 65% / 0.08)",
    colorBorder: "hsl(280 80% 65% / 0.3)",
    highlights: [
      "Worked with IBM Cloud technologies and cloud-based AI services",
      "Explored machine learning implementation on cloud infrastructure",
      "Gained experience in cloud-based AI development and deployment",
      "Participated in hands-on technical training workshops",
    ],
    tags: ["IBM Cloud", "Machine Learning", "AI", "Python"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="container mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          <span className="text-gradient">Experience</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">Professional journey</p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-6 top-6 bottom-6 w-0.5"
          style={{
            background: "linear-gradient(to bottom, hsl(195,100%,55%), hsl(280,80%,65%), hsl(320,90%,60%), transparent)",
          }}
        />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative pl-16"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-3.5 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
                style={{
                  borderColor: exp.color,
                  background: exp.colorBg,
                  boxShadow: `0 0 12px ${exp.color}60`,
                }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
              </div>

              <div
                className="glass-3d card-3d gradient-border rounded-xl p-6 md:p-8"
                style={{ borderColor: exp.colorBorder }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: exp.colorBg, border: `1px solid ${exp.colorBorder}`, boxShadow: `0 0 15px ${exp.color}30` }}
                  >
                    <Briefcase size={20} style={{ color: exp.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="font-mono text-sm font-medium mt-0.5" style={{ color: exp.color }}>{exp.company}</p>
                    <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1 mb-4">
                      <Calendar size={13} /> {exp.duration}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {exp.highlights.map((item, j) => (
                        <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                          <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-3 py-1 rounded-full"
                          style={{ background: exp.colorBg, color: exp.color, border: `1px solid ${exp.colorBorder}` }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
