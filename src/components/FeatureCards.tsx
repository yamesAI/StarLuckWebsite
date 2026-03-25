"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const FEATURES = [
  {
    icon: "🪐",
    title: "Live Planetary Intelligence",
    description:
      "We pull real-time positions from the Swiss Ephemeris — the same engine used by professional astrologers worldwide. Every calculation is precise to the arc-minute.",
    color: "#00d4ff",
    gradient: "linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(0,100,200,0.05) 100%)",
    border: "rgba(0,212,255,0.2)",
    href: "/dashboard",
    cta: "View Dashboard →",
  },
  {
    icon: "⭐",
    title: "Your Zodiac Lucky Numbers",
    description:
      "Numbers aren't random — they're cosmically seeded. Our algorithm blends your sun sign's numerological resonance with the day's dominant planetary frequencies.",
    color: "#ffd700",
    gradient: "linear-gradient(135deg, rgba(255,215,0,0.12) 0%, rgba(255,100,0,0.05) 100%)",
    border: "rgba(255,215,0,0.25)",
    href: "/forecast",
    cta: "Get My Numbers →",
  },
  {
    icon: "⏱️",
    title: "Electional Timing Windows",
    description:
      "Timing is everything. We identify the exact hours when harmonious planetary aspects align — and flag the challenging ones to avoid. Play in peak windows, not blind.",
    color: "#ff006e",
    gradient: "linear-gradient(135deg, rgba(255,0,110,0.1) 0%, rgba(200,0,80,0.05) 100%)",
    border: "rgba(255,0,110,0.2)",
    href: "/dashboard",
    cta: "Check Today's Windows →",
  },
];

export default function FeatureCards() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative flex flex-col p-6 sm:p-8 rounded-2xl overflow-hidden group"
            style={{
              background: feature.gradient,
              border: `1px solid ${feature.border}`,
            }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
              style={{
                boxShadow: `inset 0 0 30px ${feature.color}11`,
              }}
            />

            {/* Icon */}
            <div
              className="text-4xl sm:text-5xl mb-5 w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: `${feature.color}15`,
                border: `1px solid ${feature.color}33`,
              }}
            >
              {feature.icon}
            </div>

            {/* Title */}
            <h3
              className="text-xl sm:text-2xl font-bold mb-3"
              style={{
                fontFamily: "var(--font-display)",
                color: feature.color,
                letterSpacing: "0.02em",
              }}
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className="text-sm sm:text-base leading-relaxed flex-1 mb-6"
              style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
            >
              {feature.description}
            </p>

            {/* CTA */}
            <Link
              href={feature.href}
              className="text-sm font-medium transition-all duration-200"
              style={{
                color: feature.color,
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.paddingLeft = "8px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.paddingLeft = "0";
              }}
            >
              {feature.cta}
            </Link>

            {/* Bottom accent */}
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
