"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EmailCaptureProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  variant?: "full" | "compact";
}

export default function EmailCapture({
  title = "GET YOUR FREE COSMIC FORECAST",
  subtitle = "Join 47,000+ star-chasers. Daily lucky numbers, planetary alerts, and exclusive timing windows — delivered before sunrise.",
  buttonText = "CLAIM FREE ACCESS",
  variant = "full",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (variant === "compact") {
    return (
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
            style={{ background: "rgba(68,255,136,0.1)", border: "1px solid rgba(68,255,136,0.3)", color: "#44ff88", fontFamily: "var(--font-body)" }}
          >
            <span>✓</span> You&apos;re in! Check your inbox.
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-3 py-2 text-sm rounded-lg outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,215,0,0.2)",
                color: "#ffffff",
                fontFamily: "var(--font-body)",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-xs px-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {loading ? "..." : "JOIN"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div
      className="w-full rounded-2xl p-8 sm:p-12 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(26,10,46,0.95) 0%, rgba(13,0,21,0.98) 100%)",
        border: "1px solid rgba(255,215,0,0.2)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,215,0,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Stars decoration */}
      {["20%", "80%", "50%", "10%", "90%"].map((left, i) => (
        <div
          key={i}
          className="absolute text-yellow-400 opacity-20 pointer-events-none select-none"
          style={{
            left,
            top: `${10 + i * 15}%`,
            fontSize: `${8 + i * 4}px`,
            animation: `twinkle ${2 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          ★
        </div>
      ))}

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 text-center py-8"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-4"
            >
              ⭐
            </motion.div>
            <h3
              className="text-3xl font-bold mb-3"
              style={{
                fontFamily: "var(--font-display)",
                background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              YOU&apos;RE IN THE STARS!
            </h3>
            <p className="text-lg mb-2" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
              Your cosmic forecast is on its way.
            </p>
            <p className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
              Check your inbox — your first reading arrives tomorrow at dawn.
            </p>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10">
            <div className="text-center mb-8">
              <h2
                className="text-3xl sm:text-4xl font-bold mb-4 text-white"
                style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
              >
                {title}
              </h2>
              <p
                className="text-base sm:text-lg max-w-xl mx-auto"
                style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}
              >
                {subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-4 rounded-xl outline-none transition-all text-base"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: error
                        ? "2px solid #ff4444"
                        : "2px solid rgba(255,215,0,0.2)",
                      color: "#ffffff",
                      fontFamily: "var(--font-body)",
                    }}
                    onFocus={(e) => {
                      if (!error) e.currentTarget.style.borderColor = "rgba(255,215,0,0.6)";
                    }}
                    onBlur={(e) => {
                      if (!error) e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)";
                    }}
                  />
                  {error && (
                    <p className="text-xs mt-1 ml-1" style={{ color: "#ff4444", fontFamily: "var(--font-body)" }}>
                      {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary text-sm sm:text-base px-6 py-4 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}
                >
                  {loading ? (
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      SENDING...
                    </motion.span>
                  ) : (
                    buttonText
                  )}
                </button>
              </div>

              <p className="text-center text-xs mt-4" style={{ color: "#404040", fontFamily: "var(--font-body)" }}>
                No spam. Unsubscribe anytime. 47,000+ cosmic believers trust us daily.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
