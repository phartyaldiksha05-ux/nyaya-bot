import { useState } from "react";

function Navbar({ activePage, setActivePage, language, setLanguage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "home",      label: "Home",           hindi: "होम",            icon: "🏠" },
    { id: "search",    label: "Legal Search",   hindi: "कानूनी खोज",     icon: "🔍" },
    { id: "mapper",    label: "IPC ↔ BNS",      hindi: "IPC ↔ BNS",      icon: "🗺️" },
    { id: "fir",       label: "FIR Guide",      hindi: "FIR गाइड",       icon: "📋" },
    { id: "police",    label: "Police Locator", hindi: "पुलिस लोकेटर",   icon: "🚔" },
    { id: "generator", label: "FIR Generator",  hindi: "FIR जनरेटर",     icon: "📄" },
  ];

  return (
    <>
      <style>{`
        .navbar-glass {
          background: rgba(15, 15, 15, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(234, 88, 12, 0.2);
        }
        .nav-item {
          position: relative;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .nav-item:hover { color: #fff; background: rgba(234,88,12,0.1); }
        .nav-item.active {
          color: #ea580c;
          background: rgba(234,88,12,0.15);
          border: 1px solid rgba(234,88,12,0.3);
        }
        .logo-glow { text-shadow: 0 0 20px rgba(234,88,12,0.6); }
        .lang-pill {
          display: flex;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 999px;
          padding: 3px;
        }
        .lang-btn {
          padding: 4px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          color: #9ca3af;
          border: none;
          background: transparent;
        }
        .lang-btn.active {
          background: #ea580c;
          color: #fff;
        }
        .emergency-badge {
          background: rgba(239,68,68,0.15);
          border: 1px solid rgba(239,68,68,0.3);
          color: #f87171;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 999px;
          letter-spacing: 0.5px;
        }
      `}</style>

      <nav className="navbar-glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer shrink-0"
            onClick={() => setActivePage("home")}
          >
            <div style={{
              width: 38, height: 38,
              background: "linear-gradient(135deg, #ea580c, #f97316)",
              borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, boxShadow: "0 4px 15px rgba(234,88,12,0.4)"
            }}>⚖️</div>
            <div>
              <div className="logo-glow" style={{ color: "#fff", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>
                {language === "English" ? "NYAYA-BOT" : "न्याय-बॉट"}
              </div>
              <div style={{ color: "#6b7280", fontSize: 10, marginTop: 2 }}>
                {language === "English" ? "AI Legal Assistant" : "AI कानूनी सहायक"}
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`nav-item ${activePage === item.id ? "active" : ""}`}
              >
                <span className="mr-1">{item.icon}</span>
                {language === "English" ? item.label : item.hindi}
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="emergency-badge hidden sm:block">📞 112</span>
            <div className="lang-pill">
              <button
                className={`lang-btn ${language === "English" ? "active" : ""}`}
                onClick={() => setLanguage("English")}
              >EN</button>
              <button
                className={`lang-btn ${language === "हिंदी" ? "active" : ""}`}
                onClick={() => setLanguage("हिंदी")}
              >हि</button>
            </div>
            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{ background: "#111", borderTop: "1px solid rgba(234,88,12,0.2)", padding: "12px 16px" }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActivePage(item.id); setMobileOpen(false); }}
                className={`nav-item w-full text-left mb-1 ${activePage === item.id ? "active" : ""}`}
                style={{ display: "block" }}
              >
                {item.icon} {language === "English" ? item.label : item.hindi}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
