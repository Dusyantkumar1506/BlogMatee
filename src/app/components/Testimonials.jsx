"use client";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Meez",
    handle: "@meez_io",
    date: "Aug 19, 2025",
    text: "We boosted our Domain Rating 30 points in 40 days with BlogMatee. All backlinks were relevant and high quality.",
    highlights: ["DR +30", "Quality Backlinks"],
    color: "from-green-200 via-yellow-50 to-white",
  },
  {
    name: "Gary Meehan",
    handle: "@garmeeh",
    date: "Aug 18, 2025",
    text: "BlogMatee made SEO easy. New signups joined via my link, which motivates me to keep maintaining the package.",
    highlights: ["Easy SEO", "New Signups"],
    color: "from-yellow-100 via-green-50 to-white",
  },
  {
    name: "Dan",
    handle: "@brandbydan",
    date: "Jul 2, 2025",
    text: "BlogMatee is simple to set up and saved me time. I stopped paying for other tools! My stats are improving every week.",
    highlights: ["Time Saver", "Improved Stats"],
    color: "from-green-100 via-yellow-100 to-white",
  },
  {
    name: "OKZest",
    rating: 5,
    date: "Mar 3, 2025",
    text: "We've seen a big spike in Google impressions since starting with BlogMatee. Super easy and results visible quickly!",
    highlights: ["Impressions Up", "Fast Results"],
    color: "from-yellow-200 via-green-100 to-white",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-4xl font-extrabold text-green-900 mb-2 tracking-tight">
            <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
              Loved by
            </span>{" "}
            <span className="inline-block text-green-900">
              Real Content Creators!
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-xl mx-auto font-medium">
            Trusted by entrepreneurs, marketers, and bloggers to grow faster
            with less effort.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`relative rounded-xl bg-white border-2 
                border-transparent shadow-lg hover:shadow-2xl transition-shadow
                bg-gradient-to-br ${t.color} p-6 flex flex-col`}
            >
              <Quote className="absolute top-3 right-3 h-7 w-7 text-yellow-400 opacity-30" />
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-green-100 text-green-800 rounded-full px-4 py-2 font-semibold">
                  {t.name}
                </span>
                {t.rating && (
                  <span className="flex items-center ml-2 gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400"
                        fill="currentColor"
                      />
                    ))}
                  </span>
                )}
              </div>
              <div className="mb-3 text-sm text-slate-500">
                {t.handle} &bull; {t.date}
              </div>
              <p className="text-lg text-green-900 font-medium mb-4">
                {t.text}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {t.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-bold border border-yellow-200"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
