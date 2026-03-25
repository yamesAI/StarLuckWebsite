"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { calculateLuckyWindow } from "@/lib/electional";
import { formatCountdown } from "@/lib/utils";
import type { LuckyWindow } from "@/lib/electional";

export default function WindowIndicator() {
  const [window, setWindow] = useState<LuckyWindow | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const w = calculateLuckyWindow();
    setWindow(w);

    // Calculate seconds until next window change
    const now = new Date();
    const minutesLeft = 60 - now.getMinutes();
    setSecondsLeft(minutesLeft * 60 - now.getSeconds());
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const w = calculateLuckyWindow();
          setWindow(w);
          return 3599;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  useEffect(() => {
    const interval = setInterval(() => setPulse((p) => !p), 1500);
    return () => clearInterval(interval);
  }, []);

  if (!window) return null;

  const isOpen = window.isOpen;
  const statusColor = isOpen ? "#44ff88" : "#ff4444";
  const statusBg = isOpen ? "rgba(68,255,136,0.1)" : "rgba(255,68,68,0.1)";
  const statusBorder = isOpen ? "rgba(68,255,136,0.3)" : "rgba(255,68,68,0.3)";

  return (
    <div
      className="w-full rounded-2xl p-6 sm:p-8"
      style={{
        background: "linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)",
        border: `2px solid ${statusBorder}`,
        boxShadow: `0 0 30px ${statusColor}22`,
      }}
    >
      {/* Status header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="w-4 h-4 rounded-full"
              style={{ background: statusColor }}
            />
            <motion.div
              animate={{ scale: pulse ? 1.8 : 1, opacity: pulse ? 0 : 0.5 }}
              transition={{ duration: 0.75 }}
              className="absolute inset-0 w-4 h-4 rounded-full"
              style={{ background: statusColor }}
            />
          </div>
          <div>
            <span
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: statusColor }}
            >
              WINDOW {isOpen ? "OPEN" : "CLOSED"}
            </span>
            <p className="text-sm mt-0.5" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
              {window.reason}
            </p>
          </div>
        </div>

        {/* Score */}
        <div
          className="px-4 py-2 rounded-xl text-center"
          style={{ background: statusBg, border: `1px solid ${statusBorder}` }}
        >
          <div
            className="text-3xl font-bold"
            style={{ fontFamily: "var(--font-mono)", color: statusColor }}
          >
            {window.score}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
            Luck Score
          </div>
        </div>
      </div>

      {/* Score bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs mb-2" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
          <span>0</span>
          <span>Lucky Threshold (65)</span>
          <span>100</span>
        </div>
        <div
          className="h-3 rounded-full overflow-hidden relative"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          {/* Threshold marker */}
          <div
            className="absolute top-0 bottom-0 w-0.5"
            style={{ left: "65%", background: "rgba(255,255,255,0.2)" }}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${window.score}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${statusColor}44, ${statusColor})`,
            }}
          />
        </div>
      </div>

      {/* Countdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
        <div>
          <div className="text-xs mb-1 uppercase tracking-wider" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
            {isOpen ? "Window Closes In" : "Window Opens In"}
          </div>
          <div
            className="text-3xl font-bold"
            style={{
              fontFamily: "var(--font-mono)",
              color: isOpen ? "#ffd700" : "#a0a0a0",
            }}
          >
            {formatCountdown(secondsLeft)}
          </div>
        </div>

        {isOpen && window.nextClose && (
          <div>
            <div className="text-xs mb-1 uppercase tracking-wider" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
              Closes At
            </div>
            <div className="text-lg font-medium" style={{ fontFamily: "var(--font-mono)", color: "#a0a0a0" }}>
              {window.nextClose}
            </div>
          </div>
        )}

        {!isOpen && window.nextOpen && (
          <div>
            <div className="text-xs mb-1 uppercase tracking-wider" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
              Opens At
            </div>
            <div className="text-lg font-medium" style={{ fontFamily: "var(--font-mono)", color: "#44ff88" }}>
              {window.nextOpen}
            </div>
          </div>
        )}
      </div>

      {/* Factors */}
      <div>
        <div className="text-xs mb-3 uppercase tracking-wider" style={{ color: "#606060", fontFamily: "var(--font-display)" }}>
          Active Factors
        </div>
        <div className="flex flex-col gap-2">
          {window.factors.map((factor, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: factor.positive ? "#44ff88" : "#ff4444" }}
              />
              <span className="text-sm font-medium" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)", minWidth: "120px" }}>
                {factor.name}
              </span>
              <div
                className="flex-1 h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${factor.weight}%`,
                    background: factor.positive ? "#44ff8866" : "#ff444466",
                  }}
                />
              </div>
              <span className="text-xs" style={{ color: "#404040", fontFamily: "var(--font-body)", minWidth: "80px", textAlign: "right" }}>
                {factor.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
