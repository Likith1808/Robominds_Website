import { Link } from "wouter";
import { Dumbbell, Palette, Calendar, Users, ArrowRight, Trophy, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";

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
  { name: "Drawing Club", desc: "Weekly art sessions where students explore colours, shapes and creative techniques.", icon: "🎨" },
  { name: "Story Club", desc: "Children come together to read, share and create their own stories.", icon: "📖" },
  { name: "Quiz Group", desc: "Fun quiz sessions that build general knowledge and quick thinking skills.", icon: "🧠" },
  { name: "Singing & Music", desc: "Group singing sessions covering devotional songs, patriotic songs and more.", icon: "🎵" },
];

const achievements = [
  { name: "Arjun K.", class: "Class 5", achievement: "Class Topper — Term 2 2024", color: "bg-blue-600" },
  { name: "Priya S.", class: "Class 3", achievement: "Creative Excellence Award", color: "bg-purple-600" },
  { name: "Rahul M.", class: "Class 4", achievement: "Sports Achievement — Annual Sports Day", color: "bg-green-600" },
  { name: "Ananya R.", class: "Class 2", achievement: "Most Improved Student", color: "bg-amber-600" },
];

const galleryPreviews = [
  { label: "Sports Day 2024", color: "from-green-400 to-green-600" },
  { label: "Annual Day 2024", color: "from-purple-400 to-purple-600" },
  { label: "Arts & Craft", color: "from-amber-400 to-amber-600" },
  { label: "Cultural Event", color: "from-pink-400 to-pink-600" },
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
      <section className="py-16 bg-white">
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
      </section>

      {/* SPORTS */}
      <section className="py-16 bg-gray-50">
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
            <div className="grid grid-cols-2 gap-4">
              {["Sports Day 2024", "Relay Race", "Group Games", "Annual Sports"].map((label, i) => (
                <div key={i} className={`h-40 rounded-xl flex items-end p-3 bg-gradient-to-br ${i % 2 === 0 ? "from-green-400 to-green-600" : "from-teal-400 to-teal-600"}`}>
                  <span className="text-white text-xs font-semibold bg-black/30 px-2 py-1 rounded">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ARTS & CRAFT */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
              {["Drawing & Colouring", "Craft Projects", "Art Display", "Seasonal Art"].map((label, i) => (
                <div key={i} className={`h-40 rounded-xl flex items-end p-3 bg-gradient-to-br ${i % 2 === 0 ? "from-amber-400 to-amber-600" : "from-orange-400 to-orange-600"}`}>
                  <span className="text-white text-xs font-semibold bg-black/30 px-2 py-1 rounded">{label}</span>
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
      </section>

      {/* FESTIVALS & EVENTS */}
      <section className="py-16 bg-gray-50">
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
      </section>

      {/* CLUBS */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "hsl(220,60%,25%)" }}>Extracurricular Clubs</h2>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {clubs.map(({ name, desc, icon }, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS / HONOUR ROLL */}
      <section className="py-16 bg-gray-50">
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
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-600 text-lg mb-2">See more moments from life at ROBOMINDS</p>
            <div className="w-12 h-1 bg-amber-400 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {galleryPreviews.map(({ label, color }, i) => (
              <div key={i} className={`h-32 rounded-xl bg-gradient-to-br ${color} flex items-end p-2`}>
                <span className="text-white text-xs font-semibold bg-black/30 px-2 py-0.5 rounded">{label}</span>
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
      </section>
    </div>
  );
}
