import { useState, useEffect } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  Users, Star, BookOpen, MapPin, Trophy, Heart, Bus, MessageSquare,
  ChevronLeft, ChevronRight,
  Phone, ArrowRight, Calendar
} from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { RevealItem, RevealStagger } from "@/components/motion/RevealStagger";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from "@/lib/animations";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GradientCard } from "@/components/ui/gradient-card";
import {
  TestimonialsSection,
  type Testimonial,
} from "@/components/ui/simple-animated-testimonials";

const localImage = (fileName: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${encodeURIComponent(fileName)}`;

const heroSlides = [
  {
    label: "Annual Day",
    tagline: "Where Every Child Grows, Learns & Shines",
    imageUrl: localImage("Annual day.png"),
  },
  {
    label: "Fun Games",
    tagline: "Learning Beyond the Classroom",
    imageUrl: localImage("Games.png"),
  },
  {
    label: "Yellow Day",
    tagline: "Celebrations That Spark Creativity",
    imageUrl: localImage("Yellow day.png"),
  },
  {
    label: "Independence Day",
    tagline: "Building Pride, Values, and Confidence",
    imageUrl: localImage("Independance day.png"),
  },
  {
    label: "Gandhi Jayanti",
    tagline: "Strong Foundations for a Bright Future",
    imageUrl: localImage("Screenshot 2026-04-09 at 1.14.51 PM.png"),
  },
  {
    label: "Women’s Day",
    tagline: "Every Child Learns, Performs, and Shines",
    imageUrl: localImage("womens day.jpg"),
  },
  {
    label: "Diwali Celebrations",
    tagline: "A Joyful School Life for Every Child",
    imageUrl: localImage("Diwali.png"),
  },
  {
    label: "Rama Navami Celebrations",
    tagline: "Tradition, Learning, and Values Together",
    imageUrl: localImage("Rama Navami.jpg"),
  },
  {
    label: "Shiva Rathri Celebrations",
    tagline: "A Nurturing School in BHEL Township",
    imageUrl: localImage("Shiva rathri.jpg"),
  },
  {
    label: "Sankranthi Celebration",
    tagline: "Where Curiosity Meets Confidence",
    imageUrl: localImage("sankranthi.jpg"),
  },
  {
    label: "Christmas Celebration",
    tagline: "Growing with Care, Learning, and Joy",
    imageUrl: localImage("chrismas.png"),
  },
];

const stats = [
  { icon: Users, value: "200+", label: "Happy Students" },
  { icon: Star, value: "4.7 ★", label: "Google Rating" },
  { icon: BookOpen, value: "Pre-K to 5", label: "Classes Offered" },
  { icon: MapPin, value: "BHEL Township", label: "RC Puram, Hyderabad" },
];

const programOfferings = [
  {
    badgeText: "Telangana State Board",
    badgeColor: "#2563eb",
    title: "Regular Academics",
    description:
      "Telangana State Board curriculum, English medium, Classes Pre-K to 5 — strong foundational skills.",
    ctaText: "View Academics",
    ctaHref: "/academics",
    imageUrl: localImage("Screenshot 2026-04-09 at 1.14.51 PM.png"),
    gradient: "blue" as const,
  },
  {
    badgeText: "Sports & play",
    badgeColor: "#d97706",
    title: "Sports & Outdoor",
    description:
      "Physical activities, group games, outdoor play, and an exciting Annual Sports Day.",
    ctaText: "See Student Life",
    ctaHref: "/student-life",
    imageUrl: localImage("Games.png"),
    gradient: "orange" as const,
  },
  {
    badgeText: "Creativity",
    badgeColor: "#9333ea",
    title: "Arts & Culture",
    description:
      "Drawing, craft, dance, singing and joyful celebration of all cultural festivals.",
    ctaText: "Browse Gallery",
    ctaHref: "/gallery",
    imageUrl: localImage("Diwali.png"),
    gradient: "purple" as const,
  },
  {
    badgeText: "Clubs & groups",
    badgeColor: "#059669",
    title: "Extracurricular Clubs",
    description:
      "Organised club activities, group learning and creative projects for every child.",
    ctaText: "Explore activities",
    ctaHref: "/student-life",
    imageUrl: localImage("Yellow day.png"),
    gradient: "green" as const,
  },
];

const whyChoose = [
  {
    icon: MapPin,
    title: "Close to BHEL Township",
    desc: "Conveniently located — perfect for BHEL colony families in RC Puram.",
    gradient: "from-blue-500/10 to-indigo-500/10",
    iconColor: "text-blue-600",
  },
  {
    icon: Heart,
    title: "Safe & Caring Environment",
    desc: "Small class sizes, attentive teachers, and a warm nurturing atmosphere.",
    gradient: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-500",
  },
  {
    icon: Bus,
    title: "Transport Facility",
    desc: "School van service available covering BHEL Township and surrounding areas.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconColor: "text-emerald-600",
  },
  {
    icon: Trophy,
    title: "Holistic Development",
    desc: "Balanced approach — academics, sports, arts and character all together.",
    gradient: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-600",
  },
  {
    icon: Star,
    title: "Affordable Quality Education",
    desc: "Quality Telangana Board education at value-for-money fees.",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconColor: "text-violet-600",
  },
  {
    icon: MessageSquare,
    title: "Regular Parent Communication",
    desc: "Notices, circulars, PTM and open-door policy for parents.",
    gradient: "from-sky-500/10 to-cyan-500/10",
    iconColor: "text-sky-600",
  },
];

const parentTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya M.",
    role: "Parent of a Class 2 Student",
    content:
      "My daughter has blossomed since joining ROBOMINDS. The teachers are very caring and involved. I can see the difference in her confidence every day.",
    rating: 5,
    avatar: "",
    initials: "PM",
    fallbackClassName: "bg-blue-600",
  },
  {
    id: 2,
    name: "Raju K.",
    role: "Parent of a Class 3 Student",
    content:
      "The school has a wonderful balance of academics and activities. My son loves going to school every single day. The teachers truly know each child individually.",
    rating: 5,
    avatar: "",
    initials: "RK",
    fallbackClassName: "bg-amber-600",
  },
  {
    id: 3,
    name: "Sunita V.",
    role: "Parent of Nursery & Class 1 Students",
    content:
      "Both my children study here and we are very happy. The school is very close to our home in BHEL Township and the transport service is reliable and safe.",
    rating: 5,
    avatar: "",
    initials: "SV",
    fallbackClassName: "bg-green-600",
  },
];

const galleryPreviews = [
  {
    label: "Annual Day",
    color: "from-purple-400 to-purple-600",
    imageUrl: localImage("Annual day.png"),
  },
  {
    label: "Fun Games",
    color: "from-green-400 to-green-600",
    imageUrl: localImage("Games.png"),
  },
  {
    label: "Yellow Day",
    color: "from-amber-400 to-amber-600",
    imageUrl: localImage("Yellow day.png"),
  },
  {
    label: "Women’s Day",
    color: "from-blue-400 to-blue-600",
    imageUrl: localImage("womens day.jpg"),
  },
  {
    label: "Rama Navami Celebrations",
    color: "from-pink-400 to-pink-600",
    imageUrl: localImage("Rama Navami.jpg"),
  },
  {
    label: "Gandhi Jayanti",
    color: "from-indigo-400 to-indigo-600",
    imageUrl: localImage("Screenshot 2026-04-09 at 1.14.51 PM.png"),
  },
];

const upcomingEvents = [
  {
    name: "Annual Sports Day",
    date: "18 January 2025",
    desc: "Students from all classes compete in exciting outdoor games. Parents welcome!",
    badgeColor: "#0ea5e9",
    gradient: "blue" as const,
  },
  {
    name: "Annual Day 2025",
    date: "22 February 2025",
    desc: "A spectacular evening of dance, drama, music and prize distribution.",
    badgeColor: "#f97316",
    gradient: "orange" as const,
  },
  {
    name: "Parent-Teacher Meeting",
    date: "15 March 2025",
    desc: "Term 2 PTM — discuss your child's progress with class teachers.",
    badgeColor: "#eab308",
    gradient: "green" as const,
  },
];

const marqueeTrust = [
  "Telangana State Board",
  "Pre-Primary to Class 5",
  "4.7★ on Google",
  "BHEL Township",
  "Safe & caring campus",
  "Transport available",
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div>
      {/* HERO SECTION */}
      <motion.section
        className="relative flex min-h-[85vh] items-center justify-center overflow-hidden transition-all duration-1000"
        data-hero-banner="true"
        data-testid="section-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55 }}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(7, 35, 67, 0.78) 0%, rgba(8, 71, 115, 0.72) 55%, rgba(5, 31, 58, 0.82) 100%), url("${slide.imageUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mb-6 inline-block rounded-full bg-amber-500 px-4 py-1.5 text-sm font-bold text-white shadow-lg"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-white animate-pulse" />
                {slide.label}
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.h1
                key={`tag-${currentSlide}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mb-4 text-4xl font-bold leading-tight text-white md:text-6xl"
              >
                {slide.tagline}
              </motion.h1>
            </AnimatePresence>
            <motion.p
              variants={fadeUp}
              className="mb-8 max-w-2xl text-lg text-blue-200 md:text-xl"
            >
              Pre-Primary to Class 5 | Telangana State Board | Bhavanipuram, RC Puram, Hyderabad
            </motion.p>
            <motion.div variants={fadeUp} className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/admissions"
                  className="group relative inline-flex h-14 min-w-[260px] items-center justify-center overflow-hidden rounded-xl bg-amber-500 px-8 text-base font-bold text-white shadow-xl transition-all hover:bg-amber-600 hover:shadow-amber-500/40"
                  data-testid="button-apply-hero"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">Apply for Admission</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/gallery"
                  className="inline-flex h-14 min-w-[260px] items-center justify-center rounded-xl border border-white/40 bg-white/20 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
                  data-testid="button-gallery-hero"
                >
                  View Gallery
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "w-6 bg-amber-400" : "w-2 bg-white/40"}`}
              data-testid={`slide-dot-${i}`}
            />
          ))}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.35)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition-colors"
          data-testid="button-slide-prev"
        >
          <ChevronLeft className="h-5 w-5" />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.35)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentSlide((s) => (s + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition-colors"
          data-testid="button-slide-next"
        >
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </motion.section>

      {/* STATS BAR */}
      <SectionReveal className="border-b border-gray-100 bg-white shadow-sm" data-testid="section-stats">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealStagger className="grid grid-cols-2 divide-x divide-y divide-gray-100 lg:grid-cols-4 lg:divide-y-0">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <RevealItem
                key={i}
                className="group flex items-center gap-4 p-6"
                data-testid={`stat-${i}`}
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 320, damping: 22 } }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-50 transition-colors group-hover:bg-amber-100">
                  <Icon className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900">{value}</div>
                  <div className="text-sm text-gray-500">{label}</div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </SectionReveal>

      {/* ABOUT SNIPPET */}
      <SectionReveal className="bg-gray-50 py-16" data-testid="section-about-snippet">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">About Us</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>
                A Nurturing School in the Heart of BHEL Township
              </h2>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                ROBOMINDS SCHOOL is a co-educational primary school in Bhavanipuram, RC Puram, offering quality education from Pre-Primary to Class 5 under the Telangana State Board.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We believe every child learns best in a warm, encouraging environment. Our dedicated teachers, structured curriculum, and vibrant school life create confident, curious, and compassionate learners.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                data-testid="button-know-more"
              >
                Know More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div
              className="relative"
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="h-72 w-full overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/robominds-school-building.png`}
                  alt="ROBOMINDS SCHOOL building"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="absolute -bottom-4 -right-4 rounded-xl bg-amber-500 px-5 py-3 text-white shadow-lg"
              >
                <div className="text-2xl font-bold">4.7 ★</div>
                <div className="text-xs">Google Rating</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </SectionReveal>

      {/* PROGRAMS / OFFERINGS */}
      <SectionReveal className="bg-white py-16" data-testid="section-programs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-500">What We Offer</div>
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "hsl(220,60%,25%)" }}>
              Our Programmes
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-amber-400" />
          </motion.div>
          <RevealStagger className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {programOfferings.map((card, i) => (
              <RevealItem
                key={i}
                className="min-h-[280px]"
                data-testid={`program-card-${i}`}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
              >
                <GradientCard
                  badgeText={card.badgeText}
                  badgeColor={card.badgeColor}
                  title={card.title}
                  description={card.description}
                  ctaText={card.ctaText}
                  ctaHref={card.ctaHref}
                  imageUrl={card.imageUrl}
                  showImage={false}
                  gradient={card.gradient}
                />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </SectionReveal>

      {/* WHY CHOOSE US — Apna Haath–style cards, 3×2 grid on large screens */}
      <SectionReveal className="bg-gray-50 py-24 lg:py-32" data-testid="section-why-choose">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-accent" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-600">
              Why Parents Choose Us
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
              The ROBOMINDS Difference
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              What makes ROBOMINDS the trusted choice for families in BHEL Township and RC Puram.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {whyChoose.map(({ icon: Icon, title, desc, gradient, iconColor }, i) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300 } }}
                className="group relative cursor-default overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-8 shadow-lg backdrop-blur-md"
                data-testid={`reason-card-${i}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className={`h-[26px] w-[26px] ${iconColor}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-primary transition-colors group-hover:text-primary">
                    {title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{desc}</p>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      {/* TESTIMONIALS — motion.div avoids nested <section> (TestimonialsSection uses <section>) */}
      <motion.div
        className="bg-white"
        data-testid="section-testimonials"
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <TestimonialsSection
          className="bg-transparent"
          eyebrow="Parent Reviews"
          title="What Our Parents Say"
          subtitle="4.7★ rated on Google Reviews"
          testimonials={parentTestimonials}
          autoRotateInterval={7000}
          showVerifiedBadge={false}
        />
        <div className="relative overflow-hidden border-t border-gray-100 py-6">
          <div className="flex animate-marquee-slow whitespace-nowrap">
            {[...marqueeTrust, ...marqueeTrust].map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-3 text-sm font-medium text-muted-foreground/70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* GALLERY PREVIEW */}
      <SectionReveal className="bg-gray-50 py-16" data-testid="section-gallery-preview">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-500">Our Gallery</div>
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "hsl(220,60%,25%)" }}>
              Life at ROBOMINDS
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-amber-400" />
          </motion.div>
          <RevealStagger className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryPreviews.map(({ label, color, imageUrl }, i) => (
              <RevealItem
                key={i}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-2 shadow-lg backdrop-blur-md"
                data-testid={`gallery-preview-${i}`}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
              >
                <div
                  className={`relative flex h-44 items-end overflow-hidden rounded-xl bg-gradient-to-br ${color}`}
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1)), url("${imageUrl}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-95" />
                  <div className="pointer-events-none absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/10" />
                  <span className="relative z-10 m-3 rounded-md bg-black/35 px-2.5 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
                    {label}
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </RevealItem>
            ))}
          </RevealStagger>
          <div className="text-center">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-blue-900 px-8 py-3 font-semibold text-blue-900 transition-all hover:bg-blue-900 hover:text-white"
                data-testid="button-view-gallery"
              >
                View Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </SectionReveal>

      {/* ADMISSION CTA BANNER */}
      <SectionReveal
        className="px-4 py-16"
        style={{ background: "linear-gradient(135deg, hsl(220,60%,20%) 0%, hsl(220,60%,30%) 100%)" }}
        data-testid="section-cta"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="mb-4 inline-block rounded-full bg-green-500 px-4 py-1 text-sm font-bold text-white"
          >
            ADMISSIONS OPEN
          </motion.div>
          <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">Admissions Open for 2025–26</h2>
          <p className="mb-8 text-lg text-blue-200">
            Accepting applications for Pre-Primary to Class 5 | Limited seats available
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setEnquiryOpen(true)}
              className="rounded-xl bg-amber-500 px-8 py-3.5 font-bold text-white shadow-xl transition-colors hover:bg-amber-600"
              data-testid="button-enquire-now-cta"
            >
              Enquire Now
            </motion.button>
            <motion.a
              href="tel:+919441868384"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 rounded-xl border border-white/40 bg-white/20 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-white/30"
              data-testid="button-call-cta"
            >
              <Phone className="h-4 w-4" />
              Call Us: +91 94418 68384
            </motion.a>
          </div>
        </div>
      </SectionReveal>

      {/* UPCOMING EVENTS */}
      <SectionReveal className="bg-white py-16" data-testid="section-events">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-500">What&apos;s Coming</div>
              <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="flex items-center gap-1 text-sm font-semibold text-blue-700 transition-colors hover:text-amber-500"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <RevealStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {upcomingEvents.map(({ name, date, desc, badgeColor, gradient }, i) => (
              <RevealItem
                key={i}
                className="min-h-[220px]"
                data-testid={`event-card-${i}`}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300 } }}
              >
                <GradientCard
                  badgeText={date}
                  badgeColor={badgeColor}
                  title={name}
                  description={desc}
                  ctaText="View Event Details"
                  ctaHref="/events"
                  imageUrl=""
                  showImage={false}
                  gradient={gradient}
                />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </SectionReveal>

      {/* CONTACT MAP SECTION */}
      <SectionReveal className="bg-gray-50 py-16" data-testid="section-contact-map">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <motion.div
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Find Us</div>
              <h2 className="text-3xl font-bold mb-6" style={{ color: "hsl(220,60%,25%)" }}>Visit Our School</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Address</div>
                    <div className="text-gray-600 text-sm">6-52, Rd No. 2, Phase 2, Bhavanipuram, RC Puram, Hyderabad — 502032</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Phone</div>
                    <a href="tel:+919441868384" className="text-blue-700 text-sm hover:underline">+91 94418 68384</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">WhatsApp</div>
                    <a href="https://wa.me/919441868384" target="_blank" rel="noopener noreferrer" className="text-green-600 text-sm hover:underline">Message Us on WhatsApp</a>
                  </div>
                </div>
              </div>
              <a
                href="https://maps.app.goo.gl/pZvySFGzC9hHQFKu5"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold text-sm"
                data-testid="button-get-directions"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </motion.div>
            <motion.div
              className="h-72 overflow-hidden rounded-2xl bg-gray-200 shadow-xl"
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <iframe
                title="ROBOMINDS SCHOOL Location"
                width="100%"
                height="100%"
                frameBorder={0}
                style={{ border: 0 }}
                src="https://www.google.com/maps?q=ROBOMINDS%20SCHOOL%2C%20Ramachandrapuram%2C%20Hyderabad%2C%20Telangana&output=embed"
                allowFullScreen
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </SectionReveal>

      {/* Enquiry Modal */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
              Enquire About Admission
            </DialogTitle>
          </DialogHeader>
          <EnquiryForm />
        </DialogContent>
      </Dialog>
    </div>
  );
}
