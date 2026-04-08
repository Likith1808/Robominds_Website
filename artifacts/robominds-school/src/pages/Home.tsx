import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Users, Star, BookOpen, MapPin, Trophy, Heart, Bus, MessageSquare,
  GraduationCap, Palette, Dumbbell, Users2, ChevronLeft, ChevronRight,
  Phone, ArrowRight, Calendar
} from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const heroSlides = [
  {
    bg: "from-blue-900 via-blue-800 to-indigo-900",
    label: "Morning Assembly",
    tagline: "Where Every Child Grows, Learns & Shines",
  },
  {
    bg: "from-indigo-900 via-purple-800 to-blue-900",
    label: "Classroom Learning",
    tagline: "Building Strong Foundations for Life",
  },
  {
    bg: "from-blue-800 via-blue-900 to-slate-900",
    label: "Sports Day 2024",
    tagline: "Nurturing Future Champions",
  },
];

const stats = [
  { icon: Users, value: "200+", label: "Happy Students" },
  { icon: Star, value: "4.7 ★", label: "Google Rating" },
  { icon: BookOpen, value: "Pre-K to 5", label: "Classes Offered" },
  { icon: MapPin, value: "BHEL Township", label: "RC Puram, Hyderabad" },
];

const programs = [
  {
    icon: GraduationCap,
    title: "Regular Academics",
    desc: "Telangana State Board curriculum, English medium, Classes Pre-K to 5 — strong foundational skills.",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    iconBg: "bg-blue-100",
  },
  {
    icon: Dumbbell,
    title: "Sports & Outdoor",
    desc: "Physical activities, group games, outdoor play, and an exciting Annual Sports Day.",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-amber-100",
  },
  {
    icon: Palette,
    title: "Arts & Culture",
    desc: "Drawing, craft, dance, singing and joyful celebration of all cultural festivals.",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    iconBg: "bg-purple-100",
  },
  {
    icon: Users2,
    title: "Extracurricular Clubs",
    desc: "Organised club activities, group learning and creative projects for every child.",
    color: "bg-green-50 text-green-700 border-green-200",
    iconBg: "bg-green-100",
  },
];

const whyChoose = [
  { icon: MapPin, title: "Close to BHEL Township", desc: "Conveniently located — perfect for BHEL colony families in RC Puram." },
  { icon: Heart, title: "Safe & Caring Environment", desc: "Small class sizes, attentive teachers, and a warm nurturing atmosphere." },
  { icon: Bus, title: "Transport Facility", desc: "School van service available covering BHEL Township and surrounding areas." },
  { icon: Trophy, title: "Holistic Development", desc: "Balanced approach — academics, sports, arts and character all together." },
  { icon: Star, title: "Affordable Quality Education", desc: "Quality Telangana Board education at value-for-money fees." },
  { icon: MessageSquare, title: "Regular Parent Communication", desc: "Notices, circulars, PTM and open-door policy for parents." },
];

const testimonials = [
  {
    name: "Priya M.",
    child: "Parent of a Class 2 Student",
    initials: "PM",
    color: "bg-blue-600",
    quote: "My daughter has blossomed since joining ROBOMINDS. The teachers are very caring and involved. I can see the difference in her confidence every day.",
  },
  {
    name: "Raju K.",
    child: "Parent of a Class 3 Student",
    initials: "RK",
    color: "bg-amber-600",
    quote: "The school has a wonderful balance of academics and activities. My son loves going to school every single day. The teachers truly know each child individually.",
  },
  {
    name: "Sunita V.",
    child: "Parent of Nursery & Class 1 Students",
    initials: "SV",
    color: "bg-green-600",
    quote: "Both my children study here and we are very happy. The school is very close to our home in BHEL Township and the transport service is reliable and safe.",
  },
];

const galleryPreviews = [
  { label: "Annual Day 2024", color: "from-purple-400 to-purple-600" },
  { label: "Sports Day 2024", color: "from-green-400 to-green-600" },
  { label: "Arts & Craft", color: "from-amber-400 to-amber-600" },
  { label: "Morning Assembly", color: "from-blue-400 to-blue-600" },
  { label: "Cultural Event", color: "from-pink-400 to-pink-600" },
  { label: "Classroom Fun", color: "from-indigo-400 to-indigo-600" },
];

const upcomingEvents = [
  { name: "Annual Sports Day", date: "18 January 2025", desc: "Students from all classes compete in exciting outdoor games. Parents welcome!", color: "bg-blue-500" },
  { name: "Annual Day 2025", date: "22 February 2025", desc: "A spectacular evening of dance, drama, music and prize distribution.", color: "bg-purple-500" },
  { name: "Parent-Teacher Meeting", date: "15 March 2025", desc: "Term 2 PTM — discuss your child's progress with class teachers.", color: "bg-amber-500" },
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
      <section
        className={`relative min-h-[85vh] flex items-center justify-center bg-gradient-to-br ${slide.bg} transition-all duration-1000`}
        data-testid="section-hero"
      >
        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-block bg-amber-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6 shadow-lg">
            {slide.label}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {slide.tagline}
          </h1>
          <p className="text-lg md:text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            Pre-Primary to Class 5 | Telangana State Board | Bhavanipuram, RC Puram, Hyderabad
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-xl hover:shadow-amber-500/40 hover:scale-105 text-base"
              data-testid="button-apply-hero"
            >
              Apply for Admission
            </Link>
            <Link
              href="/gallery"
              className="bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-all border border-white/40 text-base backdrop-blur-sm"
              data-testid="button-gallery-hero"
            >
              View Gallery
            </Link>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-amber-400 w-6" : "bg-white/40 w-2"}`}
              data-testid={`slide-dot-${i}`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
          data-testid="button-slide-prev"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentSlide((s) => (s + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
          data-testid="button-slide-next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </section>

      {/* STATS BAR */}
      <section className="bg-white border-b border-gray-100 shadow-sm" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="flex items-center gap-4 p-6 group" data-testid={`stat-${i}`}>
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors shrink-0">
                  <Icon className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900">{value}</div>
                  <div className="text-sm text-gray-500">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-16 bg-gray-50" data-testid="section-about-snippet">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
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
            </div>
            <div className="relative">
              <div
                className="w-full h-72 rounded-2xl shadow-xl flex items-center justify-center overflow-hidden"
                style={{ background: "linear-gradient(135deg, hsl(220,60%,20%) 0%, hsl(205,65%,40%) 100%)" }}
              >
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">🏫</div>
                  <div className="text-xl font-bold">ROBOMINDS SCHOOL</div>
                  <div className="text-blue-200 text-sm mt-1">Bhavanipuram, RC Puram</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-amber-500 text-white rounded-xl px-5 py-3 shadow-lg">
                <div className="text-2xl font-bold">4.7 ★</div>
                <div className="text-xs">Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS / OFFERINGS */}
      <section className="py-16 bg-white" data-testid="section-programs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What We Offer</div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
              Our Programmes
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map(({ icon: Icon, title, desc, color, iconBg }, i) => (
              <div key={i} className={`border rounded-xl p-6 ${color} hover:shadow-md transition-shadow`} data-testid={`program-card-${i}`}>
                <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm leading-relaxed opacity-80">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-gray-50" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Why Parents Choose Us</div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
              The ROBOMINDS Difference
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100" data-testid={`reason-card-${i}`}>
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-white" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Parent Reviews</div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
              What Our Parents Say
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
            <p className="text-gray-500 mt-3">4.7★ rated on Google Reviews</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, child, initials, color, quote }, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow" data-testid={`testimonial-${i}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {initials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{name}</div>
                    <div className="text-xs text-gray-500">{child}</div>
                  </div>
                </div>
                <div className="text-amber-400 text-sm mb-3">★★★★★</div>
                <p className="text-gray-600 text-sm leading-relaxed italic">&ldquo;{quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16 bg-gray-50" data-testid="section-gallery-preview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Gallery</div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>
              Life at ROBOMINDS
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {galleryPreviews.map(({ label, color }, i) => (
              <div
                key={i}
                className={`h-44 rounded-xl bg-gradient-to-br ${color} flex items-end p-3 cursor-pointer hover:scale-105 transition-transform shadow-md`}
                data-testid={`gallery-preview-${i}`}
              >
                <span className="text-white text-sm font-semibold bg-black/30 px-2 py-1 rounded backdrop-blur-sm">{label}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white font-semibold px-8 py-3 rounded-xl transition-all"
              data-testid="button-view-gallery"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ADMISSION CTA BANNER */}
      <section
        className="py-16 px-4"
        style={{ background: "linear-gradient(135deg, hsl(220,60%,20%) 0%, hsl(220,60%,30%) 100%)" }}
        data-testid="section-cta"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-green-500 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
            ADMISSIONS OPEN
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Admissions Open for 2025–26
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Accepting applications for Pre-Primary to Class 5 | Limited seats available
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setEnquiryOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-105 shadow-xl"
              data-testid="button-enquire-now-cta"
            >
              Enquire Now
            </button>
            <a
              href="tel:+919441868384"
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-all border border-white/40"
              data-testid="button-call-cta"
            >
              <Phone className="w-4 h-4" />
              Call Us: +91 94418 68384
            </a>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-16 bg-white" data-testid="section-events">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What's Coming</div>
              <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Upcoming Events</h2>
            </div>
            <Link href="/events" className="text-blue-700 hover:text-amber-500 font-semibold text-sm flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map(({ name, date, desc, color }, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow" data-testid={`event-card-${i}`}>
                <div className={`${color} p-4`}>
                  <div className="flex items-center gap-2 text-white">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold text-sm">{date}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2">{name}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT MAP SECTION */}
      <section className="py-16 bg-gray-50" data-testid="section-contact-map">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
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
                href="https://maps.google.com/?q=Bhavanipuram,RC+Puram,Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold text-sm"
                data-testid="button-get-directions"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl h-72 bg-gray-200">
              <iframe
                title="ROBOMINDS SCHOOL Location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.3!3d17.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zBhavanipuram%2C+RC+Puram!5e0!3m2!1sen!2sin!4v1"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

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
