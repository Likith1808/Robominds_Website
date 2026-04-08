import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Admissions", href: "/admissions" },
  { label: "Academics", href: "/academics" },
  { label: "Student Life", href: "/student-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Parents Corner", href: "/parents-corner" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-amber-500 text-white text-center text-sm py-2 px-4 font-medium">
        <span>Admissions Open for 2025–26 — Pre-Primary to Class 5 | Telangana State Board | </span>
        <a href="tel:+919441868384" className="underline font-bold hover:text-amber-100 transition-colors">
          Call: +91 94418 68384
        </a>
        <Link href="/admissions" className="ml-3 bg-white text-amber-600 text-xs font-bold px-3 py-0.5 rounded-full hover:bg-amber-100 transition-colors">
          Apply Now
        </Link>
      </div>

      {/* Main Navigation */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg border-b border-gray-100"
            : "bg-white shadow-md"
        }`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" data-testid="link-logo">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-lg"
                style={{ background: "linear-gradient(135deg, hsl(220,60%,25%), hsl(205,65%,45%))" }}>
                R
              </div>
              <div>
                <div className="font-bold text-lg leading-tight" style={{ color: "hsl(220,60%,25%)" }}>
                  ROBOMINDS
                </div>
                <div className="text-xs font-medium text-amber-500 leading-tight tracking-wide">
                  SCHOOL
                </div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden xl:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                    location === link.href
                      ? "text-amber-500 bg-amber-50"
                      : "text-gray-700 hover:text-amber-500 hover:bg-amber-50"
                  }`}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(" ", "-")}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919441868384"
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-amber-500 transition-colors"
                data-testid="link-phone"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">+91 94418 68384</span>
              </a>
              <a
                href="https://wa.me/919441868384"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-green-500 text-white text-sm font-medium px-3 py-1.5 rounded-full hover:bg-green-600 transition-colors"
                data-testid="link-whatsapp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/admissions"
                className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors shadow-sm"
                data-testid="button-enquire"
              >
                Enquire Now
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              data-testid="button-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="xl:hidden border-t border-gray-100 bg-white shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    location === link.href
                      ? "text-amber-500 bg-amber-50"
                      : "text-gray-700 hover:text-amber-500 hover:bg-amber-50"
                  }`}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(" ", "-")}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href="tel:+919441868384"
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Phone className="w-4 h-4" />
                  +91 94418 68384
                </a>
                <a
                  href="https://wa.me/919441868384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-500 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <Link
                  href="/admissions"
                  className="flex items-center justify-center bg-amber-500 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-amber-600 transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
