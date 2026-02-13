import { motion } from "framer-motion";
import { useSEO } from "@/lib/seo";
import { Target, Eye, Heart, Shield, Zap, Users, BookOpen, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold mb-3" style={{ color: "#8B9D83" }}>
      {children}
    </span>
  );
}

export default function About() {
  useSEO({
    title: "About VPP Group | Our Mission & Story",
    description: "Learn about VPP Group's mission to transform families through practical financial education. 15+ years of experience, 500+ families guided.",
  });

  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden" data-testid="section-about-hero">
        <div className="absolute inset-0">
          <motion.img
            src="/images/vpp-workshop.png"
            alt="VPP Workshop"
            className="w-full h-full object-cover"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 py-32">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><SectionLabel>About Us</SectionLabel></motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Our Story
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/80 max-w-xl text-lg">
              From a simple belief that every family deserves financial freedom, VPP Group was born to transform how India thinks about money.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ backgroundColor: "#FAF8F5" }} data-testid="section-mission-vision">
        <div className="max-w-[1200px] mx-auto px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div variants={fadeLeft}>
              <Card className="h-full border-0" style={{ backgroundColor: "#E8EDE6" }}>
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center mb-5" style={{ backgroundColor: "#8B9D83" }}>
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold mb-3" style={{ color: "#4A5F7F" }}>Our Mission</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    To provide practical, values-based financial education that empowers every member of a family — from children to adults — to achieve lasting financial independence and prosperity.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeRight}>
              <Card className="h-full border-0" style={{ backgroundColor: "#F5E6DD" }}>
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center mb-5" style={{ backgroundColor: "#D4896B" }}>
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold mb-3" style={{ color: "#4A5F7F" }}>Our Vision</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    A world where every family has the knowledge, skills, and confidence to build generational wealth while staying rooted in strong ethical values and principles.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-values">
        <div className="max-w-[1200px] mx-auto px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp}><SectionLabel>मूल्ये</SectionLabel></motion.div>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
              Core Values
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Heart, title: "Family First", desc: "Every program is designed with family transformation in mind" },
              { icon: Shield, title: "Ethics & Integrity", desc: "We believe in values-based financial growth without shortcuts" },
              { icon: Zap, title: "Practical Learning", desc: "Real skills you can apply immediately, not just theory" },
              { icon: Users, title: "Community", desc: "A supportive network that grows and learns together" },
            ].map((v) => (
              <motion.div key={v.title} variants={scaleUp}>
                <Card className="h-full text-center border-0 hover-elevate" style={{ backgroundColor: "#E8EDE6" }}>
                  <CardContent className="p-6">
                    <v.icon className="w-8 h-8 mx-auto mb-4" style={{ color: "#8B9D83" }} />
                    <h3 className="font-semibold mb-2" style={{ color: "#4A5F7F" }}>{v.title}</h3>
                    <p className="text-xs text-muted-foreground">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ backgroundColor: "#4A5F7F" }} data-testid="section-impact">
        <div className="max-w-[1200px] mx-auto px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Our Impact in Numbers
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { num: "500+", label: "Families Guided", icon: Users },
              { num: "15+", label: "Years of Experience", icon: Award },
              { num: "50+", label: "Workshops Conducted", icon: BookOpen },
              { num: "1000+", label: "Students Trained", icon: Zap },
            ].map((s) => (
              <motion.div key={s.label} variants={scaleUp} className="text-center p-6">
                <s.icon className="w-8 h-8 mx-auto mb-3 text-white/60" />
                <span className="text-3xl md:text-4xl font-bold text-white block mb-1">{s.num}</span>
                <span className="text-white/60 text-sm">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
