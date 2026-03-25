"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import ZodiacGrid from "@/components/ZodiacGrid";
import LuckyNumbers from "@/components/LuckyNumbers";
import FeatureCards from "@/components/FeatureCards";
import Testimonials from "@/components/Testimonials";
import EmailCapture from "@/components/EmailCapture";
import Footer from "@/components/Footer";
import { useState } from "react";

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-12">
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          className="text-base sm:text-lg max-w-2xl mx-auto"
          style={{ color: "#606060", fontFamily: "var(--font-body)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const [selectedSign, setSelectedSign] = useState("Aries");

  return (
    <>
      <Hero />

      {/* Zodiac Grid Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle subtitle="Select your sign to unlock personalized lucky numbers, daily forecasts, and timing insights.">
              CHOOSE YOUR{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ZODIAC SIGN
              </span>
            </SectionTitle>
            <ZodiacGrid onSelect={setSelectedSign} selectedSign={selectedSign} />
          </motion.div>
        </div>
      </section>

      {/* Lucky Numbers Section */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle subtitle={`Today's numbers for ${selectedSign} — aligned with live planetary positions.`}>
              YOUR{" "}
              <span style={{ color: "#ffd700" }}>LUCKY NUMBERS</span>
            </SectionTitle>
            <LuckyNumbers sign={selectedSign} />
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle subtitle="Three breakthrough technologies working in concert to give you an edge the house doesn't have.">
              HOW WE GIVE YOU THE{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00d4ff 0%, #7c3aff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                COSMIC EDGE
              </span>
            </SectionTitle>
            <FeatureCards />
          </motion.div>
        </div>
      </section>

      {/* Email Capture CTA */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0015 100%)" }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <EmailCapture />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#0d0015" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle subtitle="Real members. Real results. See what the cosmos has been delivering.">
              WHAT BELIEVERS{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ff006e 0%, #ff4488 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ARE SAYING
              </span>
            </SectionTitle>
            <Testimonials />
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
