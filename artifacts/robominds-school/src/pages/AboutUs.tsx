import { Link } from "wouter";
import { ArrowRight, Target, Eye, Heart, BookOpen, Users2, MessageSquare, MapPin } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";
import EnquiryForm from "@/components/EnquiryForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useRef, useState } from "react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const values = [
  {
    icon: Heart,
    name: "Care",
    desc: "Every child is seen, heard and supported every single day.",
    gradient: "from-rose-500 to-pink-500",
    tint: "from-rose-500/10 to-pink-500/10",
  },
  {
    icon: BookOpen,
    name: "Discipline",
    desc: "Structured learning within a positive, encouraging environment.",
    gradient: "from-blue-500 to-indigo-500",
    tint: "from-blue-500/10 to-indigo-500/10",
  },
  {
    icon: Target,
    name: "Creativity",
    desc: "Arts, craft and activities are given equal importance alongside academics.",
    gradient: "from-violet-500 to-purple-500",
    tint: "from-violet-500/10 to-purple-500/10",
  },
  {
    icon: MessageSquare,
    name: "Honesty",
    desc: "Transparent, open communication with parents at all times.",
    gradient: "from-amber-500 to-orange-500",
    tint: "from-amber-500/10 to-orange-500/10",
  },
  {
    icon: Users2,
    name: "Community",
    desc: "Proud part of the BHEL Township neighbourhood and its families.",
    gradient: "from-emerald-500 to-teal-500",
    tint: "from-emerald-500/10 to-teal-500/10",
  },
];

const schoolFacts = [
  { label: "Board", value: "Telangana State Board" },
  { label: "Medium", value: "English Medium" },
  { label: "Classes", value: "Pre-Primary to Class 5" },
  { label: "Rating", value: "4.7 / 5 on Google" },
  { label: "Location", value: "Bhavanipuram, RC Puram" },
  { label: "Transport", value: "School Van Available" },
];

const whyReasons = [
  {
    title: "Located within BHEL Township",
    desc: "A safe, familiar neighbourhood — convenient for BHEL colony families.",
    gradient: "from-blue-500/10 to-indigo-500/10",
  },
  {
    title: "Small, Caring Class Sizes",
    desc: "Every child gets individual attention — teachers know every student personally.",
    gradient: "from-rose-500/10 to-pink-500/10",
  },
  {
    title: "Balanced Approach",
    desc: "Academics, sports, arts and culture — all given equal importance.",
    gradient: "from-amber-500/10 to-orange-500/10",
  },
  {
    title: "Regular Parent Involvement",
    desc: "Open notices, PTM and direct communication with teachers.",
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
];

const localImage = (fileName: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${encodeURIComponent(fileName)}`;

export default function AboutUs() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const coreValuesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: coreValuesRef,
    offset: ["start center", "end center"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div>
      <PageBanner
        title="About Us"
        subtitle="A school built on care, learning & growth — in the heart of BHEL Township"
        breadcrumb="About Us"
      />

      {/* OUR STORY */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Story</div>
              <h2 className="text-3xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>
                How ROBOMINDS SCHOOL Came to Be
              </h2>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                ROBOMINDS SCHOOL was established to provide quality, nurturing primary education to the families of BHEL Township and Bhavanipuram. We believe the early years of a child's education shape their confidence and love of learning for life.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded by educators passionate about early childhood development, our school was created to fill a need in the RC Puram community — a place where every child would feel safe, valued, and genuinely excited to learn each day.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                What began as a small neighbourhood school has grown into a trusted institution, known for its caring teachers, active parent community, and the warm, family-like atmosphere that makes ROBOMINDS truly special.
              </p>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Apply for Admission <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="h-80 overflow-hidden rounded-2xl shadow-xl">
              <img
                src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/robominds-school-building.png`}
                alt="ROBOMINDS SCHOOL building in Bhavanipuram"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* VISION & MISSION */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Direction</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Vision & Mission</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and nurturing primary school in RC Puram, where every child grows academically, creatively and emotionally — becoming confident, compassionate individuals ready for a bright future.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide quality Telangana State Board education from Pre-Primary to Class 5, with equal emphasis on academics, sports, arts, and character building — in a safe, caring, and inclusive environment.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* PRINCIPAL'S MESSAGE */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">From the Principal's Desk</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Principal's Message</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden shadow border border-white/40 bg-white">
                  <img
                    src={localImage("Principal.png")}
                    alt="Principal of ROBOMINDS SCHOOL"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">Ms. Anusha Reddy</div>
                  <div className="text-gray-500 text-sm">Principal, ROBOMINDS SCHOOL</div>
                </div>
              </div>
              <blockquote className="space-y-4 text-gray-700 leading-relaxed">
                <p>Dear Parents and Students,</p>
                <p>
                  At ROBOMINDS SCHOOL, we believe every child carries a spark — a unique curiosity, a special gift, a potential waiting to unfold. Our job as educators is not just to teach, but to create an environment where that spark can grow into something beautiful.
                </p>
                <p>
                  Education in the early years is not only about reading and writing — it is about building confidence, developing a love for learning, and helping children understand who they are and what they are capable of. Every morning assembly, every art class, every sports day moment — these are the building blocks of character.
                </p>
                <p>
                  We are deeply committed to partnering with you as parents. No school can succeed without the support of a caring family — and together, we can give each child the best possible start in life.
                </p>
                <p>
                  I warmly invite you to visit ROBOMINDS SCHOOL, meet our dedicated team, and experience firsthand the warm, nurturing environment we have built for your child.
                </p>
                <p className="font-semibold text-blue-900">Warm regards,<br />Ms. Anusha Reddy<br />Principal, ROBOMINDS SCHOOL</p>
              </blockquote>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">
                <img
                  src={localImage("Principal.png")}
                  alt="Ms. Anusha Reddy, Principal"
                  className="h-[420px] w-full rounded-xl object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* CORE VALUES */}
      <SectionReveal className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What We Stand For</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Our Core Values</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
            <p className="mt-4 text-base text-gray-500">
              Getting started is simple - these values guide every interaction in our school community.
            </p>
          </div>
          <motion.div
            ref={coreValuesRef}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-black/10 md:-translate-x-px" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-secondary md:-translate-x-px"
            />
            <div className="space-y-8">
              {values.map(({ icon: Icon, name, desc, gradient, tint }, i) => (
                <motion.div
                  key={name}
                  variants={fadeUp}
                  className={`relative flex flex-col md:flex-row items-start gap-5 md:gap-8 ${
                    i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""
                  }`}
                >
                  <div className="relative z-10 md:absolute md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      whileInView={{ scale: [0.5, 1.1, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.1 }}
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg ring-4 ring-gray-50`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.7} />
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ y: -6, transition: { type: "spring", stiffness: 300 } }}
                    className={`group relative overflow-hidden rounded-2xl border border-black/5 bg-white p-6 shadow-md ${
                      i % 2 === 1 ? "md:mr-auto" : "md:ml-auto"
                    } md:w-[calc(50%-2.5rem)]`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${tint} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                    <div className="relative z-10">
                      <span className="inline-block text-xs font-bold text-amber-500 mb-2 uppercase tracking-wider">
                        Core Value {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading font-bold text-2xl text-primary mb-2">{name}</h3>
                      <p className="text-[15px] leading-relaxed text-gray-500">{desc}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionReveal>

      {/* SCHOOL FACTS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Key Facts</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>School at a Glance</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {schoolFacts.map(({ label, value }, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100 text-center">
                <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-1">{label}</div>
                <div className="text-gray-900 font-bold text-lg">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* MEET THE STAFF */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Team</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Meet Our Staff</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>
                Dedicated Teachers, Caring Mentors
              </h3>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Our team at ROBOMINDS SCHOOL is made up of passionate educators who
                believe in nurturing every child with patience, empathy, and
                personal attention. From Pre-Primary to Class 5, our teachers work
                closely with students to build strong academic foundations and
                confident personalities.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We focus on interactive learning, regular parent communication, and
                creating a joyful classroom environment where children feel safe,
                valued, and motivated to explore. Every staff member plays an
                important role in shaping not just marks, but values and character.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Together, our teachers and support staff create a family-like
                atmosphere that makes ROBOMINDS a trusted school for BHEL Township
                and RC Puram families.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">
              <img
                src={localImage("womens day.jpg")}
                alt="ROBOMINDS SCHOOL staff team"
                className="h-[360px] w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* WHY CHOOSE US */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Why ROBOMINDS</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>What Makes Us Different</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {whyReasons.map(({ title, desc, gradient }, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative z-10">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                    <span className="text-sm font-bold text-amber-600">{i + 1}</span>
                  </div>
                  <div className="mb-2 font-semibold text-primary">{title}</div>
                  <div className="text-sm leading-relaxed text-muted-foreground">{desc}</div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal
        className="py-14 px-4 text-center"
        style={{ background: "linear-gradient(135deg, hsl(220,60%,20%), hsl(220,60%,30%))" }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to join the ROBOMINDS family?</h2>
        <p className="text-blue-200 mb-6">Come see our school — we'd love to show you around.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setEnquiryOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Apply for Admission
          </button>
          <a
            href="tel:+919441868384"
            className="flex items-center gap-2 bg-white/20 border border-white/30 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/30 transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Call Us Now
          </a>
        </div>
      </SectionReveal>

      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Enquire About Admission</DialogTitle>
          </DialogHeader>
          <EnquiryForm />
        </DialogContent>
      </Dialog>
    </div>
  );
}
