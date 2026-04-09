"use client";

import { Link } from "wouter";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react";

import { viewportOnce } from "@/lib/animations";
import { AnimatedDock } from "@/components/ui/animated-dock";

function publicIcon(name: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "") || "";
  return `${base}/icons/${name}`;
}

const footerDockItems = [
  {
    link: "https://wa.me/919441868384",
    target: "_blank" as const,
    "aria-label": "WhatsApp",
    itemClassName: "bg-[#25D366] ring-2 ring-white/15",
    Icon: (
      <img
        src={publicIcon("whatsapp.png")}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
        loading="lazy"
        decoding="async"
      />
    ),
  },
  {
    link: "tel:+919441868384",
    "aria-label": "Call school",
    itemClassName: "bg-blue-600 ring-2 ring-white/15",
    Icon: (
      <img
        src={publicIcon("phone.png")}
        alt=""
        width={24}
        height={24}
        className="h-6 w-6 object-contain brightness-0 invert"
        loading="lazy"
        decoding="async"
      />
    ),
  },
  {
    link: "https://www.instagram.com/a_robominds?igsh=MTBtYm01eG1uNWdzNA==",
    target: "_blank" as const,
    "aria-label": "Instagram",
    itemClassName:
      "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] ring-2 ring-white/15",
    Icon: (
      <img
        src={publicIcon("instagram.png")}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
        loading="lazy"
        decoding="async"
      />
    ),
  },
];

export default function Footer() {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-300"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: School Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-lg"
                style={{ background: "linear-gradient(135deg, hsl(220,60%,35%), hsl(205,65%,55%))" }}
              >
                R
              </div>
              <div>
                <div className="font-heading font-bold text-white text-lg leading-tight">ROBOMINDS</div>
                <div className="text-xs text-amber-400 leading-tight tracking-wide">SCHOOL</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Where Every Child Grows, Learns &amp; Shines. A nurturing school in the heart of BHEL Township, RC Puram.
            </p>
            <AnimatedDock
              className="mx-0 w-fit justify-start"
              items={footerDockItems}
            />
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "Admissions", href: "/admissions" },
                { label: "Academics", href: "/academics" },
                { label: "Student Life", href: "/student-life" },
                { label: "Gallery", href: "/gallery" },
                { label: "Events & News", href: "/events" },
                { label: "Parents Corner", href: "/parents-corner" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">
                  6-52, Rd No. 2, Phase 2, Bhavanipuram, RC Puram, Hyderabad — 502032
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+919441868384" className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                  +91 94418 68384
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <a
                  href="https://wa.me/919441868384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-sm text-gray-400">info@robomindsschool.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: School Timings */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">School Timings</h3>
            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">School Hours</div>
                  <div className="text-xs text-gray-400">Mon–Sat: 8:30 AM – 3:30 PM</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">Office Hours</div>
                  <div className="text-xs text-gray-400">Mon–Sat: 8:00 AM – 4:30 PM</div>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-700">
                <div className="text-xs text-gray-500">Sunday: Closed</div>
              </div>
            </div>
            <div className="mt-4">
              <Link
                href="/admissions"
                className="block text-center bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold py-2.5 rounded-lg transition-colors"
              >
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <span>Copyright &copy; 2025 ROBOMINDS SCHOOL | Bhavanipuram, RC Puram, Hyderabad</span>
            <span>Telangana State Board | English Medium | Pre-Primary to Class 5</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
