import { motion } from "framer-motion";
import { Brain, Code, Cloud, Lightbulb } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const highlights = [
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Code, label: "Software Development" },
  { icon: Cloud, label: "Cloud Computing" },
  { icon: Lightbulb, label: "Innovation" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-sm">Get to know me better</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-border glow-border">
            <img src={profileImg} alt="Mohammed Rasidh M" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-4">
            I am Mohammed Rasidh M, a passionate Computer Science student with a strong interest in Artificial Intelligence, Machine Learning, and innovative technology solutions. As a pre-final year student, I actively explore emerging technologies and apply them through real-world projects, coding challenges, and hackathons.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I enjoy solving complex problems using programming and data-driven approaches. My focus is on building intelligent systems that can improve accessibility, automate processes, and create meaningful impact through technology. I continuously work on developing my skills in AI, software development, and modern computing technologies.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I have participated in technical programs and collaborative projects that helped me gain practical experience in problem solving, algorithmic thinking, and system development. I am always eager to learn new technologies, work on challenging ideas, and contribute to innovative solutions in the field of AI.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            My goal is to grow as an AI engineer and technology innovator, developing solutions that make technology smarter, more accessible, and beneficial for society.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="glass rounded-lg p-4 flex items-center gap-3 hover:border-primary/50 transition-colors"
              >
                <h.icon size={20} className="text-primary flex-shrink-0" />
                <span className="text-sm text-foreground">{h.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
