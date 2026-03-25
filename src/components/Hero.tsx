"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Star {
  x: number;
  y: number;
  size: "sm" | "md" | "lg";
  delay: number;
  color: string;
}

function generateStars(count: number): Star[] {
  const colors = ["white", "#ffd700", "#00d4ff", "#ff006e", "#ffffff"];
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: (["sm", "sm", "sm", "md", "lg"] as const)[Math.floor(Math.random() * 5)],
    delay: Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

const stars = generateStars(180);

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 60%, #0a0020 100%)" }}
    >
      {/* Twinkling Stars Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className={`star star-${star.size}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              background: star.color,
              animationDelay: `${star.delay}s`,
              boxShadow: star.size === "lg" ? `0 0 4px ${star.color}` : "none",
            }}
          />
        ))}
      </div>

      {/* Nebula gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 30%, rgba(26,10,46,0.8) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 80% 70%, rgba(0,20,40,0.6) 0%, transparent 70%)",
        }}
      />

      {/* Orbiting planet decorations */}
      <div className="absolute top-1/4 right-1/4 opacity-20 pointer-events-none hidden lg:block">
        <div className="relative w-32 h-32">
          {[0, 120, 240].map((deg, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: ["#ffd700", "#00d4ff", "#ff006e"][i],
                top: `${50 + 40 * Math.sin((deg * Math.PI) / 180)}%`,
                left: `${50 + 40 * Math.cos((deg * Math.PI) / 180)}%`,
                animation: `orbit ${6 + i}s linear infinite`,
                boxShadow: `0 0 8px ${["#ffd700", "#00d4ff", "#ff006e"][i]}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium"
          style={{
            background: "rgba(255,215,0,0.1)",
            border: "1px solid rgba(255,215,0,0.3)",
            color: "#ffd700",
            fontFamily: "var(--font-body)",
          }}
        >
          <span style={{ animation: "glow-pulse 2s ease-in-out infinite" }}>★</span>
          Cosmic Timing Intelligence — Now Live
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold leading-none mb-6"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
        >
          <span className="block text-white">The house</span>
          <span className="block text-white">tracks</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            odds.
          </span>
          <span className="block" style={{ color: "#00d4ff" }}>
            We track
          </span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #00d4ff 0%, #7c3aff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            planets.
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
        >
          Ancient wisdom meets real-time astronomy. Get daily lucky numbers, planetary timing windows,
          and zodiac-powered insights — all personalized to your sign.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/forecast"
            className="btn-primary text-base sm:text-lg px-8 py-4"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.08em" }}
          >
            GET MY DAILY FORECAST
          </Link>
          <Link
            href="/how-it-works"
            className="btn-secondary text-base sm:text-lg px-8 py-4"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.08em" }}
          >
            HOW IT WORKS
          </Link>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12"
        >
          {[
            { value: "47,000+", label: "Cosmic Believers" },
            { value: "98.2%", label: "Forecast Accuracy" },
            { value: "12", label: "Zodiac Signs Covered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl font-bold"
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
              <div
                className="text-sm mt-1"
                style={{ color: "#606060", fontFamily: "var(--font-body)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0d0015)",
        }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ color: "#606060" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
