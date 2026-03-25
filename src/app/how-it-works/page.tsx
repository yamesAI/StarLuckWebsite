"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";
import EmailCapture from "@/components/EmailCapture";

const STEPS = [
  {
    number: "01",
    icon: "🌍",
    title: "We Capture the Sky in Real Time",
    description:
      "Our backend connects directly to the Swiss Ephemeris — the gold standard astronomical library used by professional astrologers, researchers, and space agencies. Every 5 minutes, we calculate the precise position of all major celestial bodies relative to your location.",
    details: [
      "Swiss Ephemeris accuracy: ±0.001 arc-seconds",
      "10 planets tracked continuously",
      "Aspect calculations updated in real time",
      "Moon phase and sign transitions flagged instantly",
    ],
    color: "#00d4ff",
  },
  {
    number: "02",
    icon: "🔭",
    title: "We Apply Electional Astrology Logic",
    description:
      "Electional astrology — the ancient art of choosing the perfect moment to act — is our core engine. We score each hour based on a weighted combination of planetary aspects, moon phase, dominant sign energy, and your natal sun sign's harmonic resonance.",
    details: [
      "Moon phase weighted at 30% of total score",
      "Applying aspects score higher than separating",
      "Challenging aspects (squares, oppositions) reduce score",
      "Your sun sign's ruling planet gets priority weighting",
    ],
    color: "#ffd700",
  },
  {
    number: "03",
    icon: "🎯",
    title: "You Get Actionable Intel — Not Vague Predictions",
    description:
      "We don't tell you Mercury is in Retrograde and leave you guessing. We tell you the exact hours to play, the specific numbers most resonant with today's sky, and a live window status with a countdown timer so you know precisely when to act.",
    details: [
      "OPEN/CLOSED window status updated every minute",
      "Lucky numbers recalculated at each planetary shift",
      "Email alerts 30 minutes before high-luck windows",
      "Historical accuracy tracking per sign (Pro feature)",
    ],
    color: "#ff006e",
  },
];

const CREDIBILITY = [
  {
    stat: "5,000+ years",
    label: "of astrological tradition backing our methodology",
    icon: "📜",
  },
  {
    stat: "Swiss Ephemeris",
    label: "the most precise astronomical data engine on Earth",
    icon: "🌐",
  },
  {
    stat: "11 celestial bodies",
    label: "tracked simultaneously in real time",
    icon: "🪐",
  },
  {
    stat: "47,000+",
    label: "members using our timing system daily",
    icon: "👥",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "#00d4ff",
              fontFamily: "var(--font-body)",
            }}
          >
            The Science Behind the Stars
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            HOW{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              STARLUCK
            </span>{" "}
            WORKS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl leading-relaxed"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
          >
            We bridge millennia of astrological wisdom with precision astronomy software to deliver
            the most scientifically grounded luck timing system ever built.
          </motion.p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col gap-16">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col lg:flex-row gap-8 items-start ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Step number & icon */}
                <div className="flex-shrink-0 flex flex-col items-center gap-4">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                    style={{
                      background: `${step.color}15`,
                      border: `2px solid ${step.color}44`,
                      boxShadow: `0 0 20px ${step.color}22`,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="text-5xl font-bold opacity-20"
                    style={{ fontFamily: "var(--font-mono)", color: step.color }}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div
                  className="flex-1 p-6 sm:p-8 rounded-2xl"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,10,46,0.8) 0%, rgba(13,0,21,0.9) 100%)",
                    border: `1px solid ${step.color}22`,
                  }}
                >
                  <h2
                    className="text-2xl sm:text-3xl font-bold mb-4"
                    style={{ fontFamily: "var(--font-display)", color: step.color }}
                  >
                    {step.title}
                  </h2>
                  <p
                    className="text-base leading-relaxed mb-6"
                    style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
                  >
                    {step.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {step.details.map((detail, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: "#606060", fontFamily: "var(--font-body)" }}
                      >
                        <span style={{ color: step.color, marginTop: "2px" }}>✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility section */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              BUILT ON{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                REAL SCIENCE
              </span>
            </h2>
            <p className="text-lg" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
              Not guesswork. Not generic horoscopes. Astronomical precision married to ancient wisdom.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CREDIBILITY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-cosmic p-6 text-center"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div
                  className="text-xl font-bold mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {item.stat}
                </div>
                <p className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-4xl mx-auto">
          <EmailCapture
            title="READY TO PLAY WITH THE PLANETS?"
            subtitle="Start with a free forecast. See the live dashboard. Experience the difference cosmic timing makes."
            buttonText="GET STARTED FREE"
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
