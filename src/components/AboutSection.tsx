import { motion } from "framer-motion";
import { Brain, Code, Cloud, Lightbulb, Camera, Cpu } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const highlights = [
  { icon: Brain, label: "Artificial Intelligence", color: "hsl(195,100%,55%)" },
  { icon: Camera, label: "Face Recognition AI", color: "hsl(280,80%,65%)" },
  { icon: Code, label: "Software Development", color: "hsl(320,90%,60%)" },
  { icon: Cloud, label: "Cloud Computing", color: "hsl(45,100%,60%)" },
  { icon: Cpu, label: "Machine Learning", color: "hsl(195,100%,55%)" },
  { icon: Lightbulb, label: "Innovation", color: "hsl(280,80%,65%)" },
];

const stats = [
  { value: "8.58", label: "CGPA", color: "hsl(195,100%,55%)" },
  { value: "2+", label: "Internships", color: "hsl(280,80%,65%)" },
  { value: "4+", label: "Projects", color: "hsl(320,90%,60%)" },
  { value: "2027", label: "Graduation", color: "hsl(45,100%,60%)" },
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

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        {/* Profile image with 3D card effect */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotateY: -15 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative perspective-1000">
            <div
              className="w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden card-3d"
              style={{
                border: "2px solid transparent",
                backgroundImage: "linear-gradient(hsl(230,22%,9%), hsl(230,22%,9%)), linear-gradient(135deg, hsl(195,100%,55%), hsl(280,80%,65%), hsl(320,90%,60%))",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                boxShadow: "0 0 40px hsl(195 100% 55% / 0.2), 0 0 80px hsl(280 80% 65% / 0.1)",
              }}
            >
              <img src={profileImg} alt="Mohammed Rasidh M" className="w-full h-full object-cover" />
            </div>
            {/* Floating tags */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 px-3 py-2 rounded-xl text-xs font-mono font-bold"
              style={{
                background: "hsl(195 100% 55% / 0.15)",
                border: "1px solid hsl(195 100% 55% / 0.4)",
                color: "hsl(195,100%,60%)",
                boxShadow: "0 0 15px hsl(195 100% 55% / 0.3)",
              }}
            >
              🎓 Final Year
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-mono font-bold"
              style={{
                background: "hsl(280 80% 65% / 0.15)",
                border: "1px solid hsl(280 80% 65% / 0.4)",
                color: "hsl(280,80%,70%)",
                boxShadow: "0 0 15px hsl(280 80% 65% / 0.3)",
              }}
            >
              ⭐ CGPA 8.58
            </motion.div>
          </div>
        </motion.div>

        {/* Bio text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-4">
            I am <span className="text-foreground font-semibold">Mohammed Rasidh M</span>, a passionate Computer Science student in my <span className="text-primary font-semibold">Final Year</span> at University College of Engineering, Nagercoil, maintaining a strong <span className="text-primary font-semibold">CGPA of 8.58</span>. I specialize in Artificial Intelligence, Machine Learning, and Face Recognition systems.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            My recent internship at <span className="text-accent font-semibold">CapeStart Software Private Limited</span> was a defining experience — I developed <span className="font-semibold" style={{ color: "hsl(195,100%,60%)" }}>FabSense</span>, an AI-based face recognition student attendance system that automates attendance using real-time computer vision.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            I enjoy building intelligent systems that automate processes, improve accessibility, and create meaningful impact. My goal is to grow as an <span className="text-primary font-semibold">AI Engineer</span> and develop solutions that make technology smarter and more beneficial for society.
          </p>

          <div className="grid grid-cols-3 gap-3">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="glass-3d rounded-lg p-3 flex flex-col items-center gap-2 text-center cursor-default"
                style={{ borderColor: `${h.color}30` }}
              >
                <h.icon size={18} style={{ color: h.color }} />
                <span className="text-xs text-foreground leading-tight">{h.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="glass-3d card-3d gradient-border rounded-xl p-5 text-center"
            style={{ borderColor: `${s.color}30` }}
          >
            <div className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
