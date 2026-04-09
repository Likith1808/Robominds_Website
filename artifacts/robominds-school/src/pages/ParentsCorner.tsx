import { Bell, Download, Bus, Calendar, MessageSquare, Clock, AlertCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";

const latestNotice = {
  type: "PTM",
  message: "PTM scheduled on 15 March 2025 — 10:00 AM to 12:30 PM. Please confirm attendance with your child's class teacher.",
  date: "28 Jan 2025",
};

const circulars = [
  { title: "Annual Examination Schedule — Term 2 2025", date: "10 Feb 2025" },
  { title: "PTM Notice — Term 2, 15 March 2025", date: "28 Jan 2025" },
  { title: "Annual Sports Day — Parent Attendance Notice", date: "5 Jan 2025" },
  { title: "School Closed — Makar Sankranti, 14 Jan 2025", date: "10 Jan 2025" },
  { title: "Winter Break Schedule 2024–25", date: "20 Dec 2024" },
  { title: "Annual Day Programme & Ticket Information", date: "1 Dec 2024" },
  { title: "Term 1 Report Card Distribution Notice", date: "15 Nov 2024" },
  { title: "Diwali Holiday Notice 2024", date: "28 Oct 2024" },
  { title: "Half-Yearly Exam Schedule — October 2024", date: "1 Oct 2024" },
  { title: "PTM Notice — Term 1, August 2024", date: "5 Aug 2024" },
];

const academicDates = [
  { event: "Term 2 Begins", date: "6 Jan 2025" },
  { event: "Unit Test 2", date: "10–14 Feb 2025" },
  { event: "Parent-Teacher Meeting", date: "15 Mar 2025" },
  { event: "Annual Examination", date: "17–28 Mar 2025" },
  { event: "Results & Report Cards", date: "5 Apr 2025" },
  { event: "Summer Holidays", date: "7 Apr – 31 May 2025" },
  { event: "New Academic Year 2025–26", date: "2 Jun 2025" },
];

const teachers = [
  { class: "Class 5", teacher: "Ms. Anusha Reddy (Principal)", available: "After 3:45 PM on school days" },
  { class: "Class 4", teacher: "Ms. Priya Sharma", available: "After 3:45 PM on school days" },
  { class: "Class 3", teacher: "Mr. Suresh Kumar", available: "After 3:45 PM on school days" },
  { class: "Class 2", teacher: "Ms. Lakshmi Devi", available: "After 3:45 PM on school days" },
  { class: "Class 1", teacher: "Ms. Kavitha Rao", available: "After 3:45 PM on school days" },
  { class: "Pre-Primary (UKG)", teacher: "Ms. Meena Patel", available: "After 3:45 PM on school days" },
  { class: "Pre-Primary (Nursery/LKG)", teacher: "Ms. Deepa Sharma", available: "After 3:45 PM on school days" },
];

const helpTopics = [
  { q: "How do I get a TC (Transfer Certificate)?", a: "Submit a written request at the school office. TC will be issued within 5 working days after clearance of dues." },
  { q: "What if my child is absent?", a: "Please inform the school office or class teacher by calling +91 94418 68384 on the day of absence. A leave application must be submitted on return." },
  { q: "How do I get copies of circulars?", a: "All circulars are sent home with students. You can also collect copies from the school office or contact us on WhatsApp." },
  { q: "How do I pay school fees?", a: "Fees can be paid at the school office. Please collect a receipt for every payment made." },
];

export default function ParentsCorner() {
  return (
    <div>
      <PageBanner
        title="Parents Corner"
        subtitle="Everything you need as a ROBOMINDS parent — notices, calendar, transport and more"
        breadcrumb="Parents Corner"
      />

      {/* LATEST NOTICE */}
      <SectionReveal className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="font-bold text-amber-800 text-sm uppercase tracking-wider mb-1">Latest Notice — {latestNotice.date}</div>
              <p className="text-amber-900 font-medium">{latestNotice.message}</p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* CIRCULARS */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">School Circulars</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Download Circulars</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-3">
            {circulars.map(({ title, date }, i) => (
              <div key={i} className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-5 py-3.5 hover:shadow-sm transition-shadow group">
                <Bell className="w-4 h-4 text-blue-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm truncate">{title}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{date}</div>
                </div>
                <button className="flex items-center gap-1 text-blue-700 text-xs font-semibold hover:text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <Download className="w-3 h-3" />
                  PDF
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="text-sm text-gray-500 hover:text-gray-700 underline">View older circulars</button>
          </div>
        </div>
      </SectionReveal>

      {/* ACADEMIC CALENDAR */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Important Dates</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Academic Calendar</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="grid grid-cols-2 bg-blue-900 text-white">
              <div className="px-5 py-3 font-semibold text-sm">Event</div>
              <div className="px-5 py-3 font-semibold text-sm">Date</div>
            </div>
            {academicDates.map(({ event, date }, i) => (
              <div key={i} className={`grid grid-cols-2 border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <div className="px-5 py-3.5 font-medium text-gray-900 text-sm">{event}</div>
                <div className="px-5 py-3.5 text-gray-600 text-sm">{date}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-900 text-sm font-semibold border border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
              <Download className="w-4 h-4" />
              Download Academic Calendar PDF
            </button>
          </div>
        </div>
      </SectionReveal>

      {/* TRANSPORT */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">School Transport</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Van Service Details</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bus className="w-5 h-5 text-blue-700" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">School Van Service</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Areas Covered</div>
                <div className="text-gray-800 text-sm">BHEL Township, Bhavanipuram, and surrounding areas in RC Puram</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Pickup Timing</div>
                <div className="text-gray-800 text-sm">Morning pickup as per route schedule</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Drop Timing</div>
                <div className="text-gray-800 text-sm">Afternoon drop post 3:30 PM</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Transport Fees</div>
                <div className="text-gray-800 text-sm">Contact office for current rates</div>
              </div>
            </div>
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <strong>Safety Note:</strong> Children must be at the pickup point 5 minutes before the scheduled time.
            </div>
            <div className="mt-4">
              <a
                href="tel:+919441868384"
                className="inline-flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-800 transition-colors"
              >
                Contact Office for Route Details
              </a>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* TEACHER CONTACT */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Reach Out</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Class Teacher Contact</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-3">
            {teachers.map(({ class: cls, teacher, available }, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-blue-700 font-bold text-xs">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold text-blue-900 text-sm">{cls}</span>
                    <span className="text-gray-700 text-sm">— {teacher}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                    <Clock className="w-3 h-3" />
                    {available}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            For urgent queries, contact the school office directly: <a href="tel:+919441868384" className="font-bold hover:underline">+91 94418 68384</a> or <a href="https://wa.me/919441868384" className="font-bold hover:underline" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </SectionReveal>

      {/* HELP SECTION */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Parent Help</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Common Parent Queries</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-4">
            {helpTopics.map(({ q, a }, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <div className="font-semibold text-gray-900 mb-2 flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  {q}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed pl-6">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* HOLIDAY DOWNLOAD */}
      <SectionReveal className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-amber-100 transition-colors">
              <Download className="w-4 h-4" />
              Download Holiday List 2025 PDF
            </button>
            <button className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors">
              <Calendar className="w-4 h-4" />
              Download Academic Calendar 2025–26 PDF
            </button>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
