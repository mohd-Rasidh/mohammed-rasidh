import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-xl p-6 md:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Briefcase size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">AI & IBM Cloud Intern</h3>
            <p className="text-primary font-mono text-sm">Edunet Foundation</p>
            <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1 mb-4">
              <Calendar size={14} /> 1 Month (4 Weeks)
            </p>
            <ul className="space-y-2">
              {[
                "Worked with IBM Cloud technologies",
                "Explored machine learning implementation",
                "Gained experience in cloud-based AI development",
                "Participated in hands-on technical training",
              ].map((item, i) => (
                <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {["IBM Cloud", "Machine Learning", "AI", "Python"].map((tag) => (
                <span key={tag} className="text-xs font-mono bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;
