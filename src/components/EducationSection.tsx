import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const EducationSection = () => (
  <section id="education" className="section-padding">
    <div className="container mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          <span className="text-gradient">Education</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">Academic journey</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

        <div className="relative pl-20">
          <div className="absolute left-4 top-4 w-8 h-8 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
            <GraduationCap size={14} className="text-primary" />
          </div>

          <div className="glass rounded-xl p-6 hover:border-primary/40 transition-colors">
            <h3 className="text-xl font-semibold mb-1">B.E Computer Science and Engineering</h3>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1"><MapPin size={14} /> University College of Engineering, Nagercoil</span>
              <span className="flex items-center gap-1"><Calendar size={14} /> 2023 – 2027 (Expected)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">3rd Year</span>
              <span className="text-xs text-accent font-mono bg-accent/10 px-3 py-1 rounded-full">Pre-Final Year</span>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>75%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "75%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
