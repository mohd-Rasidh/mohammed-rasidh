import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? {
        background: "hsl(230 22% 9% / 0.85)",
        backdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid hsl(195 100% 55% / 0.1)",
        boxShadow: "0 4px 30px hsl(232 25% 5% / 0.5), 0 0 1px hsl(195 100% 55% / 0.1)",
        padding: "12px 0",
      } : { padding: "20px 0" }}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold flex items-center gap-2"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, hsl(195,100%,55%), hsl(280,80%,65%))",
              boxShadow: "0 0 15px hsl(195 100% 55% / 0.4)",
            }}
          >
            <Zap size={16} style={{ color: "hsl(232,25%,5%)" }} />
          </div>
          <span className="text-gradient">MR</span>
          <span className="text-foreground">.</span>
        </motion.a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm px-3 py-2 rounded-lg transition-all duration-300"
              style={{
                color: active === l.href ? "hsl(195,100%,60%)" : "hsl(215,14%,55%)",
              }}
            >
              {active === l.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: "hsl(195 100% 55% / 0.1)",
                    border: "1px solid hsl(195 100% 55% / 0.2)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{l.label}</span>
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <motion.button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          whileTap={{ scale: 0.9 }}
          style={{ color: "hsl(195,100%,60%)" }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "hsl(230 22% 9% / 0.95)",
              backdropFilter: "blur(20px)",
              borderTop: "1px solid hsl(195 100% 55% / 0.1)",
            }}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-sm py-2.5 px-4 rounded-lg transition-all"
                  style={{
                    color: active === l.href ? "hsl(195,100%,60%)" : "hsl(215,14%,55%)",
                    background: active === l.href ? "hsl(195 100% 55% / 0.08)" : "transparent",
                    border: active === l.href ? "1px solid hsl(195 100% 55% / 0.15)" : "1px solid transparent",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
