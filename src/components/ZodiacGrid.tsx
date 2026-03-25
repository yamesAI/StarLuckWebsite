"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ZODIAC_SIGNS, ELEMENT_COLORS } from "@/lib/utils";

interface ZodiacGridProps {
  onSelect?: (sign: string) => void;
  selectedSign?: string;
}

export default function ZodiacGrid({ onSelect, selectedSign }: ZodiacGridProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {ZODIAC_SIGNS.map((sign, i) => {
          const isSelected = selectedSign === sign.name;
          const isHovered = hovered === sign.name;
          const elementColor = ELEMENT_COLORS[sign.element];

          return (
            <motion.button
              key={sign.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect?.(sign.name)}
              onMouseEnter={() => setHovered(sign.name)}
              onMouseLeave={() => setHovered(null)}
              className="relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200"
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, ${elementColor}22 0%, rgba(255,215,0,0.15) 100%)`
                  : isHovered
                  ? "rgba(255,215,0,0.08)"
                  : "rgba(26,10,46,0.7)",
                border: isSelected
                  ? `2px solid ${elementColor}`
                  : isHovered
                  ? "2px solid rgba(255,215,0,0.6)"
                  : "2px solid rgba(255,215,0,0.1)",
                boxShadow: isSelected
                  ? `0 0 20px ${elementColor}44, 0 0 40px ${elementColor}22`
                  : isHovered
                  ? "0 0 15px rgba(255,215,0,0.3)"
                  : "none",
              }}
            >
              {/* Selected checkmark */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: elementColor }}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              )}

              {/* Emoji */}
              <span className="text-2xl sm:text-3xl mb-1" role="img" aria-label={sign.name}>
                {sign.emoji}
              </span>

              {/* Symbol */}
              <span
                className="text-lg font-bold"
                style={{
                  color: isSelected ? elementColor : isHovered ? "#ffd700" : "#a0a0a0",
                  fontFamily: "var(--font-display)",
                }}
              >
                {sign.symbol}
              </span>

              {/* Name */}
              <span
                className="text-xs font-medium mt-1"
                style={{
                  color: isSelected ? "#ffffff" : isHovered ? "#ffffff" : "#606060",
                  fontFamily: "var(--font-body)",
                }}
              >
                {sign.name}
              </span>

              {/* Dates on hover */}
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs mt-1 text-center"
                  style={{ color: "#a0a0a0", fontFamily: "var(--font-body)", fontSize: "0.6rem" }}
                >
                  {sign.dates}
                </motion.span>
              )}

              {/* Element indicator */}
              <div
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full"
                style={{
                  background: isSelected || isHovered ? elementColor : "rgba(255,255,255,0.1)",
                  opacity: isSelected || isHovered ? 1 : 0.5,
                }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Element legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {Object.entries(ELEMENT_COLORS).map(([element, color]) => (
          <div key={element} className="flex items-center gap-1.5 text-xs" style={{ color: "#606060", fontFamily: "var(--font-body)" }}>
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: color }}
            />
            {element}
          </div>
        ))}
      </div>
    </div>
  );
}
