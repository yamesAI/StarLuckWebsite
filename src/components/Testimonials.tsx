"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    name: "Marcus T.",
    sign: "Scorpio ♏",
    avatar: "🦂",
    rating: 5,
    text: "I was skeptical at first — but I hit a $2,400 jackpot during an exact Jupiter-Sun sextile window. The dashboard showed a 91 luck score at the time. I'm a believer now.",
    platform: "Trustpilot",
    date: "March 2026",
  },
  {
    name: "Priya N.",
    sign: "Pisces ♓",
    avatar: "🐟",
    rating: 5,
    text: "The daily forecast is genuinely different from generic horoscopes. The planetary timing windows are specific and actionable. I've restructured my entire playing schedule around it.",
    platform: "App Store",
    date: "February 2026",
  },
  {
    name: "James K.",
    sign: "Aries ♈",
    avatar: "🐏",
    rating: 5,
    text: "Three weeks into Pro and I'm up significantly. The Moon phase alerts are the real game-changer — I only play during waxing phases now. The data backs it up.",
    platform: "Google Play",
    date: "January 2026",
  },
  {
    name: "Sofia M.",
    sign: "Leo ♌",
    avatar: "🦁",
    rating: 5,
    text: "The Zodiac lucky numbers have been eerily accurate for me. I use them every single draw and my hit rate has noticeably improved. The interface is also beautiful.",
    platform: "Trustpilot",
    date: "March 2026",
  },
  {
    name: "David L.",
    sign: "Aquarius ♒",
    avatar: "🏺",
    rating: 4,
    text: "Finally a service that treats timing with real scientific rigor. The Swiss Ephemeris integration means the planetary data is actual astronomy, not made up. Worth every penny.",
    platform: "App Store",
    date: "February 2026",
  },
  {
    name: "Chen W.",
    sign: "Gemini ♊",
    avatar: "👯",
    rating: 5,
    text: "Mercury direct periods are my power windows according to my chart — and every time I follow the dashboard's timing, results improve. This is the edge I was looking for.",
    platform: "Trustpilot",
    date: "March 2026",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{ color: star <= rating ? "#ffd700" : "#333", fontSize: "14px" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="w-full">
      {/* Summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12 p-6 rounded-2xl"
        style={{
          background: "rgba(255,215,0,0.04)",
          border: "1px solid rgba(255,215,0,0.1)",
        }}
      >
        {[
          { value: "4.9/5", label: "Average Rating", icon: "⭐" },
          { value: "47,000+", label: "Active Members", icon: "👥" },
          { value: "12,400+", label: "Reviews", icon: "📝" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div
              className="text-2xl font-bold"
              style={{
                fontFamily: "var(--font-display)",
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.value}
            </div>
            <div className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Testimonial grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card-cosmic p-6 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{ background: "rgba(255,215,0,0.1)", border: "1px solid rgba(255,215,0,0.2)" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className="text-sm font-semibold text-white"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#ffd700", fontFamily: "var(--font-body)" }}
                  >
                    {t.sign}
                  </div>
                </div>
              </div>
              <StarRating rating={t.rating} />
            </div>

            {/* Quote */}
            <blockquote
              className="text-sm leading-relaxed flex-1 mb-4"
              style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
            >
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <span
                className="text-xs px-2 py-1 rounded"
                style={{
                  background: "rgba(255,215,0,0.1)",
                  color: "#ffd700",
                  fontFamily: "var(--font-body)",
                  border: "1px solid rgba(255,215,0,0.2)",
                }}
              >
                {t.platform}
              </span>
              <span className="text-xs" style={{ color: "#404040", fontFamily: "var(--font-body)" }}>
                {t.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
