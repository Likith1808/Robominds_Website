import { BookOpen, Clock, Award, Monitor, Beaker } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";

const classStages = [
  { stage: "Pre-Nursery / Nursery", subjects: "Play-based learning, colours, shapes, numbers, rhymes, social skills", bg: "bg-pink-50 border-pink-200" },
  { stage: "LKG (Lower Kindergarten)", subjects: "Language basics, phonics, counting, art & craft, stories", bg: "bg-purple-50 border-purple-200" },
  { stage: "UKG (Upper Kindergarten)", subjects: "Reading readiness, number sense, drawing, group activities", bg: "bg-blue-50 border-blue-200" },
  { stage: "Class 1 – 2", subjects: "Telugu, English, Maths, EVS — building reading, writing and number skills", bg: "bg-green-50 border-green-200" },
  { stage: "Class 3 – 4", subjects: "All core subjects + introduction to formal writing and project work", bg: "bg-amber-50 border-amber-200" },
  { stage: "Class 5", subjects: "Full Telangana Board syllabus — preparing for middle school transition", bg: "bg-red-50 border-red-200" },
];

const subjects = [
  { name: "English", desc: "Language & Literature" },
  { name: "Telugu", desc: "Mother Tongue" },
  { name: "Mathematics", desc: "Numbers & Problem Solving" },
  { name: "EVS", desc: "Environmental Science (Cl. 1–5)" },
  { name: "General Knowledge", desc: "World Awareness" },
  { name: "Drawing & Art", desc: "Creative Expression" },
  { name: "Physical Education", desc: "Sports & Fitness" },
  { name: "Computer Basics", desc: "Introductory Level" },
];

const teachingApproach = [
  "Activity-based learning in pre-primary classes",
  "Storytelling, rhymes and visual aids for young learners",
  "Regular class tests, unit tests and term exams from Class 1",
  "Home assignments to reinforce classroom learning",
  "Special attention given to students who need extra support",
  "Regular parent-teacher communication about each child's progress",
];

const assessmentPoints = [
  "Periodic tests and unit tests throughout the term",
  "Half-yearly and Annual examinations as per Telangana Board",
  "Report cards issued each term",
  "Parent-Teacher Meetings (PTM) held regularly",
  "Individual feedback provided to parents when needed",
];

export default function Academics() {
  return (
    <div>
      <PageBanner
        title="Academics"
        subtitle="Quality Telangana State Board education for Pre-Primary to Class 5"
        breadcrumb="Academics"
      />

      {/* BOARD OVERVIEW */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-900 rounded-2xl p-8 text-white text-center mb-10">
            <div className="inline-block bg-amber-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
              Affiliated to Telangana State Government Board of Education
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Telangana State Board — English Medium</h2>
            <p className="text-blue-200 leading-relaxed max-w-2xl mx-auto">
              ROBOMINDS SCHOOL follows the Telangana State Board curriculum, taught in English medium, from Pre-Primary through Class 5. Our curriculum is designed to build strong foundational skills in language, mathematics, environmental science, and general knowledge.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* CLASS STRUCTURE */}
      <SectionReveal className="py-10 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Class Structure</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>What Is Taught at Each Stage</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="space-y-4">
            {classStages.map(({ stage, subjects, bg }, i) => (
              <div key={i} className={`border rounded-xl p-5 ${bg}`}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0 font-bold text-sm text-gray-700">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">{stage}</div>
                    <div className="text-gray-600 text-sm">{subjects}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* SUBJECTS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">All Subjects</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Subjects We Teach</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {subjects.map(({ name, desc }, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center hover:shadow-sm transition-shadow">
                <div className="font-bold text-blue-900 mb-1">{name}</div>
                <div className="text-gray-500 text-xs">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* TEACHING APPROACH */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Approach</div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>How We Teach</h2>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <ul className="space-y-3">
                {teachingApproach.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 shrink-0" />
                    <span className="text-gray-600 text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              {/* Reading Corner */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-amber-600" />
                  </div>
                  <h3 className="font-bold text-gray-900">Our Reading Corner</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We maintain a dedicated reading corner with age-appropriate books, picture books and story collections. Children are encouraged to spend quiet reading time every week, building vocabulary and a love for books from an early age.
                </p>
              </div>
              {/* Computer Basics */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900">Computer Basics</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Students are introduced to basic computer skills — keyboard, mouse, simple applications — to prepare them for the digital world. Introductory level, age-appropriate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ASSESSMENT */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Progress Tracking</div>
            <h2 className="text-2xl font-bold" style={{ color: "hsl(220,60%,25%)" }}>Assessment & Reporting</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mt-3" />
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <ul className="space-y-3">
              {assessmentPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-gray-700 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionReveal>

      {/* SCHOOL TIMINGS */}
      <SectionReveal className="py-12 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-900 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-amber-400" />
              <h3 className="font-bold text-xl">School Timings</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">School Days</div>
                <div className="font-bold text-white">Monday to Saturday</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">School Hours</div>
                <div className="font-bold text-white">8:30 AM – 3:30 PM</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">Office Hours</div>
                <div className="font-bold text-white">8:00 AM – 4:30 PM</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">Closed</div>
                <div className="font-bold text-white">Sundays & Public Holidays</div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
