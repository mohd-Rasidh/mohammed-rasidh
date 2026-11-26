import { motion } from "framer-motion";
import { ExternalLink, Github, Brain, Shield, Globe, Camera } from "lucide-react";

const projects = [
  {
    title: "FabSense — AI Face Recognition Attendance System",
    description:
      "An AI-powered automated student attendance system using real-time face recognition. Built during CapeStart Software internship. The system detects and identifies students through webcam feed, marks attendance automatically, and generates reports — eliminating manual roll-calls.",
    tech: ["Python", "OpenCV", "Face Recognition", "Deep Learning", "SQLite", "Flask"],
    github: "https://github.com/mohd-Rasidh",
    icon: Camera,
    featured: true,
    color: "hsl(195,100%,55%)",
    colorBg: "hsl(195 100% 55% / 0.08)",
    colorBorder: "hsl(195 100% 55% / 0.3)",
    badge: "Internship Project",
  },
  {
    title: "Machine Learning Project using IBM Cloud",
    description:
      "A machine learning solution developed using IBM Cloud technologies for intelligent data processing and model deployment. Leverages cloud-native AI services for scalable inference.",
    tech: ["Python", "IBM Cloud", "Machine Learning", "Watson AI"],
    github: "https://github.com/mohd-Rasidh",
    icon: Brain,
    color: "hsl(280,80%,65%)",
    colorBg: "hsl(280 80% 65% / 0.08)",
    colorBorder: "hsl(280 80% 65% / 0.3)",
  },
  {
    title: "Data Wiper",
    description:
      "A tool designed to securely delete and manage data for improved privacy and system management. Implements multi-pass overwrite algorithms for permanent data removal.",
    tech: ["Python", "Security", "File Management", "Cryptography"],
    github: "https://github.com/mohd-Rasidh",
    icon: Shield,
    color: "hsl(320,90%,60%)",
    colorBg: "hsl(320 90% 60% / 0.08)",
    colorBorder: "hsl(320 90% 60% / 0.3)",
  },
  {
    title: "Theme Customizer (WordPress)",
    description:
      "A customizable WordPress theme interface allowing dynamic design changes and enhanced website personalization. Built under the Naan Mudhalvan Program.",
    tech: ["WordPress", "PHP", "CSS", "JavaScript"],
    github: "https://github.com/mohd-Rasidh",
    icon: Globe,
    color: "hsl(45,100%,60%)",
    colorBg: "hsl(45 100% 60% / 0.08)",
    colorBorder: "hsl(45 100% 60% / 0.3)",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          My <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">Things I've built</p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        {/* Featured project */}
        {projects.filter(p => p.featured).map((p) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-3d card-3d gradient-border rounded-2xl p-7 mb-8 relative overflow-hidden"
              style={{ borderColor: p.colorBorder }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none"
                style={{ background: `radial-gradient(circle, ${p.color}20, transparent 70%)` }}
              />
              <div className="relative flex flex-col md:flex-row md:items-start gap-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: p.colorBg, border: `1px solid ${p.colorBorder}`, boxShadow: `0 0 20px ${p.color}30` }}
                >
                  <Icon size={26} style={{ color: p.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl md:text-2xl font-bold">{p.title}</h3>
                    {p.badge && (
                      <span
                        className="text-xs font-mono px-3 py-1 rounded-full font-semibold"
                        style={{
                          background: `linear-gradient(135deg, ${p.color}30, hsl(280,80%,65%)20)`,
                          color: p.color,
                          border: `1px solid ${p.colorBorder}`,
                          boxShadow: `0 0 10px ${p.color}30`,
                        }}
                      >
                        ⭐ {p.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-base">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-3 py-1.5 rounded-full"
                        style={{ background: p.colorBg, color: p.color, border: `1px solid ${p.colorBorder}` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
                    style={{ color: p.color }}
                  >
                    <Github size={16} /> View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-3d card-3d gradient-border rounded-xl p-6 flex flex-col relative overflow-hidden"
                style={{ borderColor: p.colorBorder }}
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/2"
                  style={{ background: `${p.color}15` }}
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative"
                  style={{ background: p.colorBg, border: `1px solid ${p.colorBorder}`, boxShadow: `0 0 12px ${p.color}25` }}
                >
                  <Icon size={18} style={{ color: p.color }} />
                </div>
                <h3 className="text-base font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{ background: p.colorBg, color: p.color, border: `1px solid ${p.colorBorder}` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm transition-all hover:gap-3"
                  style={{ color: p.color }}
                >
                  <Github size={15} /> GitHub
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
