import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useSEO } from "@/lib/seo";
import mentorPhoto from "@assets/image_1770963926658.png";
import eknaamImg1 from "@assets/WhatsApp_Image_2026-03-01_at_9.33.12_PM_1772381162737.jpeg";
import eknaamImg2 from "@assets/WhatsApp_Image_2026-03-01_at_9.33.13_PM_(1)_1772381162739.jpeg";
import eknaamImg3 from "@assets/WhatsApp_Image_2026-03-01_at_9.33.13_PM_1772381162739.jpeg";
import eknaamImg4 from "@assets/WhatsApp_Image_2026-03-01_at_9.33.14_PM_1772381162740.jpeg";
import eknaamImg5 from "@assets/WhatsApp_Image_2026-03-01_at_9.33.15_PM_1772381162740.jpeg";
import vppImg1 from "@assets/WhatsApp_Image_2026-03-01_at_9.39.05_PM_(1)_1772381432750.jpeg";
import vppImg2 from "@assets/WhatsApp_Image_2026-03-01_at_9.39.05_PM_(2)_1772381432751.jpeg";
import vppImg3 from "@assets/WhatsApp_Image_2026-03-01_at_9.39.05_PM_(3)_1772381432751.jpeg";
import vppImg4 from "@assets/WhatsApp_Image_2026-03-01_at_9.39.05_PM_1772381432751.jpeg";
import vppImg5 from "@assets/WhatsApp_Image_2026-03-01_at_9.39.06_PM_1772381432751.jpeg";
import {
  ArrowRight,
  Briefcase,
  BookOpen,
  Users,
  Star,
  Key,
  Building2,
  Lightbulb,
  Coins,
  Heart,
  Bird,
  MessageCircle,
  Search,
  GraduationCap,
  Trophy,
  Phone,
  Mail,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};

const fadeDown = {
  hidden: { opacity: 0, y: -30 },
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

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold mb-3" style={{ color: "#8B9D83" }}>
      {children}
    </span>
  );
}

function HeroSection() {
  return (
    <section className="relative flex flex-col overflow-hidden" data-testid="section-hero">
      <div className="relative min-h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <motion.img
            src="/images/hero-family.png"
            alt="Family learning together"
            className="w-full h-full object-cover"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 py-32 md:py-40">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.h1
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight mb-5"
              style={{ fontFamily: "'Mukta', 'Poppins', sans-serif" }}
            >
              तुमच्या कुटुंबाचे आर्थिक आणि मानसिक भविष्य बदला
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed max-w-xl"
            >
              VPP आणि EKNAAM — मोठ्यांपासून लहानांपर्यंत, पैशाचे शिक्षण जे तुमच्या कुटुंबाला आर्थिक स्वातंत्र्य देईल.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                <Button data-testid="button-hero-whatsapp" className="gap-2 text-base px-6" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
                  <SiWhatsapp className="w-5 h-5" />
                  WhatsApp वर संपर्क करा
                </Button>
              </a>
              <a href="#mission">
                <Button variant="outline" data-testid="button-hero-learn-more" className="gap-2 text-base px-6 text-white border-white/30 bg-white/10 backdrop-blur-sm">
                  अधिक जाणून घ्या
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-2 text-white/60 text-sm">
              <Users className="w-4 h-4" />
              <span>500+ families transformed</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 py-8 md:py-10 text-center" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(74,95,127,0.95) 40%, #4A5F7F 100%)" }}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-[800px] mx-auto px-5"
        >
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-relaxed mb-1"
            style={{ fontFamily: "'Mukta', 'Poppins', sans-serif" }}
          >
            तुम्ही कमावते आहात…
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed mb-5"
            style={{ fontFamily: "'Mukta', 'Poppins', sans-serif" }}
          >
            पण यशाचा खरा अर्थ कोणी समजावून सांगितला आहे का?
          </motion.p>
          <motion.div variants={fadeUp}>
            <a href="#mission">
              <Button data-testid="button-start-understanding" className="gap-2 px-6" style={{ backgroundColor: "#D4896B", borderColor: "#D4896B" }}>
                समजून घ्या — Start Understanding
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function MissionSection() {
  const pillars = [
    {
      num: "01",
      title: "Knowledge",
      marathi: "पैसा हे ज्ञान आहे, नशीब नाही",
      desc: "Financial literacy is the foundation of every successful financial journey.",
      icon: BookOpen,
    },
    {
      num: "02",
      title: "Systems",
      marathi: "Motivation fades, money skills stay",
      desc: "We build practical systems and habits that create lasting financial independence.",
      icon: Briefcase,
    },
    {
      num: "03",
      title: "Values",
      marathi: "Ethics and values are the base of business",
      desc: "Every financial decision is rooted in strong ethical values and family principles.",
      icon: Heart,
    },
  ];

  return (
    <section id="mission" className="py-16 md:py-24" style={{ backgroundColor: "#FAF8F5" }} data-testid="section-mission">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center max-w-[800px] mx-auto mb-14"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>आमचा उद्देश</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "#4A5F7F" }}
          >
            Financial Growth & Mind Stability
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
            We don't just inspire — we equip. Our programs build real financial skills, practical business knowledge, and value-based thinking that lasts a lifetime.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map((p, i) => (
            <motion.div key={p.num} variants={i === 1 ? fadeUp : i === 0 ? fadeLeft : fadeRight}>
              <Card className="h-full border-0 hover-elevate" style={{ backgroundColor: "#E8EDE6" }}>
                <CardContent className="p-8">
                  <span className="text-5xl font-bold block mb-4" style={{ color: "#8B9D83", opacity: 0.3 }}>
                    {p.num}
                  </span>
                  <p.icon className="w-8 h-8 mb-4" style={{ color: "#8B9D83" }} />
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "#4A5F7F" }}>{p.title}</h3>
                  <p className="text-sm font-medium mb-2" style={{ color: "#8B9D83" }}>{p.marathi}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TargetAudienceSection() {
  return (
    <section className="py-16 md:py-24" data-testid="section-audience">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>कोणासाठी?</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
            Two Programs — One Mission
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <motion.div variants={fadeLeft}>
            <Card className="h-full hover-elevate" style={{ borderColor: "#8B9D83", borderWidth: "2px" }}>
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md flex items-center justify-center mb-5" style={{ backgroundColor: "#E8EDE6" }}>
                  <Briefcase className="w-6 h-6" style={{ color: "#8B9D83" }} />
                </div>
                <h3 className="text-xl font-semibold mb-0.5" style={{ color: "#4A5F7F" }}>VPP</h3>
                <p className="text-xs font-medium mb-1" style={{ color: "#8B9D83" }}>व्यावसायिक प्रशिक्षण प्रबोधिनी</p>
                <p className="text-sm text-muted-foreground mb-5">Practical Business Training</p>
                <ul className="space-y-3">
                  {[
                    "Businessmen & entrepreneurs",
                    "Parenting awareness",
                    "Financial clarity",
                    "Business beginners & strugglers",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#8B9D83" }} />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/programs">
                  <Button variant="ghost" data-testid="button-learn-vpp" className="mt-6 gap-2" style={{ color: "#8B9D83" }}>
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeRight}>
            <Card className="h-full hover-elevate" style={{ borderColor: "#D4896B", borderWidth: "2px" }}>
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md flex items-center justify-center mb-5" style={{ backgroundColor: "#F5E6DD" }}>
                  <GraduationCap className="w-6 h-6" style={{ color: "#D4896B" }} />
                </div>
                <h3 className="text-xl font-semibold mb-0.5" style={{ color: "#4A5F7F" }}>EKNAAM — Children</h3>
                <p className="text-xs font-medium mb-1" style={{ color: "#D4896B" }}>Eknaam Child Training Institute</p>
                <p className="text-sm text-muted-foreground mb-5">Financial Literacy from Early Age</p>
                <ul className="space-y-3">
                  {[
                    "Brain Tourism",
                    "Industrial & commercial visits",
                    "Spiritual development",
                    "Confidence building",
                    "Communication skills",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#D4896B" }} />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/programs">
                  <Button variant="ghost" data-testid="button-learn-eknaam" className="mt-6 gap-2" style={{ color: "#D4896B" }}>
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ComparisonSection() {
  const rows = [
    { aspect: "Focus", vpp: "Income growth & business skills", eknaam: "Money foundation & mindset", vppIcon: Briefcase, eknaamIcon: BookOpen },
    { aspect: "Age Group", vpp: "No limited age", eknaam: "3-18 years", vppIcon: Users, eknaamIcon: GraduationCap },
    { aspect: "Outcome", vpp: "Multiple income streams", eknaam: "Financial confidence", vppIcon: Coins, eknaamIcon: Star },
    { aspect: "Method", vpp: "Practical business training", eknaam: "Interactive learning", vppIcon: Building2, eknaamIcon: Lightbulb },
    { aspect: "Duration", vpp: "Monthly sessions", eknaam: "Age-appropriate modules", vppIcon: Trophy, eknaamIcon: BookOpen },
  ];

  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "#F5F1EB" }} data-testid="section-comparison">
      <div className="max-w-[1000px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>VPP × EKNAAM</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
            Compare Our Programs
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
        >
          <div className="hidden md:block">
            <div className="rounded-md overflow-hidden border border-border">
              <div className="grid grid-cols-3 text-white text-sm font-semibold" style={{ backgroundColor: "#4A5F7F" }}>
                <div className="p-4">Aspect</div>
                <div className="p-4 border-l border-white/20">VPP</div>
                <div className="p-4 border-l border-white/20">EKNAAM (Children)</div>
              </div>
              {rows.map((row, i) => (
                <motion.div
                  key={row.aspect}
                  variants={fadeUp}
                  className="grid grid-cols-3 text-sm"
                  style={{ backgroundColor: i % 2 === 0 ? "#FFFFFF" : "#E8EDE6" }}
                >
                  <div className="p-4 font-medium text-foreground">{row.aspect}</div>
                  <div className="p-4 border-l border-border flex items-center gap-2">
                    <row.vppIcon className="w-4 h-4 shrink-0" style={{ color: "#8B9D83" }} />
                    <span className="text-muted-foreground">{row.vpp}</span>
                  </div>
                  <div className="p-4 border-l border-border flex items-center gap-2">
                    <row.eknaamIcon className="w-4 h-4 shrink-0" style={{ color: "#D4896B" }} />
                    <span className="text-muted-foreground">{row.eknaam}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="md:hidden space-y-4">
            {rows.map((row) => (
              <motion.div key={row.aspect} variants={fadeUp}>
                <Card className="border-0" style={{ backgroundColor: "#FFFFFF" }}>
                  <CardContent className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#4A5F7F" }}>{row.aspect}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-medium mb-1" style={{ color: "#8B9D83" }}>VPP</p>
                        <p className="text-sm text-muted-foreground">{row.vpp}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium mb-1" style={{ color: "#D4896B" }}>EKNAAM</p>
                        <p className="text-sm text-muted-foreground">{row.eknaam}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-12"
        >
          <motion.p variants={fadeUp} className="text-center text-sm text-muted-foreground mb-6">
            तुम्हाला वाटतं तुम्ही खालीलपैकी एकात बसता?
          </motion.p>
          <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "VPP", sub: "I'm an adult seeking growth", icon: Briefcase, color: "#8B9D83", bgColor: "#E8EDE6" },
              { title: "EKNAAM", sub: "I want my child to learn", icon: GraduationCap, color: "#D4896B", bgColor: "#F5E6DD" },
              { title: "Both", sub: "Family transformation", icon: Users, color: "#4A5F7F", bgColor: "#E5EAF0" },
            ].map((opt) => (
              <Link key={opt.title} href="/contact">
                <Card className="h-full cursor-pointer hover-elevate" style={{ borderColor: opt.color, borderWidth: "2px" }}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-md flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: opt.bgColor }}>
                      <opt.icon className="w-6 h-6" style={{ color: opt.color }} />
                    </div>
                    <h4 className="font-semibold mb-1" style={{ color: opt.color }}>{opt.title}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{opt.sub}</p>
                    <Button variant="ghost" className="text-xs gap-1" style={{ color: opt.color }} data-testid={`button-choose-${opt.title.toLowerCase()}`}>
                      Get Started <ArrowRight className="w-3 h-3" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCTASection() {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: "#8B9D83" }} data-testid="section-contact-cta">
      <div className="max-w-[1200px] mx-auto px-5 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            तयार आहात का तुमचा आर्थिक प्रवास सुरू करायला?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/80 mb-8 max-w-xl mx-auto">
            आमच्या टीमसोबत बोला आणि तुमच्या गरजेनुसार योग्य कार्यक्रम निवडा
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
              <Button data-testid="button-cta-whatsapp" className="gap-2 px-6" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
                <SiWhatsapp className="w-5 h-5" />
                WhatsApp
              </Button>
            </a>
            <a href="tel:+919999999999">
              <Button variant="outline" data-testid="button-cta-call" className="gap-2 px-6 text-white border-white/30 bg-white/10 backdrop-blur-sm">
                <Phone className="w-4 h-4" />
                Call Now
              </Button>
            </a>
            <a href="mailto:info@vppgroup.in">
              <Button variant="outline" data-testid="button-cta-email" className="gap-2 px-6 text-white border-white/30 bg-white/10 backdrop-blur-sm">
                <Mail className="w-4 h-4" />
                Email
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProgramsPreviewSection() {
  const vppPrograms = [
    { title: "Monthly Group Sessions", desc: "Join interactive monthly sessions focused on practical business skills, income strategies, and financial planning.", icon: Users },
    { title: "Individual Coaching", desc: "Personalized one-on-one mentorship tailored to your specific business goals and financial situation.", icon: Briefcase },
    { title: "Business Foundation Workshop", desc: "Intensive workshops covering business fundamentals, marketing, and implementation strategies.", icon: Building2 },
  ];
  const eknaamPrograms = [
    { title: "Children's Money Bootcamp", desc: "Age-appropriate modules teaching saving, spending, and earning through interactive activities.", icon: BookOpen },
    { title: "Leadership Development", desc: "Build confidence, decision-making skills, and entrepreneurial thinking from an early age.", icon: Star },
    { title: "Practical Finance Workshop", desc: "Real-world scenarios and hands-on learning that makes money concepts fun and memorable.", icon: Lightbulb },
  ];

  return (
    <section className="py-16 md:py-24" data-testid="section-programs">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>कार्यक्रम</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
            Our Training Modules
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            <h3 className="text-lg font-semibold mb-5 flex items-center gap-2" style={{ color: "#8B9D83" }}>
              <Briefcase className="w-5 h-5" /> VPP Programs
            </h3>
            <div className="space-y-4">
              {vppPrograms.map((p) => (
                <motion.div key={p.title} variants={fadeLeft}>
                  <Card className="hover-elevate">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: "#E8EDE6" }}>
                        <p.icon className="w-5 h-5" style={{ color: "#8B9D83" }} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1" style={{ color: "#4A5F7F" }}>{p.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            <h3 className="text-lg font-semibold mb-5 flex items-center gap-2" style={{ color: "#D4896B" }}>
              <GraduationCap className="w-5 h-5" /> EKNAAM Programs
            </h3>
            <div className="space-y-4">
              {eknaamPrograms.map((p) => (
                <motion.div key={p.title} variants={fadeRight}>
                  <Card className="hover-elevate">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: "#F5E6DD" }}>
                        <p.icon className="w-5 h-5" style={{ color: "#D4896B" }} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1" style={{ color: "#4A5F7F" }}>{p.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-10">
          <Link href="/programs">
            <Button variant="outline" data-testid="button-view-programs" className="gap-2">
              View All Programs <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function GalleryLightbox({ images, activeIndex, onClose, onPrev, onNext }: {
  images: { src: string; alt: string }[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
        onClick={onClose}
        data-testid="gallery-lightbox"
      >
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute top-4 right-4 text-white/80 hover:text-white z-50 p-2"
          data-testid="button-lightbox-close"
        >
          <X className="w-7 h-7" />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-2 md:left-6 text-white/70 hover:text-white z-50 p-2"
          data-testid="button-lightbox-prev"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-2 md:right-6 text-white/70 hover:text-white z-50 p-2"
          data-testid="button-lightbox-next"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        <motion.img
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          src={images[activeIndex].src}
          alt={images[activeIndex].alt}
          className="max-w-[92vw] max-h-[88vh] object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
          data-testid={`img-lightbox-${activeIndex}`}
        />

        <div className="absolute bottom-4 text-white/60 text-sm">
          {activeIndex + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function EknaamGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images = [
    { src: eknaamImg1, alt: "EKNAAM program group photo - children and parents together" },
    { src: eknaamImg2, alt: "EKNAAM program participants showing enthusiasm" },
    { src: eknaamImg3, alt: "EKNAAM program team photo" },
    { src: eknaamImg4, alt: "EKNAAM program event group photo" },
    { src: eknaamImg5, alt: "EKNAAM program indoor event" },
  ];

  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "#FDF5F0" }} data-testid="section-eknaam-gallery">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>गॅलरी</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#D4896B" }}>
            EKNAAM Gallery
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Moments from our children's financial education programs
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={i % 2 === 0 ? fadeLeft : fadeRight}
              className={`relative group cursor-pointer overflow-hidden rounded-xl ${i === 0 ? "col-span-2 md:col-span-2 row-span-2" : ""}`}
              onClick={() => setLightboxIndex(i)}
              data-testid={`img-eknaam-gallery-${i}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i === 0 ? "h-[300px] sm:h-[400px] md:h-full" : "h-[180px] sm:h-[220px] md:h-[250px]"}`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={images}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
        />
      )}
    </section>
  );
}

function VppGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images = [
    { src: vppImg1, alt: "VPP business training - large group session" },
    { src: vppImg2, alt: "VPP program participants at seminar" },
    { src: vppImg3, alt: "VPP training session - audience engaged" },
    { src: vppImg4, alt: "VPP program team photo" },
    { src: vppImg5, alt: "VPP business training - workshop in progress" },
  ];

  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "#F0F4EE" }} data-testid="section-vpp-gallery">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>गॅलरी</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#8B9D83" }}>
            VPP Gallery
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Highlights from our business training programs
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={i % 2 === 0 ? fadeLeft : fadeRight}
              className={`relative group cursor-pointer overflow-hidden rounded-xl ${i === 0 ? "col-span-2 md:col-span-2 row-span-2" : ""}`}
              onClick={() => setLightboxIndex(i)}
              data-testid={`img-vpp-gallery-${i}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i === 0 ? "h-[300px] sm:h-[400px] md:h-full" : "h-[180px] sm:h-[220px] md:h-[250px]"}`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={images}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
        />
      )}
    </section>
  );
}

function MentorSection() {
  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "#F5F1EB" }} data-testid="section-mentor">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
            className="flex justify-center items-center"
          >
            <div className="relative w-full max-w-[320px] md:max-w-[420px] mx-auto">
              <motion.div
                className="absolute -top-4 -left-4 w-24 h-24 md:w-32 md:h-32 border-t-4 border-l-4 rounded-none"
                style={{ borderColor: "#8B9D83" }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-24 h-24 md:w-32 md:h-32 border-b-4 border-r-4 rounded-none"
                style={{ borderColor: "#D4896B" }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              />
              <img
                src={mentorPhoto}
                alt="Founder & Mentor"
                className="w-full object-contain brightness-105 contrast-105 relative z-10"
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>आमचा मार्गदर्शक</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: "#4A5F7F" }}>
              Meet Your Mentor
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-sm mb-6 leading-relaxed">
              With over 15 years of experience in financial education and business mentorship, our founder has guided hundreds of families toward financial independence. His practical, values-based approach makes complex financial concepts accessible to everyone — from young children to working professionals.
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4 mb-6">
              {[
                { num: "500+", label: "Families Guided" },
                { num: "15+", label: "Years Experience" },
                { num: "50+", label: "Workshops" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 rounded-md" style={{ backgroundColor: "#E8EDE6" }}>
                  <span className="text-xl font-bold block" style={{ color: "#8B9D83" }}>{stat.num}</span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible>
                <AccordionItem value="poem" className="border-b-0">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline" style={{ color: "#4A5F7F" }}>
                    मनातून आलेले शब्द — Founder's Message
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="p-4 rounded-md text-sm leading-relaxed" style={{ backgroundColor: "#E8EDE6", color: "#4A5F7F" }}>
                      <p className="italic">
                        "पैसा कमावणे हे कौशल्य आहे, पण ते टिकवणे हे ज्ञान आहे. आम्ही तुम्हाला दोन्ही शिकवतो — कारण तुमच्या कुटुंबाचे भविष्य तुमच्या हातात आहे."
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { num: "1", title: "Connect", desc: "WhatsApp/Call consultation to understand your goals", icon: MessageCircle },
    { num: "2", title: "Assess", desc: "Identify the right program and discuss expectations", icon: Search },
    { num: "3", title: "Start Learning", desc: "Join sessions and begin practical implementation", icon: GraduationCap },
    { num: "4", title: "Transform", desc: "Achieve financial goals with ongoing support", icon: Trophy },
  ];

  return (
    <section className="py-16 md:py-24" data-testid="section-process">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>प्रक्रिया</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
            How It Works
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, i) => (
            <motion.div key={step.num} variants={scaleUp} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 right-0 w-full h-px border-t-2 border-dashed" style={{ borderColor: "#8B9D83", opacity: 0.3, transform: "translateX(50%)" }} />
              )}
              <Card className="h-full text-center border-0">
                <CardContent className="p-6">
                  <span className="text-5xl font-bold block mb-3" style={{ color: "#8B9D83", opacity: 0.2 }}>
                    {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-md flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#E5EAF0" }}>
                    <step.icon className="w-6 h-6" style={{ color: "#4A5F7F" }} />
                  </div>
                  <h3 className="font-semibold mb-2" style={{ color: "#4A5F7F" }}>{step.title}</h3>
                  <p className="text-xs text-muted-foreground">{step.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    { quote: "पहिल्यांदाच मी माझ्या पैशांचा मालक झाले", english: "For the first time, I became the master of my money", icon: Key },
    { quote: "माझं लहान व्यवसाय आता उभं आहे", english: "My small business is now standing on its own", icon: Building2 },
    { quote: "माझं मुलं आता पैशांबद्दल विचार करतात", english: "My children now think about money wisely", icon: Lightbulb },
    { quote: "I now have 3 income streams", english: "Multiple sources of stable income", icon: Coins },
    { quote: "मला माझे मूल्य समजले", english: "I understood my true value and worth", icon: Heart },
    { quote: "No more salary dependency fear", english: "Freedom from the fear of losing a job", icon: Bird },
  ];

  return (
    <section className="py-16 md:py-24" style={{ background: "linear-gradient(180deg, #FAF8F5, #E8EDE6)" }} data-testid="section-testimonials">
      <div className="max-w-[1200px] mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeUp}><SectionLabel>अनुभव</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: "#4A5F7F" }}>
            तुमचा प्रवास कसा असेल?
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div key={t.quote} variants={i % 2 === 0 ? fadeLeft : fadeRight}>
              <Card className="h-full hover-elevate border-0 bg-white dark:bg-card">
                <CardContent className="p-6">
                  <span className="text-4xl font-bold leading-none block mb-3" style={{ color: "#8B9D83", opacity: 0.25 }}>"</span>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: "#E8EDE6" }}>
                      <t.icon className="w-4 h-4" style={{ color: "#8B9D83" }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: "#4A5F7F" }}>{t.quote}</p>
                      <p className="text-xs text-muted-foreground">{t.english}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: "#8B9D83" }} data-testid="section-final-cta">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(/images/pattern-bg.png)", backgroundSize: "200px" }} />
      <div className="relative max-w-[800px] mx-auto px-5 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            तुमचा आर्थिक प्रवास आजपासून सुरू करा
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/80 mb-2">
            एक संपर्क तुमचं आयुष्य बदलू शकतो
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8">
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
              <Button data-testid="button-final-cta" className="gap-2 text-base px-8" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
                <SiWhatsapp className="w-5 h-5" />
                आज संपर्क करा
              </Button>
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="text-white/50 text-xs mt-4">No spam. Only growth.</motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  useSEO({
    title: "VPP Group | Financial Education for Families",
    description: "Transform your family's financial future with VPP (adults) and EKNAAM (children) programs. Practical financial education from foundation to freedom.",
  });

  return (
    <div>
      <HeroSection />
      <MissionSection />
      <TargetAudienceSection />
      <ComparisonSection />
      <ContactCTASection />
      <ProgramsPreviewSection />
      <EknaamGallerySection />
      <VppGallerySection />
      <MentorSection />
      <ProcessSection />
      <TestimonialsSection />
      <FinalCTASection />
    </div>
  );
}
