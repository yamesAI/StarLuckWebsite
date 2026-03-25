"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ZodiacGrid from "@/components/ZodiacGrid";
import LuckyNumbers from "@/components/LuckyNumbers";
import Footer from "@/components/Footer";
import { getZodiacForecast, calculateLuckyWindow } from "@/lib/electional";
import { ZODIAC_SIGNS, getCurrentZodiacSign } from "@/lib/utils";

function MoonPhaseCard() {
  const moonPhases = [
    { emoji: "🌑", name: "New Moon", active: false },
    { emoji: "🌒", name: "Waxing Crescent", active: false },
    { emoji: "🌓", name: "First Quarter", active: false },
    { emoji: "🌔", name: "Waxing Gibbous", active: true },
    { emoji: "🌕", name: "Full Moon", active: false },
    { emoji: "🌖", name: "Waning Gibbous", active: false },
    { emoji: "🌗", name: "Last Quarter", active: false },
    { emoji: "🌘", name: "Waning Crescent", active: false },
  ];

  return (
    <div
      className="p-6 rounded-2xl"
      style={{
        background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
        border: "1px solid rgba(200,200,255,0.2)",
      }}
    >
      <h3
        className="text-sm font-bold uppercase tracking-wider mb-4"
        style={{ color: "#a0a0a0", fontFamily: "var(--font-display)" }}
      >
        Moon Phase
      </h3>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">🌔</span>
        <div>
          <div className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
            Waxing Gibbous
          </div>
          <div className="text-sm" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
            78% illuminated
          </div>
          <div className="text-sm" style={{ color: "#44ff88", fontFamily: "var(--font-body)" }}>
            ↑ Growth energy strong
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-1 mt-4">
        {moonPhases.map((phase) => (
          <div
            key={phase.name}
            className="flex flex-col items-center gap-1 cursor-default"
            title={phase.name}
          >
            <span
              className="text-lg"
              style={{ opacity: phase.active ? 1 : 0.3 }}
            >
              {phase.emoji}
            </span>
            {phase.active && (
              <div
                className="w-1 h-1 rounded-full"
                style={{ background: "#ffd700" }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 flex gap-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div>
          <div className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>Next Full Moon</div>
          <div className="text-sm font-medium" style={{ color: "#c8c8ff", fontFamily: "var(--font-mono)" }}>
            Mar 29 · 2:58 AM
          </div>
        </div>
        <div>
          <div className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>Next New Moon</div>
          <div className="text-sm font-medium" style={{ color: "#c8c8ff", fontFamily: "var(--font-mono)" }}>
            Apr 12 · 7:22 PM
          </div>
        </div>
      </div>
    </div>
  );
}

function WindowStatusBadge({ sign }: { sign: string }) {
  const window = calculateLuckyWindow();
  const isOpen = window.isOpen;

  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
      style={{
        background: isOpen ? "rgba(68,255,136,0.1)" : "rgba(255,68,68,0.1)",
        border: `1px solid ${isOpen ? "rgba(68,255,136,0.3)" : "rgba(255,68,68,0.3)"}`,
        color: isOpen ? "#44ff88" : "#ff4444",
        fontFamily: "var(--font-body)",
      }}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{
          background: isOpen ? "#44ff88" : "#ff4444",
          animation: "glow-pulse 2s ease-in-out infinite",
        }}
      />
      Luck Window {isOpen ? "OPEN" : "CLOSED"} · Score: {window.score}
    </div>
  );
}

export default function ForecastPage() {
  const defaultSign = getCurrentZodiacSign();
  const [selectedSign, setSelectedSign] = useState(defaultSign);
  const forecast = getZodiacForecast(selectedSign);
  const zodiacData = ZODIAC_SIGNS.find((z) => z.name === selectedSign)!;
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  const handleShare = async () => {
    const text = `My ${selectedSign} daily forecast on StarLuck Jackpot: ${forecast.fortuneText.slice(0, 100)}... Check it out!`;
    await navigator.clipboard.writeText(text).catch(() => {});
    setShareState("copied");
    setTimeout(() => setShareState("idle"), 2000);
  };

  return (
    <>
      {/* Page Hero */}
      <section
        className="pt-28 pb-12 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            DAILY{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              COSMIC FORECAST
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg mb-6"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
          >
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </motion.p>
          <WindowStatusBadge sign={selectedSign} />
        </div>
      </section>

      {/* Sign Selector */}
      <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-lg font-bold text-white mb-6 text-center"
            style={{ fontFamily: "var(--font-display)" }}
          >
            SELECT YOUR SIGN
          </h2>
          <ZodiacGrid onSelect={setSelectedSign} selectedSign={selectedSign} />
        </div>
      </section>

      {/* Forecast Content */}
      <AnimatePresence mode="wait">
        <motion.section
          key={selectedSign}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="py-12 px-4 sm:px-6 lg:px-8"
          style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
        >
          <div className="max-w-5xl mx-auto">
            {/* Sign header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl"
                style={{ background: "rgba(255,215,0,0.1)", border: "1px solid rgba(255,215,0,0.2)" }}
              >
                {zodiacData?.emoji}
              </div>
              <div>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selectedSign.toUpperCase()} {zodiacData?.symbol}
                </h2>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                    {zodiacData?.dates}
                  </span>
                  <span
                    className="text-sm px-2 py-0.5 rounded"
                    style={{
                      background: "rgba(255,215,0,0.1)",
                      color: "#ffd700",
                      fontFamily: "var(--font-body)",
                      border: "1px solid rgba(255,215,0,0.2)",
                    }}
                  >
                    {zodiacData?.element}
                  </span>
                </div>
              </div>

              {/* Share buttons */}
              <div className="sm:ml-auto flex gap-2">
                <button
                  onClick={handleShare}
                  className="btn-secondary text-xs px-4 py-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {shareState === "copied" ? "✓ COPIED" : "🔗 SHARE"}
                </button>
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center gap-3 mb-8">
              <div
                className="px-5 py-3 rounded-xl"
                style={{
                  background: "rgba(255,215,0,0.08)",
                  border: "1px solid rgba(255,215,0,0.2)",
                }}
              >
                <div className="text-xs uppercase tracking-wider mb-1" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
                  Overall Fortune Score
                </div>
                <div
                  className="text-4xl font-bold"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {forecast.overallScore}
                  <span className="text-lg">/100</span>
                </div>
              </div>
              <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${forecast.overallScore}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #ffd70044, #ffd700)" }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Forecast text */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                {/* Daily Reading */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(26,10,46,0.8)",
                    border: "1px solid rgba(255,215,0,0.15)",
                  }}
                >
                  <h3
                    className="text-sm font-bold uppercase tracking-wider mb-4"
                    style={{ color: "#ffd700", fontFamily: "var(--font-display)" }}
                  >
                    Today&apos;s Reading
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
                  >
                    {forecast.fortuneText}
                  </p>
                </div>

                {/* Planetary Influences */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(26,10,46,0.8)",
                    border: "1px solid rgba(0,212,255,0.15)",
                  }}
                >
                  <h3
                    className="text-sm font-bold uppercase tracking-wider mb-4"
                    style={{ color: "#00d4ff", fontFamily: "var(--font-display)" }}
                  >
                    Planetary Influences
                  </h3>
                  <div className="flex flex-col gap-2">
                    {forecast.planetaryInfluences.map((inf, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                        <span style={{ color: "#00d4ff" }}>◉</span>
                        {inf}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Power & Avoid Hours */}
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className="p-5 rounded-2xl"
                    style={{
                      background: "rgba(68,255,136,0.05)",
                      border: "1px solid rgba(68,255,136,0.2)",
                    }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-wider mb-3"
                      style={{ color: "#44ff88", fontFamily: "var(--font-display)" }}
                    >
                      ✓ Power Hours
                    </h3>
                    {forecast.powerHours.map((h, i) => (
                      <div key={i} className="text-sm mb-1" style={{ color: "#a0a0a0", fontFamily: "var(--font-mono)" }}>
                        {h}
                      </div>
                    ))}
                  </div>
                  <div
                    className="p-5 rounded-2xl"
                    style={{
                      background: "rgba(255,68,68,0.05)",
                      border: "1px solid rgba(255,68,68,0.2)",
                    }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-wider mb-3"
                      style={{ color: "#ff4444", fontFamily: "var(--font-display)" }}
                    >
                      ✕ Avoid Hours
                    </h3>
                    {forecast.avoidHours.map((h, i) => (
                      <div key={i} className="text-sm mb-1" style={{ color: "#a0a0a0", fontFamily: "var(--font-mono)" }}>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Lucky numbers, moon, compatible signs */}
              <div className="flex flex-col gap-6">
                {/* Lucky Numbers */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(26,10,46,0.8)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <LuckyNumbers sign={selectedSign} numbers={forecast.luckyNumbers.slice(0, 3)} />
                </div>

                {/* Moon Phase */}
                <MoonPhaseCard />

                {/* Lucky Color */}
                <div
                  className="p-5 rounded-2xl"
                  style={{
                    background: "rgba(26,10,46,0.8)",
                    border: "1px solid rgba(255,215,0,0.1)",
                  }}
                >
                  <h3
                    className="text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ color: "#a0a0a0", fontFamily: "var(--font-display)" }}
                  >
                    Lucky Color
                  </h3>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full"
                      style={{ background: forecast.luckyColor, boxShadow: `0 0 12px ${forecast.luckyColor}66` }}
                    />
                    <span className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
                      {forecast.luckyColor}
                    </span>
                  </div>
                </div>

                {/* Compatible Signs */}
                <div
                  className="p-5 rounded-2xl"
                  style={{
                    background: "rgba(26,10,46,0.8)",
                    border: "1px solid rgba(255,0,110,0.15)",
                  }}
                >
                  <h3
                    className="text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ color: "#ff006e", fontFamily: "var(--font-display)" }}
                  >
                    Compatible Signs Today
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {forecast.compatibleSigns.map((sign) => {
                      const s = ZODIAC_SIGNS.find((z) => z.name === sign);
                      return (
                        <span
                          key={sign}
                          className="flex items-center gap-1 text-sm px-2 py-1 rounded-lg"
                          style={{
                            background: "rgba(255,0,110,0.1)",
                            border: "1px solid rgba(255,0,110,0.2)",
                            color: "#a0a0a0",
                            fontFamily: "var(--font-body)",
                          }}
                        >
                          {s?.emoji} {sign}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      <Footer />
    </>
  );
}
