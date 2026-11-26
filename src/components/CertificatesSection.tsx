import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA | Forage",
    date: "May 4, 2026",
    type: "Certificate of Completion",
    image: "/certificates/cert1.png",
    color: "hsl(195,100%,55%)",
    colorBg: "hsl(195 100% 55% / 0.08)",
    colorBorder: "hsl(195 100% 55% / 0.3)",
    tags: ["GenAI", "Data Analytics", "Simulation"],
  },
  {
    id: 2,
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "2026",
    type: "Certificate of Completion",
    image: "/certificates/cert2.png",
    color: "hsl(280,80%,65%)",
    colorBg: "hsl(280 80% 65% / 0.08)",
    colorBorder: "hsl(280 80% 65% / 0.3)",
    tags: ["Artificial Intelligence", "AI Frameworks", "Foundations"],
  },
  {
    id: 3,
    title: "Continuous Integration and Delivery — DevOps",
    issuer: "Infosys Springboard",
    date: "2025",
    type: "Course Completion Certificate",
    image: "/certificates/cert3.png",
    color: "hsl(320,90%,60%)",
    colorBg: "hsl(320 90% 60% / 0.08)",
    colorBorder: "hsl(320 90% 60% / 0.3)",
    tags: ["DevOps", "CI/CD", "Infosys"],
  },
  {
    id: 4,
    title: "Introduction to Agile Methodology",
    issuer: "Infosys Springboard",
    date: "2025",
    type: "Course Completion Certificate",
    image: "/certificates/cert4.png",
    color: "hsl(45,100%,60%)",
    colorBg: "hsl(45 100% 60% / 0.08)",
    colorBorder: "hsl(45 100% 60% / 0.3)",
    tags: ["Agile", "Scrum", "Project Management"],
  },
  {
    id: 5,
    title: "Introduction to Cognos Analytics",
    issuer: "IBM",
    date: "2025",
    type: "Certificate of Completion",
    image: "/certificates/cert5.png",
    color: "hsl(210,100%,60%)",
    colorBg: "hsl(210 100% 60% / 0.08)",
    colorBorder: "hsl(210 100% 60% / 0.3)",
    tags: ["IBM", "Data Analytics", "Cognos"],
  },
  {
    id: 6,
    title: "Agile Bootcamp — Full Stack Web Development",
    issuer: "Certificate of Participation",
    date: "2025",
    type: "Certificate of Participation",
    image: "/certificates/cert6.png",
    color: "hsl(150,80%,50%)",
    colorBg: "hsl(150 80% 50% / 0.08)",
    colorBorder: "hsl(150 80% 50% / 0.3)",
    tags: ["Full Stack", "Web Development", "Bootcamp"],
  },
];

const CertificatesSection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = () => setLightbox(null);
  const prev = () =>
    setLightbox((cur) => (cur === null ? null : cur === 1 ? certificates.length : cur - 1));
  const next = () =>
    setLightbox((cur) => (cur === null ? null : cur === certificates.length ? 1 : cur + 1));

  const activeCert = certificates.find((c) => c.id === lightbox);

  return (
    <section id="certificates" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
            My <span className="text-gradient">Certificates</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 text-sm">
            Credentials & Course Completions
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => openLightbox(cert.id)}
              className="glass-3d gradient-border rounded-xl overflow-hidden cursor-pointer group relative"
              style={{ borderColor: cert.colorBorder }}
            >
              {/* Certificate preview image */}
              <div className="relative h-44 overflow-hidden flex items-center justify-center" style={{ background: "#f5f5f5" }}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  style={{
                    objectFit: "contain",
                    padding: "6px",
                    filter: "contrast(1.08) saturate(1.1) sharpen(1)",
                    imageRendering: "auto",
                  }}
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2"
                  style={{ background: `${cert.color}30` }}
                >
                  <ExternalLink size={22} style={{ color: cert.color }} />
                  <span className="text-sm font-semibold" style={{ color: cert.color }}>
                    View Certificate
                  </span>
                </div>
                {/* Type badge */}
                <div
                  className="absolute top-2 left-2 text-xs font-mono px-2 py-1 rounded-md"
                  style={{
                    background: "hsl(230 22% 9% / 0.85)",
                    border: `1px solid ${cert.colorBorder}`,
                    color: cert.color,
                    backdropFilter: "none",
                  }}
                >
                  {cert.type}
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: cert.colorBg,
                      border: `1px solid ${cert.colorBorder}`,
                      boxShadow: `0 0 10px ${cert.color}20`,
                    }}
                  >
                    <Award size={16} style={{ color: cert.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold leading-snug">{cert.title}</h3>
                    <p className="text-xs font-mono mt-1" style={{ color: cert.color }}>
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{
                        background: cert.colorBg,
                        color: cert.color,
                        border: `1px solid ${cert.colorBorder}`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground font-mono">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Count summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-mono"
            style={{
              background: "hsl(195 100% 55% / 0.08)",
              border: "1px solid hsl(195 100% 55% / 0.25)",
              color: "hsl(195,100%,60%)",
            }}
          >
            <Award size={15} />
            {certificates.length} Certificates Earned
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "hsl(232 25% 5% / 0.95)" }}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute -top-4 -right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: "hsl(230 22% 12%)",
                  border: "1px solid hsl(230 18% 22%)",
                  color: "hsl(215,14%,60%)",
                }}
              >
                <X size={16} />
              </button>

              {/* Image */}
              <div
                className="rounded-2xl overflow-hidden flex items-center justify-center"
                style={{
                  border: `2px solid ${activeCert.colorBorder}`,
                  boxShadow: `0 0 50px ${activeCert.color}30`,
                  background: "#ffffff",
                  minHeight: "300px",
                }}
              >
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  style={{
                    display: "block",
                    maxWidth: "100%",
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                    imageRendering: "auto",
                    filter: "contrast(1.1) saturate(1.08) brightness(1.02)",
                  }}
                />
              </div>

              {/* Info bar */}
              <div
                className="mt-4 rounded-xl px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                style={{
                  background: "hsl(230 22% 9% / 0.95)",
                  border: `1px solid ${activeCert.colorBorder}`,
                }}
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">{activeCert.title}</p>
                  <p className="text-xs font-mono" style={{ color: activeCert.color }}>
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-full"
                    style={{
                      background: activeCert.colorBg,
                      color: activeCert.color,
                      border: `1px solid ${activeCert.colorBorder}`,
                    }}
                  >
                    {lightbox} / {certificates.length}
                  </span>
                </div>
              </div>

              {/* Prev / Next */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-10 h-10 rounded-full flex items-center justify-center transition-colors hidden sm:flex"
                style={{ background: "hsl(230 22% 12%)", border: "1px solid hsl(230 18% 22%)", color: "hsl(195,100%,60%)" }}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-10 h-10 rounded-full flex items-center justify-center transition-colors hidden sm:flex"
                style={{ background: "hsl(230 22% 12%)", border: "1px solid hsl(230 18% 22%)", color: "hsl(195,100%,60%)" }}
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificatesSection;
