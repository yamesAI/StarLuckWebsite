import Link from "next/link";
import EmailCapture from "./EmailCapture";

const FOOTER_LINKS = {
  Product: [
    { label: "Daily Forecast", href: "/forecast" },
    { label: "Timing Dashboard", href: "/dashboard" },
    { label: "Lucky Numbers", href: "/forecast" },
    { label: "Pricing", href: "/pricing" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Disclaimer", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0d0015 0%, #080010 100%)",
        borderTop: "1px solid rgba(255,215,0,0.1)",
      }}
    >
      {/* Newsletter section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <EmailCapture
            title="STAY AHEAD OF THE STARS"
            subtitle="Weekly planetary briefings, retrograde warnings, and exclusive lucky windows — sent every Sunday night."
            buttonText="SUBSCRIBE FREE"
          />
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">⭐</span>
              <div>
                <div
                  className="text-lg font-bold"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  STARLUCK JACKPOT
                </div>
              </div>
            </Link>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "#606060", fontFamily: "var(--font-body)" }}
            >
              The universe has always had a pattern. We&apos;ve built the tools to read it.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {["𝕏", "f", "▶", "📸"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.15)",
                    color: "#606060",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#ffd700";
                    e.currentTarget.style.borderColor = "rgba(255,215,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#606060";
                    e.currentTarget.style.borderColor = "rgba(255,215,0,0.15)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: "#ffd700", fontFamily: "var(--font-display)" }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "#606060", fontFamily: "var(--font-body)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#a0a0a0")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#606060")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs text-center sm:text-left" style={{ color: "#404040", fontFamily: "var(--font-body)" }}>
            © {new Date().getFullYear()} StarLuck Jackpot. All rights reserved.
          </p>
          <p className="text-xs text-center" style={{ color: "#404040", fontFamily: "var(--font-body)", maxWidth: "400px" }}>
            StarLuck Jackpot is for entertainment and informational purposes only. We do not guarantee winning outcomes. Please play responsibly. 18+
          </p>
        </div>
      </div>
    </footer>
  );
}
