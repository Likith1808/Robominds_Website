import { Link } from "wouter";
import { Dumbbell, Palette, Calendar, Users, ArrowRight, Trophy, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";

const localImage = (fileName: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${encodeURIComponent(fileName)}`;

const festivals = [
  "Annual Day — Performances, awards, cultural show",
  "Independence Day (Aug 15) — Flag hoisting, parade",
  "Republic Day (Jan 26) — Flag hoisting, patriotic songs",
  "Teachers Day — Special tributes and performances",
  "Children's Day — Fun activities and celebrations",
  "Diwali, Dussehra, Eid, Christmas, Ugadi — Inclusive celebrations",
  "Birthdays and special occasions",
];

const clubs = [
  { name: "Drawing Club", desc: "Weekly art sessions where students explore colours, shapes and creative techniques.", icon: "🎨", gradient: "from-amber-500/10 to-orange-500/10" },
  { name: "Story Club", desc: "Children come together to read, share and create their own stories.", icon: "📖", gradient: "from-blue-500/10 to-indigo-500/10" },
  { name: "Quiz Group", desc: "Fun quiz sessions that build general knowledge and quick thinking skills.", icon: "🧠", gradient: "from-violet-500/10 to-purple-500/10" },
  { name: "Singing & Music", desc: "Group singing sessions covering devotional songs, patriotic songs and more.", icon: "🎵", gradient: "from-emerald-500/10 to-teal-500/10" },
];

const achievements = [
  { name: "Arjun K.", class: "Class 5", achievement: "Class Topper — Term 2 2024", color: "bg-blue-600" },
  { name: "Priya S.", class: "Class 3", achievement: "Creative Excellence Award", color: "bg-purple-600" },
  { name: "Rahul M.", class: "Class 4", achievement: "Sports Achievement — Annual Sports Day", color: "bg-green-600" },
  { name: "Ananya R.", class: "Class 2", achievement: "Most Improved Student", color: "bg-amber-600" },
];

const galleryPreviews = [
  {
    label: "Fun Games",
    color: "from-green-400 to-green-600",
    imageUrl: localImage("Games.png"),
  },
  {
    label: "Annual Day",
    color: "from-purple-400 to-purple-600",
    imageUrl: localImage("Annual day.png"),
  },
  {
    label: "Yellow Day",
    color: "from-amber-400 to-amber-600",
    imageUrl: localImage("Yellow day.png"),
  },
  {
    label: "Rama Navami Celebrations",
    color: "from-pink-400 to-pink-600",
    imageUrl: localImage("Rama Navami.jpg"),
  },
];

export default function StudentLife() {
  return (
    <div>
      <PageBanner
        title="Life at ROBOMINDS"
        subtitle="Beyond the classroom — where learning meets joy"
        breadcrumb="Student Life"
      />

      {/* INTRO */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Holistic Development</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>
            A Happy Child Is a Learning Child
          </h2>
          <div className="w-12 h-1 bg-amber-400 rounded mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg">
            At ROBOMINDS SCHOOL, we believe a happy child is a learning child. Beyond the Telangana Board curriculum, we make sure every student has time to play, create, perform and grow as a whole person.
          </p>
        </div>
      </SectionReveal>

      {/* SPORTS */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Dumbbell className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>Sports & Outdoor Activities</h2>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Physical activity is a core part of our school day. Our students enjoy daily outdoor play, group games and structured Physical Education classes that build fitness, teamwork and healthy habits from a young age.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our Annual Sports Day is one of the most exciting events of the school year — with running races, relay races, skipping, group games and prizes for every participant. Parents are warmly invited to cheer for their champions!
              </p>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-2">What We Offer</div>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Daily outdoor play and physical activity</li>
                  <li>• Structured PE classes by trained staff</li>
                  <li>• Annual Sports Day with competitions for all classes</li>
                  <li>• Running, relay, skipping, group games</li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: "Fun Games", image: localImage("Games.png") },
              ].map(({ label, image }, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-2 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`relative flex h-40 items-end overflow-hidden rounded-xl bg-gradient-to-br ${i % 2 === 0 ? "from-green-400 to-green-600" : "from-teal-400 to-teal-600"}`}
                    style={{
                      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1)), url("${image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-95" />
                    <span className="relative z-10 m-3 rounded-md bg-black/35 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {label}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ARTS & CRAFT */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-1 gap-4 order-2 lg:order-1">
              {[
                { label: "Yellow Day", image: localImage("Yellow day.png") },
              ].map(({ label, image }, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-2 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`relative flex h-40 items-end overflow-hidden rounded-xl bg-gradient-to-br ${i % 2 === 0 ? "from-amber-400 to-amber-600" : "from-orange-400 to-orange-600"}`}
                    style={{
                      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1)), url("${image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-95" />
                    <span className="relative z-10 m-3 rounded-md bg-black/35 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {label}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: "hsl(220,60%,25%)" }}>Arts, Craft & Creative Expression</h2>
              <div className="w-12 h-1 bg-amber-400 rounded mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Every child is an artist. At ROBOMINDS SCHOOL, we nurture creative expression through regular drawing, colouring, and hands-on craft projects that are integrated into our weekly schedule.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                From seasonal decorations to cultural art projects, our students' work is proudly displayed in school. And the best part — children bring their creations home, filling your walls with their imagination!
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="font-semibold text-amber-800 mb-2">Creative Activities</div>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Weekly drawing and colouring sessions</li>
                  <li>• Seasonal craft projects and decorations</li>
                  <li>• Art exhibitions and student work displays</li>
                  <li>• Children bring their artwork home</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* FESTIVALS & EVENTS */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "hsl(220,60%,25%)" }}>Celebrations & Cultural Events</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto mb-4" />
            <p className="text-gray-500 text-sm">We celebrate every festival, every milestone and every achievement — together.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {festivals.map((event, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                <div className="w-2 h-2 bg-amber-400 rounded-full shrink-0" />
                <span className="text-gray-700 text-sm">{event}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* CLUBS */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "hsl(220,60%,25%)" }}>Extracurricular Clubs</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {clubs.map(({ name, desc, icon, gradient }, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative z-10">
                  <div className="mb-3 text-3xl">{icon}</div>
                  <h3 className="mb-2 font-bold text-primary">{name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* ACHIEVEMENTS / HONOUR ROLL */}
      <SectionReveal className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "hsl(220,60%,25%)" }}>Student Achievements</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map(({ name, class: cls, achievement, color }, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{name}</div>
                  <div className="text-gray-500 text-xs mb-1">{cls}</div>
                  <div className="text-amber-600 text-xs font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3" /> {achievement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* GALLERY PREVIEW */}
      <SectionReveal className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-600 text-lg mb-2">See more moments from life at ROBOMINDS</p>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {galleryPreviews.map(({ label, color, imageUrl }, i) => (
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
                  <span className="relative z-10 m-2 rounded-md bg-black/35 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                    {label}
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white font-semibold px-8 py-3 rounded-xl transition-all"
            >
              View All Photos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
