import { Calendar, Clock, MapPin, Download, Bell } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";

const localImage = (fileName: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${encodeURIComponent(fileName)}`;

const upcomingEvents = [
  {
    name: "Annual Sports Day 2025",
    date: "18 January 2025",
    time: "9:00 AM onwards",
    location: "School Ground",
    desc: "Students from all classes compete in exciting outdoor games — running, relay, skipping and more. Parents are warmly welcome to attend and cheer!",
    badge: "Upcoming",
    color: "bg-green-500",
  },
  {
    name: "Annual Day 2025",
    date: "22 February 2025",
    time: "5:00 PM onwards",
    location: "School Auditorium",
    desc: "A spectacular evening of dance, drama, music and prize distribution. A celebration of our students' talents — don't miss it!",
    badge: "Upcoming",
    color: "bg-purple-500",
  },
  {
    name: "Parent-Teacher Meeting — Term 2",
    date: "15 March 2025",
    time: "10:00 AM – 12:30 PM",
    location: "Respective Classrooms",
    desc: "Discuss your child's Term 2 progress directly with their class teacher. All parents are requested to attend.",
    badge: "Upcoming",
    color: "bg-blue-500",
  },
];

const academicCalendar = [
  { month: "April", event: "New Academic Year Begins" },
  { month: "June", event: "Unit Test 1 | Pre-Primary Annual Day" },
  { month: "August", event: "Independence Day Celebrations | PTM" },
  { month: "October", event: "Half-Yearly Examinations | Dussehra Holidays" },
  { month: "November", event: "Diwali Celebrations | Children's Day" },
  { month: "December", event: "Annual Day" },
  { month: "January", event: "Annual Sports Day | Republic Day" },
  { month: "February", event: "Unit Test 2 | PTM" },
  { month: "March", event: "Annual Examinations | Results Day" },
];

const holidayList = [
  { date: "26 Jan 2025", day: "Sunday", name: "Republic Day" },
  { date: "14 Jan 2025", day: "Tuesday", name: "Makar Sankranti / Pongal" },
  { date: "26 Mar 2025", day: "Wednesday", name: "Ugadi" },
  { date: "14 Apr 2025", day: "Monday", name: "Dr. Ambedkar Jayanti" },
  { date: "15 Aug 2025", day: "Friday", name: "Independence Day" },
  { date: "2 Oct 2025", day: "Thursday", name: "Gandhi Jayanti" },
  { date: "2 Oct 2025", day: "Thursday", name: "Dussehra / Vijaya Dashami" },
  { date: "20 Oct 2025", day: "Monday", name: "Diwali" },
  { date: "25 Dec 2025", day: "Thursday", name: "Christmas" },
];

const pastEvents = [
  {
    name: "Annual Day 2024",
    date: "Dec 15, 2024",
    summary: "Our students put on a spectacular show of dance, drama and music. A wonderful evening!",
    color: "from-purple-400 to-purple-600",
    imageUrl: localImage("Annual day.png"),
  },
  {
    name: "Independence Day 2024",
    date: "Aug 15, 2024",
    summary: "Flag hoisting, patriotic songs and march past by all classes — a proud day for ROBOMINDS.",
    color: "from-blue-400 to-blue-600",
    imageUrl: localImage("Independance day.png"),
  },
  {
    name: "Sankranthi Celebration 2024",
    date: "Jan 14, 2024",
    summary: "Traditional Sankranthi activities and festive celebration with students and staff.",
    color: "from-green-400 to-green-600",
    imageUrl: localImage("sankranthi.jpg"),
  },
];

const notices = [
  { title: "Annual Examination Schedule — Term 2 2025", date: "10 Feb 2025", tag: "Exam" },
  { title: "PTM Notice — Term 2, 15 March 2025", date: "28 Jan 2025", tag: "PTM" },
  { title: "School Closed — Makar Sankranti, 14 Jan 2025", date: "10 Jan 2025", tag: "Holiday" },
  { title: "Annual Sports Day — Parent Attendance Notice", date: "5 Jan 2025", tag: "Event" },
  { title: "Winter Break Schedule 2024", date: "20 Dec 2024", tag: "Holiday" },
];

const tagColors: Record<string, string> = {
  Exam: "bg-red-100 text-red-700",
  PTM: "bg-blue-100 text-blue-700",
  Holiday: "bg-green-100 text-green-700",
  Event: "bg-purple-100 text-purple-700",
};

export default function Events() {
  return (
    <div>
      <PageBanner
        title="Events & News"
        subtitle="Stay up to date with everything happening at ROBOMINDS SCHOOL"
        breadcrumb="Events & News"
      />

      {/* UPCOMING EVENTS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What's Coming</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Upcoming Events</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-5">
            {upcomingEvents.map(({ name, date, time, location, desc, badge, color }, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className={`${color} px-5 py-3 flex items-center justify-between`}>
                  <div className="flex items-center gap-3 text-white">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">{date}</span>
                    <span className="text-white/70">•</span>
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{time}</span>
                  </div>
                  <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">{badge}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{name}</h3>
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
                    <MapPin className="w-3 h-3" />
                    <span>{location}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* ACADEMIC CALENDAR */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Plan Ahead</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Academic Calendar 2024–25</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="grid grid-cols-2 bg-blue-900 text-white">
              <div className="px-5 py-3 font-semibold text-sm">Month</div>
              <div className="px-5 py-3 font-semibold text-sm">Key Events</div>
            </div>
            {academicCalendar.map(({ month, event }, i) => (
              <div key={i} className={`grid grid-cols-2 border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <div className="px-5 py-3.5 font-semibold text-blue-900 text-sm">{month}</div>
                <div className="px-5 py-3.5 text-gray-600 text-sm">{event}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-900 text-sm font-semibold border border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
              <Download className="w-4 h-4" />
              Download Academic Calendar 2025–26 PDF
            </button>
          </div>
        </div>
      </SectionReveal>

      {/* HOLIDAY LIST */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Days Off</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Holiday List 2025</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="grid grid-cols-3 bg-amber-500 text-white">
              <div className="px-4 py-3 font-semibold text-sm">Date</div>
              <div className="px-4 py-3 font-semibold text-sm">Day</div>
              <div className="px-4 py-3 font-semibold text-sm">Holiday</div>
            </div>
            {holidayList.map(({ date, day, name }, i) => (
              <div key={i} className={`grid grid-cols-3 border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <div className="px-4 py-3 text-gray-700 text-sm">{date}</div>
                <div className="px-4 py-3 text-gray-500 text-sm">{day}</div>
                <div className="px-4 py-3 text-gray-900 text-sm font-medium">{name}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-800 text-sm font-semibold border border-amber-200 px-4 py-2 rounded-lg hover:bg-amber-50 transition-colors">
              <Download className="w-4 h-4" />
              Download Holiday List 2025 PDF
            </button>
          </div>
        </div>
      </SectionReveal>

      {/* PAST EVENTS */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Look Back</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Past Events</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pastEvents.map(({ name, date, summary, color, imageUrl }, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-2 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`relative flex h-32 items-end overflow-hidden rounded-xl bg-gradient-to-br ${color}`}
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1)), url("${imageUrl}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-95" />
                  <span className="relative z-10 m-3 rounded-md bg-black/35 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {name}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
                    <Calendar className="w-3 h-3" />
                    {date}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* NOTICES */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Stay Informed</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Recent Notices</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-3">
            {notices.map(({ title, date, tag }, i) => (
              <div key={i} className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 hover:shadow-sm transition-shadow">
                <Bell className="w-4 h-4 text-gray-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm truncate">{title}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{date}</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${tagColors[tag]}`}>{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
