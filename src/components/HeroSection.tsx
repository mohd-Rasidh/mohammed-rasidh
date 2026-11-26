import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Mail, Download, Sparkles } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const roles = [
  "AI & Machine Learning Engineer",
  "Full Stack Developer",
  "Final Year CSE Student",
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
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 28);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden section-padding pt-32 aurora-bg grid-pattern">
      {/* Animated background orbs */}
      <div className="absolute top-16 left-8 w-80 h-80 rounded-full blur-3xl animate-pulse-glow"
        style={{ background: "radial-gradient(circle, hsl(195 100% 55% / 0.18), transparent 70%)" }} />
      <div className="absolute bottom-16 right-8 w-96 h-96 rounded-full blur-3xl animate-pulse-glow"
        style={{ background: "radial-gradient(circle, hsl(280 80% 65% / 0.16), transparent 70%)", animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl animate-pulse-glow"
        style={{ background: "radial-gradient(circle, hsl(320 90% 60% / 0.08), transparent 70%)", animationDelay: "1s" }} />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
            background: i % 3 === 0 ? "hsl(195 100% 55%)" : i % 3 === 1 ? "hsl(280 80% 65%)" : "hsl(320 90% 60%)",
            boxShadow: `0 0 10px currentColor`,
          }}
          animate={{ y: [-10, 10, -10], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono mb-6"
          >
            <Sparkles size={14} />
            <span>Final Year · CGPA 8.58</span>
            <Sparkles size={14} />
          </motion.div>

          <p className="text-primary font-mono text-sm mb-3 neon-text">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Mohammed Rasidh{" "}
            <span
              className="text-gradient"
              style={{ WebkitTextStroke: "1px transparent" }}
            >
              M
            </span>
          </h1>

          <div className="h-9 mb-6 flex items-center">
            <span
              className="text-lg md:text-xl font-mono typing-cursor"
              style={{ color: "hsl(195 100% 60%)", textShadow: "0 0 20px hsl(195 100% 55% / 0.6)" }}
            >
              {text}
            </span>
          </div>

          <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed text-base">
            Building intelligent solutions through <span className="text-primary font-semibold">Artificial Intelligence</span>,
            {" "}<span className="text-accent font-semibold">Machine Learning</span>, and modern web technologies.
            Specialized in AI-powered face recognition systems.
          </p>

          <div className="flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all"
              style={{
                background: "linear-gradient(135deg, hsl(195,100%,55%), hsl(280,80%,65%))",
                color: "hsl(232,25%,5%)",
                boxShadow: "0 0 20px hsl(195 100% 55% / 0.4)",
              }}
            >
              <ExternalLink size={16} /> View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border font-medium transition-all hover:bg-primary/10"
              style={{ borderColor: "hsl(195 100% 55% / 0.5)", color: "hsl(195 100% 60%)" }}
            >
              <Mail size={16} /> Contact Me
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download="Mohammed_Rasidh_Resume.pdf"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border font-medium transition-all hover:bg-accent/10"
              style={{ borderColor: "hsl(280 80% 65% / 0.5)", color: "hsl(280 80% 70%)" }}
            >
              <Download size={16} /> Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Right — clean profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Soft glow behind image */}
            <div
              className="absolute -inset-6 rounded-full blur-3xl animate-pulse-glow pointer-events-none"
              style={{ background: "radial-gradient(circle, hsl(195 100% 55% / 0.2), hsl(280 80% 65% / 0.12), transparent 70%)" }}
            />
            {/* Profile image */}
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden"
              style={{
                border: "3px solid transparent",
                backgroundImage: "linear-gradient(hsl(230,22%,9%), hsl(230,22%,9%)), linear-gradient(135deg, hsl(195,100%,55%), hsl(280,80%,65%))",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                boxShadow: "0 0 40px hsl(195 100% 55% / 0.3), 0 0 80px hsl(280 80% 65% / 0.15)",
              }}
            >
              <img src={profileImg} alt="Mohammed Rasidh M" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-glow"
        style={{ color: "hsl(195 100% 55%)" }}
        whileHover={{ scale: 1.2 }}
      >
        <ArrowDown size={28} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
