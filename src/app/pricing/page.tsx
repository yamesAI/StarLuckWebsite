"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";

const TIERS = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    description: "Dip your toes in the cosmic current",
    color: "#a0a0a0",
    cta: "GET STARTED FREE",
    href: "/forecast",
    features: [
      { label: "Daily lucky numbers (1 sign)", included: true },
      { label: "Basic daily forecast", included: true },
      { label: "Moon phase indicator", included: true },
      { label: "Current planetary positions", included: true },
      { label: "1 zodiac sign only", included: false, note: "Upgrade for all 12" },
      { label: "Email fortune alerts", included: false },
      { label: "Timing window countdown", included: false },
      { label: "Historical accuracy stats", included: false },
      { label: "API access", included: false },
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 19, annual: 14 },
    description: "Full cosmic intelligence, daily delivered",
    color: "#ffd700",
    cta: "START 7-DAY FREE TRIAL",
    href: "#",
    features: [
      { label: "All 12 zodiac signs", included: true },
      { label: "Extended lucky numbers (6 per day)", included: true },
      { label: "Deep daily forecast with aspects", included: true },
      { label: "Live timing window + countdown", included: true },
      { label: "Email alerts before power windows", included: true },
      { label: "Moon phase + void-of-course alerts", included: true },
      { label: "48-hour planetary forecast", included: true },
      { label: "Historical accuracy dashboard", included: true },
      { label: "API access", included: false },
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: { monthly: 49, annual: 37 },
    description: "Full stack astro-intelligence for serious players",
    color: "#00d4ff",
    cta: "GO PREMIUM",
    href: "#",
    features: [
      { label: "Everything in Pro", included: true },
      { label: "Personalized natal chart integration", included: true },
      { label: "Daily SMS luck alerts", included: true },
      { label: "7-day predictive windows", included: true },
      { label: "Retrograde impact analysis", included: true },
      { label: "Personal timing report (weekly PDF)", included: true },
      { label: "Private Slack community access", included: true },
      { label: "Full API access (unlimited calls)", included: true },
    ],
    popular: false,
  },
];

const FAQ = [
  {
    q: "How accurate are the planetary positions?",
    a: "We use the Swiss Ephemeris library, which provides astronomical precision to within 0.001 arc-seconds. The same engine used by NASA and professional astrologers worldwide.",
  },
  {
    q: "Can I cancel my subscription at any time?",
    a: "Absolutely. Cancel anytime from your account settings. You'll retain access until the end of your billing period with no penalties.",
  },
  {
    q: "What's the 7-day free trial for Pro?",
    a: "You get full Pro access for 7 days, no credit card required. After the trial, you choose to continue at $19/month or switch to Free.",
  },
  {
    q: "How do lucky numbers actually work?",
    a: "Numbers are generated from a numerological algorithm seeded with your sun sign's vibrational frequency, the current planetary positions, and the day's dominant aspect energy. It's not random — it's cosmically calculated.",
  },
  {
    q: "Does StarLuck guarantee I'll win?",
    a: "No — and we never will. Luck is probabilistic. What we provide is informed timing based on astrological tradition and real astronomical data. Think of it as playing with the current, not against it.",
  },
  {
    q: "What's the difference between timing windows and daily forecasts?",
    a: "Daily forecasts are sign-specific narratives. Timing windows are universal hourly indicators based on the overall planetary configuration — they apply to everyone regardless of sign.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section
        className="pt-28 pb-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            CHOOSE YOUR{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              COSMIC TIER
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg mb-8"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
          >
            Start free. Upgrade when you&apos;re ready. Every tier unlocks a deeper layer of cosmic intelligence.
          </motion.p>

          {/* Annual toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm" style={{ color: annual ? "#606060" : "#ffffff", fontFamily: "var(--font-body)" }}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-12 h-6 rounded-full transition-colors"
              style={{ background: annual ? "#ffd700" : "rgba(255,255,255,0.1)" }}
            >
              <div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform"
                style={{ transform: annual ? "translateX(26px)" : "translateX(2px)" }}
              />
            </button>
            <span className="text-sm" style={{ color: annual ? "#ffffff" : "#606060", fontFamily: "var(--font-body)" }}>
              Annual{" "}
              <span
                className="ml-1 px-1.5 py-0.5 text-xs rounded"
                style={{ background: "rgba(68,255,136,0.2)", color: "#44ff88" }}
              >
                Save 25%
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative rounded-2xl overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
                  border: tier.popular ? `2px solid ${tier.color}` : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: tier.popular ? `0 0 40px ${tier.color}22` : "none",
                  transform: tier.popular ? "scale(1.03)" : "scale(1)",
                }}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div
                    className="absolute top-0 left-0 right-0 py-1.5 text-center text-xs font-bold tracking-wider"
                    style={{
                      background: `linear-gradient(135deg, ${tier.color} 0%, #ffaa00 100%)`,
                      color: "#0d0015",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    MOST POPULAR
                  </div>
                )}

                <div className={`p-6 sm:p-8 ${tier.popular ? "pt-10" : ""}`}>
                  {/* Tier header */}
                  <div className="mb-6">
                    <div
                      className="text-xs font-bold uppercase tracking-widest mb-1"
                      style={{ color: tier.color, fontFamily: "var(--font-display)" }}
                    >
                      {tier.name}
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span
                        className="text-4xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {tier.price.monthly === 0
                          ? "Free"
                          : `$${annual ? tier.price.annual : tier.price.monthly}`}
                      </span>
                      {tier.price.monthly > 0 && (
                        <span className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                          /month
                        </span>
                      )}
                    </div>
                    {annual && tier.price.monthly > 0 && (
                      <div className="text-xs" style={{ color: "#44ff88", fontFamily: "var(--font-body)" }}>
                        Billed annually (${tier.price.annual * 12}/yr)
                      </div>
                    )}
                    <p className="text-sm mt-2" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                      {tier.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <Link
                    href={tier.href}
                    className={`block w-full text-center py-3 px-6 rounded-xl font-bold text-sm mb-6 transition-all duration-200`}
                    style={{
                      fontFamily: "var(--font-display)",
                      letterSpacing: "0.06em",
                      background: tier.popular
                        ? `linear-gradient(135deg, ${tier.color} 0%, #ffaa00 100%)`
                        : "transparent",
                      color: tier.popular ? "#0d0015" : tier.color,
                      border: tier.popular ? "none" : `2px solid ${tier.color}`,
                    }}
                  >
                    {tier.cta}
                  </Link>

                  {/* Features */}
                  <ul className="flex flex-col gap-3">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <span
                          style={{
                            color: feature.included ? "#44ff88" : "#404040",
                            marginTop: "1px",
                            flexShrink: 0,
                          }}
                        >
                          {feature.included ? "✓" : "✕"}
                        </span>
                        <span style={{ color: feature.included ? "#a0a0a0" : "#404040", fontFamily: "var(--font-body)" }}>
                          {feature.label}
                          {feature.note && (
                            <span className="text-xs ml-1" style={{ color: "#606060" }}>
                              ({feature.note})
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white text-center mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FULL FEATURE COMPARISON
          </h2>

          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid rgba(255,215,0,0.1)" }}>
            <table className="w-full" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "rgba(26,10,46,0.8)" }}>
                  <th className="p-4 text-left text-sm" style={{ color: "#606060", fontFamily: "var(--font-display)", width: "40%" }}>
                    Feature
                  </th>
                  {TIERS.map((tier) => (
                    <th key={tier.name} className="p-4 text-center text-sm" style={{ color: tier.color, fontFamily: "var(--font-display)" }}>
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Zodiac signs", "1", "12", "12"],
                  ["Lucky numbers/day", "3", "6", "6+"],
                  ["Daily forecast", "Basic", "Full", "Full + Natal"],
                  ["Timing windows", "✕", "✓", "✓"],
                  ["Email alerts", "✕", "✓", "✓ + SMS"],
                  ["Moon alerts", "✕", "✓", "✓"],
                  ["48h forecast", "✕", "✓", "✓"],
                  ["7-day forecast", "✕", "✕", "✓"],
                  ["API access", "✕", "✕", "Unlimited"],
                  ["Weekly PDF report", "✕", "✕", "✓"],
                ].map((row, i) => (
                  <tr
                    key={i}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: i % 2 === 0 ? "rgba(26,10,46,0.3)" : "transparent" }}
                  >
                    <td className="p-4 text-sm" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
                      {row[0]}
                    </td>
                    {row.slice(1).map((cell, j) => (
                      <td key={j} className="p-4 text-center text-sm" style={{ fontFamily: "var(--font-mono)", color: cell === "✕" ? "#404040" : cell === "✓" ? "#44ff88" : "#a0a0a0" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white text-center mb-10"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="flex flex-col gap-3">
            {FAQ.map((item, i) => (
              <motion.div
                key={i}
                initial={false}
                className="rounded-xl overflow-hidden"
                style={{
                  background: "rgba(26,10,46,0.7)",
                  border: openFaq === i ? "1px solid rgba(255,215,0,0.3)" : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span
                    className="text-sm font-medium text-white"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="text-xl flex-shrink-0 ml-4 transition-transform duration-200"
                    style={{
                      color: "#ffd700",
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm leading-relaxed" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            READY TO ALIGN WITH THE COSMOS?
          </h2>
          <p className="text-lg mb-8" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
            Start free today. Upgrade to Pro in under 60 seconds. Your first lucky numbers are waiting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/forecast" className="btn-primary text-base px-8 py-4" style={{ fontFamily: "var(--font-display)" }}>
              START FREE
            </Link>
            <Link href="/how-it-works" className="btn-secondary text-base px-8 py-4" style={{ fontFamily: "var(--font-display)" }}>
              LEARN MORE
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
