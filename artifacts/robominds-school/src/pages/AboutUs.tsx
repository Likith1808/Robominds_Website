import { Link } from "wouter";
import { ArrowRight, Target, Eye, Heart, BookOpen, Users2, MessageSquare, MapPin } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";

const values = [
  { icon: Heart, name: "Care", desc: "Every child is seen, heard and supported every single day.", color: "bg-red-50 text-red-600 border-red-200" },
  { icon: BookOpen, name: "Discipline", desc: "Structured learning within a positive, encouraging environment.", color: "bg-blue-50 text-blue-600 border-blue-200" },
  { icon: Target, name: "Creativity", desc: "Arts, craft and activities are given equal importance alongside academics.", color: "bg-purple-50 text-purple-600 border-purple-200" },
  { icon: MessageSquare, name: "Honesty", desc: "Transparent, open communication with parents at all times.", color: "bg-amber-50 text-amber-600 border-amber-200" },
  { icon: Users2, name: "Community", desc: "Proud part of the BHEL Township neighbourhood and its families.", color: "bg-green-50 text-green-600 border-green-200" },
];

const schoolFacts = [
  { label: "Board", value: "Telangana State Board" },
  { label: "Medium", value: "English Medium" },
  { label: "Classes", value: "Pre-Primary to Class 5" },
  { label: "Rating", value: "4.7 / 5 on Google" },
  { label: "Location", value: "Bhavanipuram, RC Puram" },
  { label: "Transport", value: "School Van Available" },
];

const staff = [
  { name: "Ms. Anusha Reddy", role: "Principal & Class Teacher, Grade 5", initials: "AR", color: "bg-blue-600" },
  { name: "Ms. Priya Sharma", role: "Class Teacher, Grade 4", initials: "PS", color: "bg-purple-600" },
  { name: "Mr. Suresh Kumar", role: "Class Teacher, Grade 3", initials: "SK", color: "bg-green-600" },
  { name: "Ms. Lakshmi Devi", role: "Class Teacher, Grade 2", initials: "LD", color: "bg-amber-600" },
  { name: "Ms. Kavitha Rao", role: "Class Teacher, Grade 1", initials: "KR", color: "bg-red-600" },
  { name: "Ms. Meena Patel", role: "Pre-Primary Teacher", initials: "MP", color: "bg-indigo-600" },
];

const whyReasons = [
  { title: "Located within BHEL Township", desc: "A safe, familiar neighbourhood — convenient for BHEL colony families." },
  { title: "Small, Caring Class Sizes", desc: "Every child gets individual attention — teachers know every student personally." },
  { title: "Balanced Approach", desc: "Academics, sports, arts and culture — all given equal importance." },
  { title: "Regular Parent Involvement", desc: "Open notices, PTM and direct communication with teachers." },
];

export default function AboutUs() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  return (
    <div>
      <PageBanner
        title="About Us"
        subtitle="A school built on care, learning & growth — in the heart of BHEL Township"
        breadcrumb="About Us"
      />

      {/* OUR STORY */}
      <section className="py-16 bg-white">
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
            <div
              className="h-80 rounded-2xl shadow-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(220,60%,20%), hsl(205,65%,40%))" }}
            >
              <div className="text-center text-white px-8">
                <div className="text-5xl mb-4">🏫</div>
                <div className="text-2xl font-bold mb-2">ROBOMINDS SCHOOL</div>
                <div className="text-blue-200">Est. in Bhavanipuram, RC Puram</div>
                <div className="text-blue-200 text-sm mt-1">Serving BHEL Township Families</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-16 bg-gray-50">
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
      </section>

      {/* PRINCIPAL'S MESSAGE */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">From the Principal's Desk</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Principal's Message</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xl shadow">
                AR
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
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What We Stand For</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Our Core Values</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map(({ icon: Icon, name, desc, color }, i) => (
              <div key={i} className={`border rounded-xl p-5 text-center ${color} hover:shadow-md transition-shadow`}>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{name}</h3>
                <p className="text-sm leading-relaxed opacity-80">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOOL FACTS */}
      <section className="py-16 bg-white">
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
      </section>

      {/* MEET THE STAFF */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Team</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Meet Our Staff</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {staff.map(({ name, role, initials, color }, i) => (
              <div key={i} className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow`}>
                  {initials}
                </div>
                <div className="font-semibold text-gray-900 text-sm mb-1">{name}</div>
                <div className="text-gray-500 text-xs leading-tight">{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Why ROBOMINDS</div>
            <h2 className="text-3xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>What Makes Us Different</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {whyReasons.map(({ title, desc }, i) => (
              <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-amber-600 font-bold text-sm">{i + 1}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{title}</div>
                  <div className="text-gray-500 text-sm">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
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
      </section>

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
