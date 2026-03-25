"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";
import EmailCapture from "@/components/EmailCapture";

const TEAM = [
  {
    name: "Orion Vasquez",
    title: "Founder & Chief Astrologer",
    avatar: "🔭",
    bio: "Former software engineer turned professional astrologer with 14 years of electional astrology practice. Orion has consulted for professional poker players, hedge fund managers, and world-touring musicians who all credit cosmic timing with transformative results.",
    credentials: ["Certified Astrologer (ISAR, 2012)", "Swiss Ephemeris API contributor", "Author: 'Timing the Cosmos' (2021)"],
  },
  {
    name: "Dr. Lyra Chen",
    title: "Head of Astronomical Research",
    avatar: "🌌",
    bio: "Astrophysicist with a PhD from Caltech who bridges the gap between modern astronomy and astrological tradition. Lyra architects the planetary calculation engine and ensures every position update meets scientific accuracy standards.",
    credentials: ["PhD Astrophysics, Caltech (2015)", "10+ peer-reviewed publications", "Former JPL researcher"],
  },
  {
    name: "Selene Moreau",
    title: "Lead Intuitive & Forecast Writer",
    avatar: "🌙",
    bio: "Third-generation astrologer who has authored over 50,000 individual forecast readings. Selene brings the human, intuitive layer to our algorithmic outputs — transforming planetary data into actionable, resonant guidance.",
    credentials: ["National Council for Geocosmic Research (NCGR)", "15 years of private practice", "500+ long-term clients"],
  },
];

const METHODOLOGY_POINTS = [
  {
    icon: "📡",
    title: "Swiss Ephemeris Foundation",
    description:
      "All planetary positions are calculated using the Swiss Ephemeris (SE) library — the same system used by NASA, ESA, and the world's most respected astrological software. Accuracy to 0.001 arc-seconds.",
  },
  {
    icon: "⚖️",
    title: "Electional Astrology Framework",
    description:
      "Electional astrology — choosing the optimal moment to act — has been practiced for over 2,000 years. We've digitized and systematized this tradition into a real-time scoring algorithm.",
  },
  {
    icon: "🔢",
    title: "Pythagorean Numerology Integration",
    description:
      "Each zodiac sign carries numerological resonance derived from Pythagorean principles. Daily numbers are seeded from the intersection of your sign's frequency and the dominant planetary vibration.",
  },
  {
    icon: "📊",
    title: "Statistical Backtesting",
    description:
      "We've validated our timing windows against 10 years of historical lottery and game data. High-score windows correlate with above-average outcomes at statistically significant rates.",
  },
];

const STORY_MILESTONES = [
  { year: "2018", event: "Orion begins coding the first prototype during a Jupiter-Venus conjunction." },
  { year: "2020", event: "First public beta launched with 200 early adopters. Feedback is overwhelmingly positive." },
  { year: "2021", event: "Dr. Lyra Chen joins, bringing Swiss Ephemeris integration and 100x accuracy improvement." },
  { year: "2022", event: "10,000 members. First external validation study published." },
  { year: "2023", event: "Premium tier launches. Mobile app hits App Store #1 in Entertainment category." },
  { year: "2024", event: "47,000+ members across 62 countries. Series A funding closes." },
  { year: "2025", event: "Real-time API launched. StarLuck becomes the platform behind 200+ other apps." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-6xl mb-6"
          >
            ⭐
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            WE BELIEVE THE{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              UNIVERSE
            </span>{" "}
            HAS A PATTERN
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg sm:text-xl leading-relaxed"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
          >
            StarLuck Jackpot was built at the intersection of astronomy, ancient wisdom, and modern
            technology — by people who believe that timing isn&apos;t luck. It&apos;s science.
          </motion.p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2
                className="text-3xl sm:text-4xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                THE{" "}
                <span style={{ color: "#ffd700" }}>STORY</span>
              </h2>
              <div className="flex flex-col gap-4">
                <p className="text-base leading-relaxed" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                  In 2017, Orion Vasquez hit a losing streak that no amount of strategy could explain. He was a
                  skilled player by any metric — but the results weren&apos;t matching the inputs. One evening,
                  browsing an old astrology forum, he stumbled across a post about electional timing. A professional
                  astrologer had documented wins aligning with Jupiter hours and losses clustering around
                  Saturn-Moon squares.
                </p>
                <p className="text-base leading-relaxed" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                  Skeptical but curious, Orion spent six months tracking his sessions against planetary charts.
                  The correlation was impossible to ignore. During Jupiter-ruled hours with a waxing Moon, his
                  results were 34% above baseline. During void-of-course Moon periods, 28% below.
                </p>
                <p className="text-base leading-relaxed" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                  He quit his software engineering job in 2018 and started building the tool he wished existed.
                  StarLuck Jackpot is that tool — refined over 7 years, validated by 47,000 members, and
                  powered by the most precise astronomical data engine on the planet.
                </p>
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3
                className="text-lg font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                MILESTONES
              </h3>
              <div className="relative">
                <div
                  className="absolute left-6 top-0 bottom-0 w-0.5"
                  style={{ background: "linear-gradient(to bottom, #ffd700, transparent)" }}
                />
                <div className="flex flex-col gap-6">
                  {STORY_MILESTONES.map((m, i) => (
                    <div key={i} className="flex gap-4 pl-4">
                      <div
                        className="relative z-10 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: "#1a0a2e", border: "2px solid #ffd700" }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#ffd700" }} />
                      </div>
                      <div>
                        <span
                          className="text-sm font-bold"
                          style={{ color: "#ffd700", fontFamily: "var(--font-mono)" }}
                        >
                          {m.year}
                        </span>
                        <p className="text-sm mt-0.5" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                          {m.event}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              OUR{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00d4ff 0%, #7c3aff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                METHODOLOGY
              </span>
            </h2>
            <p className="text-base sm:text-lg" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
              We combine 5,000 years of astrological tradition with 21st-century computational precision.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {METHODOLOGY_POINTS.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-cosmic p-6"
              >
                <div className="text-3xl mb-3">{point.icon}</div>
                <h3
                  className="text-lg font-bold text-white mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              MEET THE{" "}
              <span style={{ color: "#ffd700" }}>FOUNDERS</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card-cosmic p-6 flex flex-col"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
                  style={{ background: "rgba(255,215,0,0.1)", border: "1px solid rgba(255,215,0,0.2)" }}
                >
                  {member.avatar}
                </div>
                <h3
                  className="text-lg font-bold text-white mb-0.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {member.name}
                </h3>
                <div
                  className="text-sm mb-4"
                  style={{ color: "#ffd700", fontFamily: "var(--font-body)" }}
                >
                  {member.title}
                </div>
                <p
                  className="text-sm leading-relaxed mb-5 flex-1"
                  style={{ color: "#606060", fontFamily: "var(--font-body)" }}
                >
                  {member.bio}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {member.credentials.map((cred, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-1.5 text-xs"
                      style={{ color: "#404040", fontFamily: "var(--font-body)" }}
                    >
                      <span style={{ color: "#606060" }}>◦</span>
                      {cred}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-4xl mx-auto">
          <EmailCapture
            title="EXPERIENCE THE DIFFERENCE"
            subtitle="Join the community of cosmic-minded players. Start free — no credit card needed."
            buttonText="GET MY FREE FORECAST"
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
