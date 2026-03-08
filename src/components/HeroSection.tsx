import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Mail, Download } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const roles = [
  "AI & Machine Learning Enthusiast",
  "Full Stack Developer",
  "Computer Science Student",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 60);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 30);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden section-padding pt-32">
      {/* BG shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-mono text-sm mb-3">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Mohammed Rasidh <span className="text-gradient">M</span>
          </h1>
          <div className="h-8 mb-6">
            <span className="text-lg md:text-xl text-muted-foreground font-mono typing-cursor">
              {text}
            </span>
          </div>
          <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Building intelligent solutions through Artificial Intelligence, Machine Learning, and modern web technologies.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              <ExternalLink size={16} /> View Projects
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:text-primary transition-colors">
              <Mail size={16} /> Contact Me
            </a>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:border-accent hover:text-accent transition-colors">
              <Download size={16} /> Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/30 glow-border">
              <img src={profileImg} alt="Mohammed Rasidh M" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -z-10 inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl scale-110" />
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
        <ArrowDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
