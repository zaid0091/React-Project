// Testimonials.jsx
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    verified: true,
    rating: 5,
    text: `“I'm blown away by the quality and style of the clothes I received. 
From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.”`,
  },
  {
    id: 1,
    name: "Sarah M.",
    verified: true,
    rating: 5,
    text: `“I'm blown away by the quality and style of the clothes I received. 
From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.”`,
  },
  {
    id: 2,
    name: "Alex K.",
    verified: true,
    rating: 5,
    text: `“Finding clothes that align with my personal style used to be a challenge until I discovered this store.
The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.”`,
  },
  {
    id: 3,
    name: "James L.",
    verified: true,
    rating: 5,
    text: `“As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon this shop.
The selection of clothes is not only diverse but also on-point with the latest trends.”`,
  },
  // add more if you want
];

function StarRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-1 text-yellow-400 text-sm">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstChild?.getBoundingClientRect().width || 320;
    const offset = direction === "left" ? -cardWidth : cardWidth;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            OUR HAPPY CUSTOMERS
          </h2>

          {/* Arrows */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="h-9 w-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-black hover:text-white transition"
              aria-label="Previous testimonials"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="h-9 w-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-black hover:text-white transition"
              aria-label="Next testimonials"
            >
              →
            </button>
          </div>
        </div>

        {/* Cards (horizontal on md+, scrollable on small) */}
        <div
          ref={scrollRef}
          className="
    flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory
    [&::-webkit-scrollbar]:hidden
    [-ms-overflow-style:'none']
    [scrollbar-width:'none']
  "
        >
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="min-w-65 max-w-xs sm:min-w-[320px] sm:max-w-sm shrink-0 snap-start rounded-3xl border border-gray-200 bg-white px-5 py-6 sm:px-6 sm:py-7 shadow-sm"
            >
              <StarRow count={t.rating} />

              <div className="mt-4 mb-3 flex items-center gap-2">
                <p className="font-semibold text-sm sm:text-base">{t.name}</p>
                {t.verified && (
                  <span className="inline-flex items-center justify-center rounded-full bg-green-500 text-white text-[10px] px-1.5 py-0.5">
                    ✓
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                {t.text}
              </p>
            </article>
          ))}
          {/* cards */}
        </div>


        {/* Mobile arrows (below slider) */}
        <div className="mt-4 flex sm:hidden items-center justify-end gap-3">
          <button
            onClick={() => scroll("left")}
            className="h-9 w-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-black hover:text-white transition"
            aria-label="Previous testimonials"
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            className="h-9 w-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-black hover:text-white transition"
            aria-label="Next testimonials"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}