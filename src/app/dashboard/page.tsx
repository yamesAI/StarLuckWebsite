"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import PlanetaryDashboard from "@/components/PlanetaryDashboard";
import WindowIndicator from "@/components/WindowIndicator";
import Footer from "@/components/Footer";
import { getMoonPhaseEmoji } from "@/lib/ephemeris";
import { getTimeUntil } from "@/lib/utils";

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <div
        className="text-4xl sm:text-5xl font-bold"
        style={{
          fontFamily: "var(--font-mono)",
          background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {time.toLocaleTimeString("en-US", { hour12: false })}
      </div>
      <div className="text-sm mt-1" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
        {time.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
      </div>
    </div>
  );
}

function MoonPhaseWidget() {
  const nextFull = "2026-03-29T02:58:00Z";
  const timeLeft = getTimeUntil(nextFull);

  return (
    <div
      className="p-5 rounded-2xl flex flex-col items-center text-center"
      style={{
        background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
        border: "1px solid rgba(200,200,255,0.2)",
      }}
    >
      <div className="text-5xl mb-2">🌔</div>
      <div className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
        Waxing Gibbous
      </div>
      <div className="text-sm" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
        78% illuminated
      </div>
      <div className="mt-3 pt-3 w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
          Full Moon in
        </div>
        <div
          className="text-lg font-bold"
          style={{ fontFamily: "var(--font-mono)", color: "#c8c8ff" }}
        >
          {timeLeft}
        </div>
      </div>
    </div>
  );
}

function BestTimeIndicator() {
  const [score, setScore] = useState(78);

  useEffect(() => {
    // Simulate live score fluctuation
    const interval = setInterval(() => {
      setScore((s) => Math.max(50, Math.min(95, s + (Math.random() - 0.5) * 4)));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const rounded = Math.round(score);
  const color = rounded >= 75 ? "#44ff88" : rounded >= 60 ? "#ffaa44" : "#ff4444";
  const label = rounded >= 75 ? "EXCELLENT" : rounded >= 60 ? "MODERATE" : "POOR";

  return (
    <div
      className="p-5 rounded-2xl"
      style={{
        background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
        border: `1px solid ${color}33`,
      }}
    >
      <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
        Best Time Indicator
      </div>
      <div className="flex items-baseline gap-2 mb-3">
        <span
          className="text-4xl font-bold"
          style={{ fontFamily: "var(--font-mono)", color }}
        >
          {rounded}
        </span>
        <span className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>/100</span>
        <span
          className="ml-auto text-sm font-bold px-2 py-0.5 rounded"
          style={{ background: `${color}22`, color, fontFamily: "var(--font-display)", border: `1px solid ${color}44` }}
        >
          {label}
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <motion.div
          animate={{ width: `${rounded}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}44, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-28 pb-10 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8"
          >
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs mb-3"
                style={{
                  background: "rgba(68,255,136,0.1)",
                  border: "1px solid rgba(68,255,136,0.3)",
                  color: "#44ff88",
                  fontFamily: "var(--font-body)",
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: "glow-pulse 2s infinite" }} />
                Live Data Stream
              </div>
              <h1
                className="text-4xl sm:text-5xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                TIMING{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #00d4ff 0%, #7c3aff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  DASHBOARD
                </span>
              </h1>
            </div>
            <LiveClock />
          </motion.div>

          {/* Top widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <BestTimeIndicator />
            <MoonPhaseWidget />
            <div
              className="p-5 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
                border: "1px solid rgba(255,215,0,0.15)",
              }}
            >
              <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
                Dominant Energy
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Aries Season", color: "#ff4444", value: "Solar transit" },
                  { label: "Moon in Scorpio", color: "#4444ff", value: "Emotional depth" },
                  { label: "Jupiter Amplifier", color: "#ffaa44", value: "Gemini expansion" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                    <span style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>{item.label}</span>
                    <span className="ml-auto text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Window Indicator */}
      <section className="py-8 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-sm font-bold uppercase tracking-wider mb-4"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-display)" }}
          >
            Electional Timing Window
          </h2>
          <WindowIndicator />
        </div>
      </section>

      {/* Planetary Positions */}
      <section
        className="py-12 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <PlanetaryDashboard />
        </div>
      </section>

      {/* Next aspect alerts */}
      <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-lg font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            UPCOMING ASPECT ALERTS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Sun Sextile Jupiter",
                time: "Today, 3:42 PM",
                type: "harmonious",
                impact: "High luck window opening. Best time for bold plays.",
                countdown: "4h 18m",
              },
              {
                title: "Venus Enters Aries",
                time: "Tomorrow, 7:11 AM",
                type: "harmonious",
                impact: "Passion energy surge. Fire signs benefit most.",
                countdown: "19h 47m",
              },
              {
                title: "Mars Square Neptune",
                time: "Mar 28, 11:30 PM",
                type: "challenging",
                impact: "Confusion and misdirection. Avoid high stakes.",
                countdown: "3d 12h",
              },
            ].map((alert, i) => {
              const color = alert.type === "harmonious" ? "#44ff88" : "#ff4444";
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-xl"
                  style={{
                    background: `${color}08`,
                    border: `1px solid ${color}22`,
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-bold" style={{ color, fontFamily: "var(--font-display)" }}>
                      {alert.title}
                    </h3>
                    <span
                      className="text-xs px-2 py-0.5 rounded ml-2 flex-shrink-0"
                      style={{ background: `${color}22`, color, fontFamily: "var(--font-mono)" }}
                    >
                      {alert.countdown}
                    </span>
                  </div>
                  <div className="text-xs mb-2" style={{ color: "#606060", fontFamily: "var(--font-mono)" }}>
                    {alert.time}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                    {alert.impact}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
