import { useState } from "react";
import { MessageCircle, Share2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const categories = ["All Photos", "Annual Day", "Sports Day", "Arts & Craft", "Cultural Events", "Campus & Classrooms"];

const galleryItems = [
  { label: "Annual Day 2024", category: "Annual Day", color: "from-purple-400 to-purple-700" },
  { label: "Sports Day — Running Race", category: "Sports Day", color: "from-green-400 to-green-700" },
  { label: "Arts & Craft Session", category: "Arts & Craft", color: "from-amber-400 to-amber-700" },
  { label: "Independence Day 2024", category: "Cultural Events", color: "from-blue-400 to-blue-700" },
  { label: "Classroom Learning", category: "Campus & Classrooms", color: "from-indigo-400 to-indigo-700" },
  { label: "Annual Day — Dance", category: "Annual Day", color: "from-pink-400 to-pink-700" },
  { label: "Sports Day — Relay Race", category: "Sports Day", color: "from-teal-400 to-teal-700" },
  { label: "Drawing & Colouring", category: "Arts & Craft", color: "from-orange-400 to-orange-700" },
  { label: "Republic Day 2024", category: "Cultural Events", color: "from-red-400 to-red-700" },
  { label: "School Building", category: "Campus & Classrooms", color: "from-slate-400 to-slate-700" },
  { label: "Annual Day — Drama", category: "Annual Day", color: "from-violet-400 to-violet-700" },
  { label: "Sports Day — Group Games", category: "Sports Day", color: "from-lime-400 to-lime-700" },
  { label: "Craft Project — Diwali", category: "Arts & Craft", color: "from-yellow-400 to-yellow-700" },
  { label: "Dussehra Celebrations", category: "Cultural Events", color: "from-rose-400 to-rose-700" },
  { label: "Morning Assembly", category: "Campus & Classrooms", color: "from-cyan-400 to-cyan-700" },
  { label: "Annual Day — Music", category: "Annual Day", color: "from-fuchsia-400 to-fuchsia-700" },
  { label: "Sports Day — Skipping", category: "Sports Day", color: "from-emerald-400 to-emerald-700" },
  { label: "Art Exhibition", category: "Arts & Craft", color: "from-amber-500 to-amber-800" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [selectedPhoto, setSelectedPhoto] = useState<null | { label: string; color: string }>(null);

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
      <section className="py-8 bg-white border-b border-gray-100 sticky top-16 z-30">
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
      </section>

      {/* PHOTO GRID */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                onClick={() => setSelectedPhoto(item)}
                data-testid={`gallery-item-${i}`}
              >
                <div className={`aspect-[4/3] bg-gradient-to-br ${item.color} flex items-end p-0`}>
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
      </section>

      {/* SHARE PHOTOS CTA */}
      <section className="py-12 bg-white border-t border-gray-100">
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
      </section>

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
            <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${selectedPhoto.color} flex items-end p-4`}>
              <div className="text-white text-lg font-bold">{selectedPhoto.label}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
