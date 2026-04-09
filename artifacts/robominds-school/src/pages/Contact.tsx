import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";
import EnquiryForm from "@/components/EnquiryForm";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Address",
    detail: "6-52, Rd No. 2, Phase 2, Bhavanipuram, RC Puram, Hyderabad — 502032",
    action: { label: "Get Directions", href: "https://maps.app.goo.gl/pZvySFGzC9hHQFKu5" },
    color: "bg-amber-100 text-amber-600",
    gradient: "from-amber-500/10 to-orange-500/10",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 94418 68384",
    action: { label: "Call Now", href: "tel:+919441868384" },
    color: "bg-blue-100 text-blue-600",
    gradient: "from-blue-500/10 to-indigo-500/10",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "+91 94418 68384",
    action: { label: "WhatsApp Us", href: "https://wa.me/919441868384" },
    color: "bg-green-100 text-green-600",
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "info@robomindsschool.com",
    action: { label: "Send Email", href: "mailto:info@robomindsschool.com" },
    color: "bg-purple-100 text-purple-600",
    gradient: "from-violet-500/10 to-purple-500/10",
  },
  {
    icon: Clock,
    title: "School Timings",
    detail: "Mon–Sat: 8:30 AM – 3:30 PM",
    color: "bg-indigo-100 text-indigo-600",
    gradient: "from-sky-500/10 to-cyan-500/10",
  },
];

export default function Contact() {
  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="We'd love to hear from you — visit us, call us, or send a message"
        breadcrumb="Contact Us"
      />

      {/* CONTACT DETAILS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Get in Touch</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>How to Reach Us</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {contactDetails.map(({ icon: Icon, title, detail, action, color, gradient }, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative z-10">
                  <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-primary mb-1">{title}</h3>
                  <p className="text-sm mb-4 leading-relaxed text-muted-foreground">{detail}</p>
                {action && (
                  <a
                    href={action.href}
                    target={action.href.startsWith("http") ? "_blank" : undefined}
                    rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-blue-700 text-sm font-semibold hover:text-amber-500 transition-colors"
                    data-testid={`link-contact-${title.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {action.label} →
                  </a>
                )}
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* MAP + FORM */}
      <SectionReveal className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Google Map */}
            <div>
              <div className="text-center mb-6 lg:text-left">
                <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-1">Find Us</div>
                <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Our Location</h2>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl h-80 bg-gray-200">
                <iframe
                  title="ROBOMINDS SCHOOL Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0 }}
                  src="https://www.google.com/maps?q=ROBOMINDS%20SCHOOL%2C%20Ramachandrapuram%2C%20Hyderabad%2C%20Telangana&output=embed"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <a
                href="https://maps.app.goo.gl/pZvySFGzC9hHQFKu5"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-800 transition-colors"
                data-testid="button-get-directions-contact"
              >
                <MapPin className="w-4 h-4" />
                Get Directions on Google Maps
              </a>
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="font-semibold text-blue-900 mb-1 text-sm">Office Timings</div>
                <div className="text-blue-700 text-sm">Monday to Saturday: 8:00 AM – 4:30 PM</div>
                <div className="text-blue-500 text-xs mt-1">School visits are always welcome — please call ahead to schedule</div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div>
              <div className="text-center mb-6 lg:text-left">
                <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-1">Quick Enquiry</div>
                <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Send Us a Message</h2>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-5">Fill in the form and our team will call you back within 24 hours.</p>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* QUICK CONTACTS */}
      <SectionReveal className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">Prefer to get in touch directly?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919441868384"
              className="flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-blue-800 transition-colors"
              data-testid="button-call-direct"
            >
              <Phone className="w-4 h-4" />
              Call: +91 94418 68384
            </a>
            <a
              href="https://wa.me/919441868384"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-green-600 transition-colors"
              data-testid="button-whatsapp-direct"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
