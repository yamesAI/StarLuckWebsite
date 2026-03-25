export interface LuckyWindow {
  isOpen: boolean;
  reason: string;
  score: number; // 0-100
  nextOpen?: string;
  nextClose?: string;
  factors: WindowFactor[];
}

export interface WindowFactor {
  name: string;
  positive: boolean;
  weight: number;
  description: string;
}

export interface ZodiacForecast {
  sign: string;
  date: string;
  luckyNumbers: number[];
  luckyColor: string;
  fortuneText: string;
  powerHours: string[];
  avoidHours: string[];
  compatibleSigns: string[];
  planetaryInfluences: string[];
  overallScore: number;
}

const ZODIAC_FORECASTS: Record<string, Omit<ZodiacForecast, "sign" | "date">> = {
  Aries: {
    luckyNumbers: [1, 9, 19, 41, 55],
    luckyColor: "Red",
    fortuneText:
      "Mars, your ruling planet, forms a powerful trine with Jupiter today — igniting your competitive edge. The cosmos favor bold moves and first bets. Venus entering your solar 12th suggests hidden windfalls from unexpected sources. Trust your instincts before 3pm.",
    powerHours: ["6am–8am", "1pm–3pm", "9pm–11pm"],
    avoidHours: ["11am–12pm", "5pm–6pm"],
    compatibleSigns: ["Leo", "Sagittarius", "Gemini"],
    planetaryInfluences: ["Mars trine Jupiter (+)", "Venus in 12th House (hidden luck)"],
    overallScore: 82,
  },
  Taurus: {
    luckyNumbers: [2, 6, 24, 37, 51],
    luckyColor: "Green",
    fortuneText:
      "Venus, your ruler, stations direct in Pisces — a beautiful omen for financial abundance. The Moon's sextile to your natal Sun brings heightened intuition around monetary decisions. Evening hours hold the strongest vibration for games of chance.",
    powerHours: ["7am–9am", "3pm–5pm", "8pm–10pm"],
    avoidHours: ["12pm–2pm", "6pm–7pm"],
    compatibleSigns: ["Virgo", "Capricorn", "Cancer"],
    planetaryInfluences: ["Venus direct in Pisces (+)", "Moon sextile Sun (+)"],
    overallScore: 76,
  },
  Gemini: {
    luckyNumbers: [3, 5, 23, 32, 47],
    luckyColor: "Yellow",
    fortuneText:
      "Mercury's swift movement through Aries supercharges your mental agility and quick-thinking — essential for strategic play. Jupiter in your own sign amplifies every positive alignment. The afternoon window between 2pm and 4pm is especially auspicious for multi-game plays.",
    powerHours: ["8am–10am", "2pm–4pm", "7pm–9pm"],
    avoidHours: ["10am–11am", "4pm–5pm"],
    compatibleSigns: ["Libra", "Aquarius", "Aries"],
    planetaryInfluences: ["Mercury in Aries (speed)", "Jupiter in Gemini (amplify luck)"],
    overallScore: 91,
  },
  Cancer: {
    luckyNumbers: [2, 7, 11, 29, 52],
    luckyColor: "Silver",
    fortuneText:
      "The Moon, your ruling luminary, waxes toward fullness in your sector of shared resources — a powerful symbol of incoming flow. Emotional intuition is at a peak. Trust gut feelings about number selections. Family connections carry lucky energy today.",
    powerHours: ["5am–7am", "5pm–7pm", "10pm–12am"],
    avoidHours: ["9am–10am", "2pm–3pm"],
    compatibleSigns: ["Scorpio", "Pisces", "Taurus"],
    planetaryInfluences: ["Moon waxing (growth)", "Mars in Cancer (drive)"],
    overallScore: 68,
  },
  Leo: {
    luckyNumbers: [1, 10, 19, 41, 64],
    luckyColor: "Gold",
    fortuneText:
      "The Sun blazes through Aries, a fellow fire sign, electrifying your natural luck and charisma. This solar energy harmonizes with your natal ruler, creating a powerful fortune field. High-stakes choices made between noon and 2pm carry the strongest solar charge.",
    powerHours: ["9am–11am", "12pm–2pm", "6pm–8pm"],
    avoidHours: ["8am–9am", "3pm–4pm"],
    compatibleSigns: ["Aries", "Sagittarius", "Libra"],
    planetaryInfluences: ["Sun in Aries trine Leo (fire boost)", "Jupiter sextile Sun (+)"],
    overallScore: 85,
  },
  Virgo: {
    luckyNumbers: [5, 14, 23, 32, 41],
    luckyColor: "Navy",
    fortuneText:
      "Mercury, your ruling planet, moves direct and swiftly — sharpening your analytical abilities to a razor edge. Your pattern-recognition is unmatched today. The Moon in Scorpio deepens your investigative instincts, helping you spot the signal within the noise.",
    powerHours: ["7am–9am", "11am–1pm", "8pm–10pm"],
    avoidHours: ["1pm–2pm", "5pm–6pm"],
    compatibleSigns: ["Taurus", "Capricorn", "Cancer"],
    planetaryInfluences: ["Mercury direct (clarity)", "Moon in Scorpio (depth)"],
    overallScore: 73,
  },
  Libra: {
    luckyNumbers: [6, 15, 24, 33, 51],
    luckyColor: "Pink",
    fortuneText:
      "Venus in dreamy Pisces forms a sublime sextile to your natal Venus, opening channels of grace and good fortune. Balance and beauty are your cosmic allies. Joint ventures and shared luck activities carry double the cosmic charge. Partner plays are favored.",
    powerHours: ["10am–12pm", "4pm–6pm", "9pm–11pm"],
    avoidHours: ["7am–8am", "2pm–3pm"],
    compatibleSigns: ["Gemini", "Aquarius", "Leo"],
    planetaryInfluences: ["Venus sextile Venus (grace)", "Jupiter in 9th (expansion)"],
    overallScore: 79,
  },
  Scorpio: {
    luckyNumbers: [8, 11, 18, 22, 44],
    luckyColor: "Crimson",
    fortuneText:
      "The Moon transits your own sign today, supercharging your magnetic intensity and transformative power. Plutonian depths work in your favor as hidden information rises to the surface. Your psychic antennae are finely tuned — moments of strong conviction are cosmic signals.",
    powerHours: ["6pm–8pm", "10pm–12am", "3am–5am"],
    avoidHours: ["10am–12pm", "2pm–3pm"],
    compatibleSigns: ["Cancer", "Pisces", "Capricorn"],
    planetaryInfluences: ["Moon in Scorpio (power)", "Pluto in Aquarius (transformation)"],
    overallScore: 88,
  },
  Sagittarius: {
    luckyNumbers: [3, 9, 27, 36, 63],
    luckyColor: "Purple",
    fortuneText:
      "Jupiter, your benevolent ruler, expands every opportunity that crosses your path. The philosophical archer hits the bullseye when acting on optimistic impulse. Foreign connections or games with international themes carry special fortune. Expand your usual range today.",
    powerHours: ["8am–10am", "1pm–3pm", "7pm–9pm"],
    avoidHours: ["11am–12pm", "4pm–5pm"],
    compatibleSigns: ["Aries", "Leo", "Aquarius"],
    planetaryInfluences: ["Jupiter in Gemini (opposite boost)", "Sun in Aries (fire trines)"],
    overallScore: 80,
  },
  Capricorn: {
    luckyNumbers: [4, 8, 22, 26, 48],
    luckyColor: "Brown",
    fortuneText:
      "Saturn, your disciplined ruler, forms a favorable alignment with Uranus — blending structured strategy with sudden breakthroughs. Patience is your superpower. The slow build leads to the biggest payoff. Avoid impulsive deviations from your chosen system today.",
    powerHours: ["6am–8am", "2pm–4pm", "9pm–11pm"],
    avoidHours: ["9am–10am", "3pm–4pm"],
    compatibleSigns: ["Taurus", "Virgo", "Scorpio"],
    planetaryInfluences: ["Saturn trine Uranus (breakthrough)", "Moon sextile Saturn (+)"],
    overallScore: 71,
  },
  Aquarius: {
    luckyNumbers: [4, 7, 11, 29, 44],
    luckyColor: "Electric Blue",
    fortuneText:
      "Uranus, your revolutionary ruler, vibrates at peak frequency as Pluto newly enters your sign — a once-in-a-generation shift amplifying your natural genius. Unconventional approaches and left-field selections carry special cosmic blessing. Break the pattern today.",
    powerHours: ["11am–1pm", "4pm–6pm", "11pm–1am"],
    avoidHours: ["7am–8am", "6pm–7pm"],
    compatibleSigns: ["Gemini", "Libra", "Sagittarius"],
    planetaryInfluences: ["Pluto enters Aquarius (transformation)", "Uranus trine Sun (+)"],
    overallScore: 86,
  },
  Pisces: {
    luckyNumbers: [7, 12, 29, 33, 54],
    luckyColor: "Sea Green",
    fortuneText:
      "Neptune and Saturn conjoin in your sign, creating a rare mystical-practical fusion. Your ability to sense patterns beyond logic is extraordinary now. Dreams and intuitive flashes before 10am carry prophetic quality. Venus in Pisces amplifies magnetic attraction to fortune.",
    powerHours: ["5am–7am", "6pm–8pm", "10pm–12am"],
    avoidHours: ["12pm–2pm", "3pm–4pm"],
    compatibleSigns: ["Cancer", "Scorpio", "Taurus"],
    planetaryInfluences: ["Neptune in Pisces (intuition)", "Venus in Pisces (grace)"],
    overallScore: 77,
  },
};

export function getZodiacForecast(sign: string): ZodiacForecast {
  const forecast = ZODIAC_FORECASTS[sign] || ZODIAC_FORECASTS["Aries"];
  return {
    sign,
    date: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    ...forecast,
  };
}

export function calculateLuckyWindow(): LuckyWindow {
  const now = new Date();
  const hour = now.getHours();

  // Simplified electional logic
  const factors: WindowFactor[] = [
    {
      name: "Moon Phase",
      positive: true,
      weight: 30,
      description: "Waxing Gibbous — growth energy strong",
    },
    {
      name: "Jupiter Hour",
      positive: hour >= 6 && hour < 8,
      weight: 25,
      description: "Jupiter rules the dawn hours (6–8am)",
    },
    {
      name: "Sun-Jupiter Sextile",
      positive: true,
      weight: 20,
      description: "Harmonious angle between Sun and Jupiter",
    },
    {
      name: "Mercury Direct",
      positive: true,
      weight: 15,
      description: "Clear communication and swift movement",
    },
    {
      name: "Void of Course Moon",
      positive: false,
      weight: 10,
      description: "Moon briefly void — avoid major commitments",
    },
  ];

  const score = factors.reduce((acc, f) => {
    return acc + (f.positive ? f.weight : -f.weight / 2);
  }, 50);

  const clampedScore = Math.max(0, Math.min(100, score));
  const isOpen = clampedScore >= 65;

  const nextHour = new Date(now);
  nextHour.setHours(now.getHours() + 2, 0, 0, 0);
  const closeHour = new Date(now);
  closeHour.setHours(now.getHours() + 4, 30, 0, 0);

  return {
    isOpen,
    reason: isOpen
      ? "Jupiter-Sun sextile active, Moon waxing"
      : "Moon void of course — wait for clarity",
    score: Math.round(clampedScore),
    nextOpen: isOpen ? undefined : nextHour.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    nextClose: isOpen ? closeHour.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : undefined,
    factors,
  };
}

export function generateLuckyNumbers(sign: string, count = 3): number[] {
  const forecast = getZodiacForecast(sign);
  const numbers: number[] = [];
  const pool = [...forecast.luckyNumbers];

  // Fill remaining from cosmic seed
  const seed = forecast.luckyNumbers[0] * new Date().getDate();
  let n = seed;
  while (numbers.length < count) {
    if (pool.length > 0) {
      numbers.push(pool.shift()!);
    } else {
      n = (n * 1103515245 + 12345) & 0x7fffffff;
      const candidate = (n % 69) + 1;
      if (!numbers.includes(candidate)) numbers.push(candidate);
    }
  }
  return numbers.slice(0, count);
}
