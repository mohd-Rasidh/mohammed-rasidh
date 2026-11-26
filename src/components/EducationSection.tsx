import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award, TrendingUp } from "lucide-react";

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
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        {/* Timeline line */}
        <div
          className="absolute left-8 top-0 bottom-0 w-0.5"
          style={{ background: "linear-gradient(to bottom, hsl(195,100%,55%), hsl(280,80%,65%), transparent)" }}
        />

        <div className="relative pl-20">
          {/* Timeline dot */}
          <div
            className="absolute left-4 top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center -translate-x-1/2"
            style={{
              borderColor: "hsl(195,100%,55%)",
              background: "hsl(195 100% 55% / 0.1)",
              boxShadow: "0 0 15px hsl(195 100% 55% / 0.5)",
            }}
          >
            <GraduationCap size={14} style={{ color: "hsl(195,100%,55%)" }} />
          </div>

          <div className="glass-3d card-3d gradient-border rounded-xl p-7">
            <h3 className="text-xl font-semibold mb-1">B.E Computer Science and Engineering</h3>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-5">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} style={{ color: "hsl(195,100%,55%)" }} />
                University College of Engineering, Nagercoil
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} style={{ color: "hsl(280,80%,65%)" }} />
                2023 – 2027 (Expected)
              </span>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span
                className="text-xs font-mono px-3 py-1.5 rounded-full font-semibold"
                style={{
                  background: "hsl(195 100% 55% / 0.1)",
                  color: "hsl(195,100%,55%)",
                  border: "1px solid hsl(195 100% 55% / 0.3)",
                  boxShadow: "0 0 10px hsl(195 100% 55% / 0.2)",
                }}
              >
                4th Year · Final Year
              </span>
              <span
                className="text-xs font-mono px-3 py-1.5 rounded-full font-semibold"
                style={{
                  background: "hsl(280 80% 65% / 0.1)",
                  color: "hsl(280,80%,65%)",
                  border: "1px solid hsl(280 80% 65% / 0.3)",
                  boxShadow: "0 0 10px hsl(280 80% 65% / 0.2)",
                }}
              >
                2026–27
              </span>
            </div>

            {/* CGPA card */}
            <div
              className="rounded-xl p-5 mb-6 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, hsl(195 100% 55% / 0.08), hsl(280 80% 65% / 0.05))",
                border: "1px solid hsl(195 100% 55% / 0.2)",
              }}
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{ background: "radial-gradient(ellipse at top right, hsl(195 100% 55% / 0.15), transparent 60%)" }}
              />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "hsl(45 100% 60% / 0.15)", border: "1px solid hsl(45 100% 60% / 0.3)" }}
                  >
                    <Award size={18} style={{ color: "hsl(45,100%,60%)" }} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Current CGPA</p>
                    <p className="text-3xl font-bold text-gradient-gold">8.58</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} style={{ color: "hsl(195,100%,55%)" }} />
                  <span className="text-sm font-mono" style={{ color: "hsl(195,100%,55%)" }}>High Achiever</span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span className="font-mono">Degree Progress</span>
                <span className="font-mono font-semibold" style={{ color: "hsl(195,100%,55%)" }}>Final Year</span>
              </div>
              <div className="h-2.5 bg-secondary rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "88%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
                  className="h-full rounded-full relative"
                  style={{ background: "linear-gradient(90deg, hsl(195,100%,55%), hsl(280,80%,65%), hsl(320,90%,60%))" }}
                >
                  <div className="absolute inset-0 shimmer rounded-full" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
