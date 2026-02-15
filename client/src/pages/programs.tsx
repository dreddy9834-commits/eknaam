import { motion } from "framer-motion";
import { useSEO } from "@/lib/seo";
import { ArrowRight, Briefcase, Users, BookOpen, GraduationCap, Star, Lightbulb, Building2, Clock, Target, Coins, Heart } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

const vppPrograms = [
  {
    title: "Monthly Group Sessions",
    audience: "Working professionals, business beginners",
    points: ["Interactive group learning environment", "Practical business case studies", "Networking with like-minded individuals", "Monthly assignments for implementation"],
    duration: "2-3 hours per session",
    format: "In-person & Online",
    icon: Users,
  },
  {
    title: "Tailored Individual Coaching",
    audience: "Entrepreneurs, serious business builders",
    points: ["One-on-one mentorship sessions", "Customized business growth plan", "Direct access to mentor guidance", "Progress tracking & accountability"],
    duration: "1-hour sessions, bi-weekly",
    format: "In-person / Video Call",
    icon: Target,
  },
  {
    title: "Business Foundation Workshop",
    audience: "Complete beginners, career changers",
    points: ["Business fundamentals from scratch", "Marketing & sales strategies", "Financial management basics", "Building your first income stream"],
    duration: "Intensive 2-day workshop",
    format: "In-person",
    icon: Building2,
  },
];

const eknaamPrograms = [
  {
    title: "Children's Money Bootcamp",
    audience: "Children aged 8-12",
    points: ["Understanding money basics through games", "Saving and budgeting activities", "Entrepreneurial thinking exercises", "Real-world money scenarios"],
    duration: "8-week program",
    format: "In-person, interactive",
    icon: Coins,
  },
  {
    title: "Leadership Development",
    audience: "Teens aged 13-16",
    points: ["Confidence and public speaking", "Decision-making frameworks", "Team leadership activities", "Goal setting and achievement"],
    duration: "12-week program",
    format: "In-person, workshops",
    icon: Star,
  },
  {
    title: "Practical Finance Workshop",
    audience: "Children aged 10-16",
    points: ["Investment concepts simplified", "Business plan creation activity", "Financial goal mapping", "Parent-child financial planning"],
    duration: "Weekend workshops",
    format: "In-person, hands-on",
    icon: Lightbulb,
  },
];

function ProgramCard({ program, accentColor, bgColor }: { program: typeof vppPrograms[0]; accentColor: string; bgColor: string }) {
  return (
    <Card className="h-full hover-elevate">
      <CardContent className="p-6 md:p-8">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: bgColor }}>
            <program.icon className="w-6 h-6" style={{ color: accentColor }} />
          </div>
          <div>
            <h3 className="text-lg font-semibold" style={{ color: "#4A5F7F" }}>{program.title}</h3>
            <p className="text-xs text-muted-foreground">{program.audience}</p>
          </div>
        </div>

        <ul className="space-y-2 mb-5">
          {program.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm">
              <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: accentColor }} />
              <span className="text-muted-foreground">{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-5">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {program.duration}</span>
          <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {program.format}</span>
        </div>

        <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" className="gap-2 text-sm p-0" style={{ color: accentColor }}>
            Enquire Now <ArrowRight className="w-4 h-4" />
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}

export default function Programs() {
  useSEO({
    title: "Programs | VPP Group - Financial Education",
    description: "Explore VPP programs for adults and EKNAAM programs for children. Monthly sessions, individual coaching, workshops, and children's bootcamps.",
  });

  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden" data-testid="section-programs-hero">
        <div className="absolute inset-0">
          <motion.img
            src="/images/eknam-children.png"
            alt="Financial education"
            className="w-full h-full object-cover"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 py-32">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><SectionLabel>Programs</SectionLabel></motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Our Programs
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/80 max-w-xl text-lg">
              Comprehensive financial education programs designed for every age group — from children building foundations to adults creating wealth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ backgroundColor: "#FAF8F5" }} data-testid="section-program-tabs">
        <div className="max-w-[1200px] mx-auto px-5">
          <Tabs defaultValue="vpp" className="w-full">
            <div className="flex justify-center mb-10">
              <TabsList className="h-12">
                <TabsTrigger value="vpp" data-testid="tab-vpp" className="gap-2 px-6">
                  <Briefcase className="w-4 h-4" />
                  VPP (Adults)
                </TabsTrigger>
                <TabsTrigger value="eknaam" data-testid="tab-eknaam" className="gap-2 px-6">
                  <GraduationCap className="w-4 h-4" />
                  EKNAAM (Children)
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="vpp">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {vppPrograms.map((p) => (
                  <motion.div key={p.title} variants={scaleUp}>
                    <ProgramCard program={p} accentColor="#8B9D83" bgColor="#E8EDE6" />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="eknaam">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {eknaamPrograms.map((p) => (
                  <motion.div key={p.title} variants={scaleUp}>
                    <ProgramCard program={p} accentColor="#D4896B" bgColor="#F5E6DD" />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ backgroundColor: "#8B9D83" }} data-testid="section-programs-cta">
        <div className="max-w-[800px] mx-auto px-5 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 mb-8">
            Talk to our team and find the perfect program for you or your child.
          </p>
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
            <Button data-testid="button-programs-whatsapp" className="gap-2 px-8" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
              <SiWhatsapp className="w-5 h-5" />
              Start a Conversation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
