import { Phone, Bus, FileText, Check, ChevronDown } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";
import EnquiryForm from "@/components/EnquiryForm";
import { useState } from "react";

const ageTable = [
  { class: "Pre-Nursery", age: "2.5 – 3 years" },
  { class: "Nursery / LKG", age: "3 – 4 years" },
  { class: "UKG", age: "4 – 5 years" },
  { class: "Class 1", age: "5 – 6 years" },
  { class: "Class 2", age: "6 – 7 years" },
  { class: "Class 3", age: "7 – 8 years" },
  { class: "Class 4", age: "8 – 9 years" },
  { class: "Class 5", age: "9 – 10 years" },
];

const admissionSteps = [
  { step: 1, title: "Fill the Enquiry Form", desc: "Complete the form below or call us at +91 94418 68384 — we'll guide you from there." },
  { step: 2, title: "Visit the School", desc: "We'll show you around our school and answer all your questions in person." },
  { step: 3, title: "Collect Admission Form", desc: "Pick up the official admission form from the school office." },
  { step: 4, title: "Submit Documents", desc: "Complete the form and submit it along with the required documents." },
  { step: 5, title: "Confirm Admission", desc: "Confirm your child's seat and pay the fees to complete enrolment." },
];

const documents = [
  "Child's Birth Certificate",
  "Aadhar Card of child and parent/guardian",
  "Passport-size photographs (2–4 of the child)",
  "Previous school Transfer Certificate (TC) — for Class 2 onwards",
  "Previous class Report Card / Progress Card — for Class 2 onwards",
  "Parent/Guardian ID proof",
  "Address proof (for transport registration if availing bus service)",
];

const faqs = [
  { q: "What board does ROBOMINDS SCHOOL follow?", a: "ROBOMINDS SCHOOL follows the Telangana State Board curriculum, taught in English medium from Pre-Primary through Class 5." },
  { q: "What classes are offered?", a: "We offer classes from Pre-Primary (Nursery, LKG, UKG) through to Class 5." },
  { q: "Is van / transport available?", a: "Yes, school van service is available covering BHEL Township, Bhavanipuram and surrounding areas. Contact us for route details and timings." },
  { q: "When does admission close?", a: "Admissions are open until all seats are filled. We strongly recommend applying early to secure your child's seat." },
  { q: "Can I visit the school before applying?", a: "Absolutely! School visits are always welcome. Please call +91 94418 68384 to schedule a convenient time." },
  { q: "What are the school timings?", a: "School runs Monday to Saturday, 8:30 AM to 3:30 PM. Office hours are 8:00 AM to 4:30 PM." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{a}</div>
      )}
    </div>
  );
}

export default function Admissions() {
  return (
    <div>
      <PageBanner
        title="Admissions"
        subtitle="Admissions Open — Academic Year 2025–26 | Pre-Primary to Class 5"
        breadcrumb="Admissions"
      />

      {/* ADMISSION STATUS HERO */}
      <SectionReveal className="py-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <div className="inline-block bg-green-500 text-white text-sm font-bold px-4 py-1 rounded-full mb-3">
                OPEN
              </div>
              <h2 className="text-2xl font-bold text-green-900 mb-1">Admissions Open — Academic Year 2025–26</h2>
              <p className="text-green-700">Enrolling students for Pre-Primary to Class 5 | Telangana State Board</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <a
                href="tel:+919441868384"
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call: +91 94418 68384
              </a>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* AGE ELIGIBILITY TABLE */}
      <SectionReveal className="py-12 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Age Eligibility</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Which Class for Your Child?</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="grid grid-cols-2 bg-blue-900 text-white">
              <div className="px-6 py-3 font-semibold text-sm">Class</div>
              <div className="px-6 py-3 font-semibold text-sm">Child's Age</div>
            </div>
            {ageTable.map(({ class: cls, age }, i) => (
              <div key={i} className={`grid grid-cols-2 border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <div className="px-6 py-3.5 font-medium text-gray-900 text-sm">{cls}</div>
                <div className="px-6 py-3.5 text-gray-600 text-sm">{age}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-3">* Age calculated as of June 1 of the admission year</p>
        </div>
      </SectionReveal>

      {/* ADMISSION PROCESS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">How to Apply</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Admission Process</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-6">
            {admissionSteps.map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md"
                  style={{ background: "hsl(24,90%,56%)" }}>
                  {step}
                </div>
                <div className="flex-1 pt-1">
                  <div className="font-bold text-gray-900 mb-1">{title}</div>
                  <div className="text-gray-600 text-sm leading-relaxed">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* DOCUMENTS REQUIRED */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Be Prepared</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Documents Required</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-5 h-5 text-blue-700" />
              <span className="font-semibold text-gray-900">Documents Checklist</span>
            </div>
            <ul className="space-y-3">
              {documents.map((doc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-gray-700 text-sm">{doc}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-400 mt-4 pt-4 border-t border-gray-100">
              Please bring originals along with photocopies. Additional documents may be requested at the time of admission.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* TRANSPORT */}
      <SectionReveal className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 flex items-start gap-5">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
              <Bus className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900 text-lg mb-2">School Transport Available</h3>
              <p className="text-blue-700 text-sm leading-relaxed mb-2">
                School van service is available covering BHEL Township, Bhavanipuram and surrounding areas. Transport fees are charged separately.
              </p>
              <p className="text-blue-600 text-sm">
                Contact the school office for route details and timings: <a href="tel:+919441868384" className="font-bold hover:underline">+91 94418 68384</a>
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* FEES */}
      <SectionReveal className="py-12 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h3 className="font-bold text-amber-900 text-lg mb-3">Fee Structure</h3>
            <p className="text-amber-800 text-sm leading-relaxed mb-2">
              Our fee structure is designed to offer quality education at affordable rates for BHEL Township families.
            </p>
            <p className="text-amber-700 text-sm mb-2">Detailed fee information is provided at the time of admission.</p>
            <p className="text-amber-700 text-sm font-semibold">
              Contact us for the current fee structure: <a href="tel:+919441868384" className="underline">+91 94418 68384</a>
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* ENQUIRY FORM */}
      <SectionReveal className="py-16 bg-white" id="enquiry">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Get in Touch</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Send an Enquiry</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
            <p className="text-gray-500 text-sm mt-3">We'll call you back within 24 hours.</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
            <EnquiryForm />
          </div>
        </div>
      </SectionReveal>

      {/* FAQ */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Common Questions</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Frequently Asked Questions</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* CONTACT REMINDER */}
      <SectionReveal className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <span><strong className="text-gray-900">Phone:</strong> <a href="tel:+919441868384" className="text-blue-700 hover:underline">+91 94418 68384</a></span>
            <span><strong className="text-gray-900">WhatsApp:</strong> <a href="https://wa.me/919441868384" className="text-green-600 hover:underline" target="_blank" rel="noopener noreferrer">Message Us</a></span>
            <span><strong className="text-gray-900">Address:</strong> 6-52, Rd No. 2, Phase 2, Bhavanipuram, RC Puram, Hyderabad — 502032</span>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
