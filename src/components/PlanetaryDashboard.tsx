"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getPlanetColor, formatDegree } from "@/lib/utils";
import type { EphemerisData, PlanetPosition } from "@/lib/ephemeris";

interface PlanetaryDashboardProps {
  initialData?: EphemerisData;
}

const ASPECT_COLORS = {
  harmonious: "#44ff88",
  challenging: "#ff4444",
  neutral: "#ffaa44",
};

function PlanetCard({ planet, index }: { planet: PlanetPosition; index: number }) {
  const color = getPlanetColor(planet.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative p-4 rounded-xl overflow-hidden"
      style={{
        background: `linear-gradient(135deg, rgba(26,10,46,0.9) 0%, rgba(13,0,21,0.95) 100%)`,
        border: `1px solid ${color}33`,
      }}
    >
      {/* Color accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span
            className="text-2xl"
            style={{ color, textShadow: `0 0 10px ${color}` }}
          >
            {planet.symbol}
          </span>
          <div>
            <div
              className="text-sm font-bold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {planet.name}
            </div>
            {planet.retrograde && (
              <span
                className="text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: "rgba(255,68,68,0.2)",
                  color: "#ff4444",
                  fontFamily: "var(--font-body)",
                  border: "1px solid rgba(255,68,68,0.3)",
                }}
              >
                ℞ Rx
              </span>
            )}
          </div>
        </div>

        {/* Speed indicator */}
        <div className="text-right">
          <div className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-mono)" }}>
            {planet.speed.toFixed(3)}°/d
          </div>
        </div>
      </div>

      {/* Position */}
      <div className="flex items-baseline gap-1">
        <span
          className="text-xl font-bold"
          style={{
            fontFamily: "var(--font-mono)",
            color,
          }}
        >
          {formatDegree(planet.degree)}
        </span>
        <span className="text-sm font-medium" style={{ color: "#a0a0a0", fontFamily: "var(--font-body)" }}>
          {planet.sign}
        </span>
      </div>

      {/* Degree progress bar */}
      <div
        className="mt-3 h-1 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${(planet.degree / 30) * 100}%`,
            background: `linear-gradient(90deg, ${color}44, ${color})`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function PlanetaryDashboard({ initialData }: PlanetaryDashboardProps) {
  const [data, setData] = useState<EphemerisData | null>(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [usingMock, setUsingMock] = useState(false);

  useEffect(() => {
    if (!initialData) {
      fetchData();
    }
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  async function fetchData() {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555";
      const res = await fetch(`${apiUrl}/now?lat=20.63&lon=-87.08`);
      if (!res.ok) throw new Error("API unavailable");
      const json = await res.json();
      setData(json);
      setUsingMock(false);
    } catch {
      // Use mock data
      const { getCurrentEphemeris } = await import("@/lib/ephemeris");
      const mockData = await getCurrentEphemeris();
      setData(mockData);
      setUsingMock(true);
    } finally {
      setLoading(false);
      setLastUpdated(new Date());
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="text-4xl mb-4"
          >
            ☉
          </motion.div>
          <p style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
            Calculating planetary positions...
          </p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3
            className="text-xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            LIVE PLANETARY POSITIONS
          </h3>
          <p className="text-sm mt-1" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
            {usingMock ? (
              <span style={{ color: "#ffaa44" }}>⚠ Demo data — API offline</span>
            ) : (
              <>Lat: 20.63° N · Lon: 87.08° W · Cancún, MX</>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs" style={{ color: "#404040", fontFamily: "var(--font-mono)" }}>
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={fetchData}
            className="text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "#00d4ff",
              fontFamily: "var(--font-body)",
            }}
          >
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* Planet Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {data.planets.map((planet, i) => (
          <PlanetCard key={planet.name} planet={planet} index={i} />
        ))}
      </div>

      {/* Aspect Alerts */}
      {data.aspectAlerts && data.aspectAlerts.length > 0 && (
        <div>
          <h4
            className="text-sm font-bold mb-3 uppercase tracking-wider"
            style={{ color: "#a0a0a0", fontFamily: "var(--font-display)" }}
          >
            Active Aspects
          </h4>
          <div className="flex flex-col gap-2">
            {data.aspectAlerts.map((aspect, i) => {
              const color = ASPECT_COLORS[aspect.type];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between px-4 py-3 rounded-lg"
                  style={{
                    background: `${color}11`,
                    border: `1px solid ${color}33`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: color, boxShadow: `0 0 6px ${color}` }}
                    />
                    <span
                      className="text-sm font-medium text-white"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {aspect.planet1} {aspect.aspect} {aspect.planet2}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded"
                      style={{
                        background: `${color}22`,
                        color,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {aspect.orb.toFixed(1)}° orb
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
                      {aspect.applying ? "Applying" : "Separating"}
                    </div>
                    {aspect.timeToExact && aspect.timeToExact !== "Separating" && (
                      <div className="text-xs font-medium" style={{ color, fontFamily: "var(--font-mono)" }}>
                        {aspect.timeToExact}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
