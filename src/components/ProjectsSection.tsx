import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Machine Learning Project using IBM Cloud",
    description:
      "A machine learning solution developed using IBM Cloud technologies for intelligent data processing and model deployment.",
    tech: ["Python", "IBM Cloud", "Machine Learning"],
    github: "https://github.com/mohd-Rasidh",
  },
  {
    title: "Data Wiper",
    description:
      "A tool designed to securely delete and manage data for improved privacy and system management.",
    tech: ["Python", "Security", "File Management"],
    github: "https://github.com/mohd-Rasidh",
  },
  {
    title: "Theme Customizer (WordPress)",
    description:
      "Developed a customizable WordPress theme interface allowing dynamic design changes and enhanced website personalization. Built under the Naan Mudhalvan Program.",
    tech: ["WordPress", "PHP", "CSS", "JavaScript"],
    github: "https://github.com/mohd-Rasidh",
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

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 group hover:border-primary/50 transition-all hover:glow-border flex flex-col"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <ExternalLink size={18} className="text-accent" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tech.map((t) => (
                <span key={t} className="text-xs font-mono bg-primary/10 text-primary px-2 py-0.5 rounded">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={16} /> View on GitHub
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
