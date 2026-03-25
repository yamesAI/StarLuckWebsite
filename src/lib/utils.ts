export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDegree(deg: number): string {
  const d = Math.floor(deg);
  const m = Math.round((deg - d) * 60);
  return `${d}°${m.toString().padStart(2, "0")}`;
}

export function getTimeUntil(dateString: string): string {
  const target = new Date(dateString);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return "Now";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => v.toString().padStart(2, "0")).join(":");
}

export const ZODIAC_SIGNS = [
  { name: "Aries", symbol: "♈", emoji: "🐏", dates: "Mar 21 – Apr 19", element: "Fire" },
  { name: "Taurus", symbol: "♉", emoji: "🐂", dates: "Apr 20 – May 20", element: "Earth" },
  { name: "Gemini", symbol: "♊", emoji: "👯", dates: "May 21 – Jun 20", element: "Air" },
  { name: "Cancer", symbol: "♋", emoji: "🦀", dates: "Jun 21 – Jul 22", element: "Water" },
  { name: "Leo", symbol: "♌", emoji: "🦁", dates: "Jul 23 – Aug 22", element: "Fire" },
  { name: "Virgo", symbol: "♍", emoji: "🌾", dates: "Aug 23 – Sep 22", element: "Earth" },
  { name: "Libra", symbol: "♎", emoji: "⚖️", dates: "Sep 23 – Oct 22", element: "Air" },
  { name: "Scorpio", symbol: "♏", emoji: "🦂", dates: "Oct 23 – Nov 21", element: "Water" },
  { name: "Sagittarius", symbol: "♐", emoji: "🏹", dates: "Nov 22 – Dec 21", element: "Fire" },
  { name: "Capricorn", symbol: "♑", emoji: "🐐", dates: "Dec 22 – Jan 19", element: "Earth" },
  { name: "Aquarius", symbol: "♒", emoji: "🏺", dates: "Jan 20 – Feb 18", element: "Air" },
  { name: "Pisces", symbol: "♓", emoji: "🐟", dates: "Feb 19 – Mar 20", element: "Water" },
];

export const ELEMENT_COLORS: Record<string, string> = {
  Fire: "#ff4444",
  Earth: "#44bb44",
  Air: "#44aaff",
  Water: "#4444ff",
};

export function getPlanetColor(planet: string): string {
  const colors: Record<string, string> = {
    Sun: "#ffd700",
    Moon: "#c8c8ff",
    Mercury: "#aaddff",
    Venus: "#ff88aa",
    Mars: "#ff4444",
    Jupiter: "#ffaa44",
    Saturn: "#aaaaaa",
    Uranus: "#44ffcc",
    Neptune: "#4477ff",
    Pluto: "#aa44ff",
  };
  return colors[planet] || "#ffffff";
}

export function getSignSymbol(sign: string): string {
  const found = ZODIAC_SIGNS.find((z) => z.name === sign);
  return found?.symbol || "★";
}

export function getCurrentZodiacSign(): string {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius";
  return "Pisces";
}
