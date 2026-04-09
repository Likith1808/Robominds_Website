import { useState } from "react";
import { MessageCircle, Share2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SectionReveal } from "@/components/motion/SectionReveal";

const categories = ["All Photos", "Annual Day", "Sports Day", "Arts & Craft", "Cultural Events", "Campus & Classrooms"];

const localImage = (fileName: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${encodeURIComponent(fileName)}`;

const galleryItems = [
  { label: "Annual Day", category: "Annual Day", color: "from-purple-400 to-purple-700", imageUrl: localImage("Annual day.png") },
  { label: "Fun Games", category: "Sports Day", color: "from-green-400 to-green-700", imageUrl: localImage("Games.png") },
  { label: "Yellow Day", category: "Arts & Craft", color: "from-amber-400 to-amber-700", imageUrl: localImage("Yellow day.png") },
  { label: "Independence Day", category: "Cultural Events", color: "from-blue-400 to-blue-700", imageUrl: localImage("Independance day.png") },
  { label: "Gandhi Jayanti", category: "Campus & Classrooms", color: "from-indigo-400 to-indigo-700", imageUrl: localImage("Screenshot 2026-04-09 at 1.14.51 PM.png") },
  { label: "Women’s Day", category: "Cultural Events", color: "from-pink-400 to-pink-700", imageUrl: localImage("womens day.jpg") },
  { label: "Diwali Celebrations", category: "Cultural Events", color: "from-orange-400 to-orange-700", imageUrl: localImage("Diwali.png") },
  { label: "Rama Navami Celebrations", category: "Cultural Events", color: "from-red-400 to-red-700", imageUrl: localImage("Rama Navami.jpg") },
  { label: "Shiva Rathri Celebrations", category: "Cultural Events", color: "from-violet-400 to-violet-700", imageUrl: localImage("Shiva rathri.jpg") },
  { label: "Sankranthi Celebration", category: "Cultural Events", color: "from-lime-400 to-lime-700", imageUrl: localImage("sankranthi.jpg") },
  { label: "Christmas Celebration", category: "Cultural Events", color: "from-yellow-400 to-yellow-700", imageUrl: localImage("chrismas.png") },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [selectedPhoto, setSelectedPhoto] = useState<null | { label: string; color: string; imageUrl: string }>(null);

  const filtered = activeCategory === "All Photos"
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory);

  return (
    <div>
      <PageBanner
        title="Gallery"
        subtitle="Moments from ROBOMINDS SCHOOL — a glimpse into school life"
        breadcrumb="Gallery"
      />

      {/* CATEGORY FILTER */}
      <SectionReveal className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-blue-900 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                data-testid={`filter-${cat.toLowerCase().replace(/ /g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* PHOTO GRID */}
      <SectionReveal className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/60 bg-white/90 p-2 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                onClick={() => setSelectedPhoto(item)}
                data-testid={`gallery-item-${i}`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br ${item.color} p-0`}
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1)), url("${item.imageUrl}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 text-gray-900 text-xs font-semibold px-3 py-1.5 rounded-full">
                        Click to view
                      </div>
                    </div>
                  </div>
                  <div className="w-full p-3 bg-gradient-to-t from-black/60 to-transparent">
                    <span className="text-white text-sm font-semibold">{item.label}</span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300 group-hover:border-accent/25" />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-5xl mb-4">📸</div>
              <div className="text-lg font-medium">No photos in this category yet</div>
              <div className="text-sm mt-1">Check back soon!</div>
            </div>
          )}
        </div>
      </SectionReveal>

      {/* SHARE PHOTOS CTA */}
      <SectionReveal className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Have Photos from School Events?</h3>
          <p className="text-gray-500 text-sm mb-5">Share them with us! We'd love to add your memories to our gallery.</p>
          <a
            href="https://wa.me/919441868384?text=Hello%2C+I+have+some+school+event+photos+to+share!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            data-testid="button-share-photos"
          >
            <MessageCircle className="w-4 h-4" />
            Share via WhatsApp: +91 94418 68384
          </a>
        </div>
      </SectionReveal>

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-10 right-0 text-white text-sm font-semibold hover:text-gray-300"
              data-testid="button-close-lightbox"
            >
              Close ✕
            </button>
            <div
              className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${selectedPhoto.color} flex items-end p-4`}
              style={{
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.12)), url("${selectedPhoto.imageUrl}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="rounded-md bg-black/35 px-3 py-1.5 text-white text-lg font-bold backdrop-blur-sm">
                {selectedPhoto.label}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
