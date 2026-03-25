const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555";

export interface PlanetPosition {
  name: string;
  symbol: string;
  sign: string;
  degree: number;
  retrograde: boolean;
  speed: number;
}

export interface MoonPhase {
  phase: string;
  illumination: number;
  emoji: string;
  nextFull?: string;
  nextNew?: string;
}

export interface EphemerisData {
  planets: PlanetPosition[];
  moonPhase: MoonPhase;
  timestamp: string;
  aspectAlerts: AspectAlert[];
}

export interface AspectAlert {
  planet1: string;
  planet2: string;
  aspect: string;
  orb: number;
  applying: boolean;
  type: "harmonious" | "challenging" | "neutral";
  timeToExact?: string;
}

export interface ChartData {
  planets: PlanetPosition[];
  aspects: AspectAlert[];
  ascendant: string;
  midheaven: string;
}

const MOCK_PLANETS: PlanetPosition[] = [
  { name: "Sun", symbol: "☉", sign: "Aries", degree: 14.7, retrograde: false, speed: 0.98 },
  { name: "Moon", symbol: "☽", sign: "Scorpio", degree: 8.3, retrograde: false, speed: 13.2 },
  { name: "Mercury", symbol: "☿", sign: "Aries", degree: 22.1, retrograde: false, speed: 1.8 },
  { name: "Venus", symbol: "♀", sign: "Pisces", degree: 5.6, retrograde: false, speed: 1.2 },
  { name: "Mars", symbol: "♂", sign: "Cancer", degree: 18.9, retrograde: false, speed: 0.6 },
  { name: "Jupiter", symbol: "♃", sign: "Gemini", degree: 3.2, retrograde: false, speed: 0.12 },
  { name: "Saturn", symbol: "♄", sign: "Pisces", degree: 16.8, retrograde: false, speed: 0.05 },
  { name: "Uranus", symbol: "♅", sign: "Taurus", degree: 21.4, retrograde: false, speed: 0.02 },
  { name: "Neptune", symbol: "♆", sign: "Pisces", degree: 29.1, retrograde: false, speed: 0.01 },
  { name: "Pluto", symbol: "♇", sign: "Aquarius", degree: 2.8, retrograde: false, speed: 0.005 },
];

const MOCK_MOON_PHASE: MoonPhase = {
  phase: "Waxing Gibbous",
  illumination: 78,
  emoji: "🌔",
  nextFull: "2026-03-29T02:58:00Z",
  nextNew: "2026-04-12T19:22:00Z",
};

const MOCK_ASPECTS: AspectAlert[] = [
  {
    planet1: "Sun",
    planet2: "Jupiter",
    aspect: "Sextile",
    orb: 1.2,
    applying: true,
    type: "harmonious",
    timeToExact: "14h 32m",
  },
  {
    planet1: "Venus",
    planet2: "Saturn",
    aspect: "Conjunction",
    orb: 0.8,
    applying: false,
    type: "neutral",
    timeToExact: "Separating",
  },
  {
    planet1: "Mars",
    planet2: "Neptune",
    aspect: "Square",
    orb: 2.1,
    applying: true,
    type: "challenging",
    timeToExact: "3d 7h",
  },
];

export async function getCurrentEphemeris(lat = 20.63, lon = -87.08): Promise<EphemerisData> {
  try {
    const res = await fetch(`${API_URL}/now?lat=${lat}&lon=${lon}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    return {
      planets: data.planets || MOCK_PLANETS,
      moonPhase: data.moonPhase || MOCK_MOON_PHASE,
      timestamp: data.timestamp || new Date().toISOString(),
      aspectAlerts: data.aspects || MOCK_ASPECTS,
    };
  } catch {
    return {
      planets: MOCK_PLANETS,
      moonPhase: MOCK_MOON_PHASE,
      timestamp: new Date().toISOString(),
      aspectAlerts: MOCK_ASPECTS,
    };
  }
}

export async function getChart(
  datetime: string,
  lat = 20.63,
  lon = -87.08
): Promise<ChartData> {
  try {
    const res = await fetch(`${API_URL}/chart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ datetime, lat, lon }),
    });
    if (!res.ok) throw new Error("API unavailable");
    return await res.json();
  } catch {
    return {
      planets: MOCK_PLANETS,
      aspects: MOCK_ASPECTS,
      ascendant: "Leo",
      midheaven: "Aries",
    };
  }
}

export function getMoonPhaseEmoji(phase: string): string {
  const phases: Record<string, string> = {
    "New Moon": "🌑",
    "Waxing Crescent": "🌒",
    "First Quarter": "🌓",
    "Waxing Gibbous": "🌔",
    "Full Moon": "🌕",
    "Waning Gibbous": "🌖",
    "Last Quarter": "🌗",
    "Waning Crescent": "🌘",
  };
  return phases[phase] || "🌕";
}
