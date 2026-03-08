import { motion } from "framer-motion";
import { Globe, Brain, Layers } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    items: [
      "Modern responsive websites",
      "Frontend and backend development",
      "Performance optimized web apps",
    ],
  },
  {
    icon: Brain,
    title: "AI & ML Solutions",
    items: [
      "Machine learning model development",
      "AI-driven automation solutions",
      "Data analysis & intelligent systems",
    ],
  },
  {
    icon: Layers,
    title: "Full Stack Development",
    items: [
      "Complete web application development",
      "Backend APIs & database integration",
      "Cloud deployment",
    ],
  },
];

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          My <span className="text-gradient">Services</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">What I can do for you</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 group hover:border-primary/50 transition-all hover:glow-border"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <s.icon size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
            <ul className="space-y-2">
              {s.items.map((item, j) => (
                <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
