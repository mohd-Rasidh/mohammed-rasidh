import { Github, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <span className="text-lg font-bold text-gradient">MR</span>
        <span className="text-foreground">.</span>
      </div>

      <div className="flex gap-6 text-sm text-muted-foreground">
        {["Home", "About", "Skills", "Projects", "Contact"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-primary transition-colors">
            {l}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a href="https://github.com/mohd-Rasidh" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com/in/mohammed-rasidh-m-b042472a1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Linkedin size={18} />
        </a>
      </div>
    </div>
    <p className="text-center text-xs text-muted-foreground mt-6">
      © 2026 Mohammed Rasidh M | Built with passion for AI and innovation.
    </p>
  </footer>
);

export default Footer;
