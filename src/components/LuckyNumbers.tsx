"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateLuckyNumbers } from "@/lib/electional";

interface LuckyNumbersProps {
  sign?: string;
  numbers?: number[];
}

export default function LuckyNumbers({ sign = "Aries", numbers: propNumbers }: LuckyNumbersProps) {
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [numbers] = useState<number[]>(
    propNumbers || generateLuckyNumbers(sign, 3)
  );
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const [allRevealed, setAllRevealed] = useState(false);

  const revealAll = () => {
    setRevealed([false, false, false]);
    setTimeout(() => setRevealed([true, false, false]), 100);
    setTimeout(() => setRevealed([true, true, false]), 400);
    setTimeout(() => setRevealed([true, true, true]), 700);
    setTimeout(() => setAllRevealed(true), 1000);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleShare = async () => {
    const text = `My StarLuck lucky numbers for ${sign} today: ${numbers.join(", ")} ⭐ Get yours at StarLuck Jackpot!`;
    if (navigator.share) {
      await navigator.share({ text });
    } else {
      await navigator.clipboard.writeText(text);
    }
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h3
          className="text-2xl sm:text-3xl font-bold text-white mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          YOUR COSMIC NUMBERS
        </h3>
        <p className="text-sm" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
          Aligned with {sign} — {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Number Slots */}
      <div className="flex justify-center gap-4 sm:gap-6 mb-8">
        {numbers.map((num, i) => (
          <div key={i} className="number-slot flex flex-col items-center gap-2">
            <div
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex items-center justify-center overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,1) 100%)",
                border: revealed[i] ? "2px solid #ffd700" : "2px solid rgba(255,215,0,0.2)",
                boxShadow: revealed[i] ? "0 0 20px rgba(255,215,0,0.4), 0 0 40px rgba(255,215,0,0.2)" : "none",
                transition: "all 0.3s ease",
              }}
            >
              {/* Unrevealed state */}
              {!revealed[i] && (
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl opacity-30">★</span>
                  <span className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-mono)" }}>
                    ?
                  </span>
                </div>
              )}

              {/* Revealed number */}
              {revealed[i] && (
                <motion.div
                  initial={{ rotateX: 90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col items-center"
                >
                  <span
                    className="text-3xl sm:text-4xl font-bold"
                    style={{
                      fontFamily: "var(--font-mono)",
                      background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {num.toString().padStart(2, "0")}
                  </span>
                </motion.div>
              )}

              {/* Glow ring on reveal */}
              {revealed[i] && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 rounded-xl"
                  style={{ background: "radial-gradient(circle, rgba(255,215,0,0.3) 0%, transparent 70%)" }}
                />
              )}
            </div>

            <span
              className="text-xs"
              style={{ color: "#606060", fontFamily: "var(--font-body)" }}
            >
              #{i + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        {!allRevealed ? (
          <button
            onClick={revealAll}
            className="btn-primary text-base px-8 py-3 flex items-center justify-center gap-2"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.08em" }}
          >
            <span>✨</span>
            REVEAL MY NUMBERS
          </button>
        ) : (
          <>
            <button
              onClick={handleSave}
              className="btn-secondary text-sm px-6 py-3 flex items-center justify-center gap-2"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              <AnimatePresence mode="wait">
                {saved ? (
                  <motion.span
                    key="saved"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ color: "#44ff88" }}
                  >
                    ✓ SAVED!
                  </motion.span>
                ) : (
                  <motion.span key="save" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    💾 SAVE NUMBERS
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={handleShare}
              className="btn-secondary text-sm px-6 py-3 flex items-center justify-center gap-2"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              <AnimatePresence mode="wait">
                {shared ? (
                  <motion.span
                    key="shared"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ color: "#44ff88" }}
                  >
                    ✓ COPIED!
                  </motion.span>
                ) : (
                  <motion.span key="share" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    🔗 SHARE
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => {
                setRevealed([false, false, false]);
                setAllRevealed(false);
                setTimeout(revealAll, 100);
              }}
              className="btn-secondary text-sm px-6 py-3"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em", color: "#606060", borderColor: "#606060" }}
            >
              ↺ NEW SET
            </button>
          </>
        )}
      </div>

      {/* Disclaimer */}
      <p className="text-center text-xs mt-6" style={{ color: "#404040", fontFamily: "var(--font-body)" }}>
        Numbers generated from live planetary positions. For entertainment purposes.
      </p>
    </div>
  );
}
