import { useState, useEffect } from "react";

import img1 from "../assets/Animation_NB.jpeg";
import img2 from "../assets/Animation02_NB.jpeg";

const SUGGESTED_QUERIES = {
  English: [
    "What are my rights if arrested?",
    "How to file a Zero FIR?",
    "Explain BNS Section 63",
    "What is bail procedure in India?",
    "Tenant rights under Indian law",
    "How to file domestic violence complaint?",
  ],
  हिंदी: [
    "गिरफ्तारी पर मेरे क्या अधिकार हैं?",
    "जीरो FIR कैसे दर्ज करें?",
    "BNS धारा 63 समझाएं",
    "जमानत की प्रक्रिया क्या है?",
    "किरायेदार के अधिकार",
    "घरेलू हिंसा की शिकायत कैसे करें?",
  ],
};

const FEATURES = [
  { icon: "🔍", en: "Legal Search", hi: "कानूनी खोज", page: "search", desc: "BNS · BNSS · BSA 2023" },
  { icon: "🗺️", en: "IPC → BNS", hi: "IPC → BNS", page: "mapper", desc: "Section Mapper" },
  { icon: "📋", en: "FIR Guide", hi: "FIR गाइड", page: "fir", desc: "Step-by-step" },
  { icon: "🚔", en: "Police Locator", hi: "पुलिस लोकेटर", page: "police", desc: "Find nearest station" },
  { icon: "📄", en: "FIR Generator", hi: "FIR जनरेटर", page: "generator", desc: "Auto-draft FIR" },
];

const STATS = [
  { value: "3", label: "Legal Acts", sub: "BNS · BNSS · BSA" },
  { value: "500+", label: "Sections", sub: "Searchable" },
  { value: "9", label: "Cities", sub: "Police Locator" },
  { value: "Free", label: "Forever", sub: "No login needed" },
];

// Simple SVG Mascot - Indian lady justice figure


function JusticeMascot() {
  const [imgIndex, setImgIndex] = useState(0);
  const images = [img1, img2];

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: 200, position: "relative" }}>
      <img
        src={images[imgIndex]}
        alt="Nyaya Bot Mascot"
        style={{
          width: "100%",
          borderRadius: "20px",
          objectFit: "contain",
          transition: "opacity 0.5s ease",
        }}
      />
    </div>
  );
}

export default function HeroLanding({ language, setActivePage }) {
  const [chatInput, setChatInput] = useState("");
  const [typeIdx, setTypeIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  const phrases = language === "English"
    ? ["Know your legal rights.", "File FIR with confidence.", "Understand new Indian laws.", "Get instant legal guidance."]
    : ["अपने कानूनी अधिकार जानें।", "FIR आसानी से दर्ज करें।", "नए भारतीय कानून समझें।", "तुरंत कानूनी मार्गदर्शन पाएं।"];

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    const phrase = phrases[typeIdx % phrases.length];
    let timeout;
    if (!isDeleting && displayText.length < phrase.length) {
      timeout = setTimeout(() => setDisplayText(phrase.slice(0, displayText.length + 1)), 60);
    } else if (!isDeleting && displayText.length === phrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 30);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTypeIdx((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typeIdx, phrases]);

  const handleChatSubmit = (q) => {
    const query = q || chatInput;
    if (!query.trim()) return;
    setActivePage("search");
  };

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform: translateY(24px); }
          to   { opacity:1; transform: translateY(0); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-12px); }
        }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(234,88,12,0.4); }
          70%  { box-shadow: 0 0 0 16px rgba(234,88,12,0); }
          100% { box-shadow: 0 0 0 0 rgba(234,88,12,0); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .anim-1 { animation: fadeUp 0.6s ease both; animation-delay: 0.1s; }
        .anim-2 { animation: fadeUp 0.6s ease both; animation-delay: 0.25s; }
        .anim-3 { animation: fadeUp 0.6s ease both; animation-delay: 0.4s; }
        .anim-4 { animation: fadeUp 0.6s ease both; animation-delay: 0.55s; }
        .anim-5 { animation: fadeUp 0.6s ease both; animation-delay: 0.7s; }
        .mascot-float { animation: float 4s ease-in-out infinite; }
        .hero-gradient {
          background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(234,88,12,0.12) 0%, transparent 70%),
                      radial-gradient(ellipse 50% 50% at 20% 80%, rgba(249,115,22,0.07) 0%, transparent 60%),
                      #0f0f0f;
        }
        .orange-shimmer {
          background: linear-gradient(90deg, #ea580c, #f97316, #fed7aa, #f97316, #ea580c);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
        .chat-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 20px;
        }
        .chat-input-wrap {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(234,88,12,0.3);
          border-radius: 14px;
          transition: border-color 0.2s;
        }
        .chat-input-wrap:focus-within {
          border-color: #ea580c;
          box-shadow: 0 0 0 3px rgba(234,88,12,0.15);
        }
        .chat-input {
          background: transparent;
          border: none;
          outline: none;
          color: #fff;
          width: 100%;
          font-size: 15px;
          padding: 14px 16px;
          font-family: inherit;
        }
        .chat-input::placeholder { color: #4b5563; }
        .send-btn {
          background: linear-gradient(135deg, #ea580c, #f97316);
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          margin: 6px;
          transition: all 0.2s;
          animation: pulse-ring 2s infinite;
        }
        .send-btn:hover { transform: scale(1.04); filter: brightness(1.1); }
        .suggestion-pill {
          background: rgba(234,88,12,0.08);
          border: 1px solid rgba(234,88,12,0.25);
          color: #fb923c;
          border-radius: 999px;
          padding: 6px 16px;
          font-size: 12.5px;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .suggestion-pill:hover {
          background: rgba(234,88,12,0.2);
          border-color: #ea580c;
          color: #fff;
        }
        .feature-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.25s;
          text-align: center;
        }
        .feature-card:hover {
          background: rgba(234,88,12,0.1);
          border-color: rgba(234,88,12,0.4);
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(234,88,12,0.15);
        }
        .stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 20px;
          text-align: center;
        }
        .grid-bg {
          background-image: linear-gradient(rgba(234,88,12,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(234,88,12,0.04) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(234,88,12,0.3), transparent);
        }
        .cursor-blink::after {
          content: '|';
          color: #ea580c;
          animation: blink 1s infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(234,88,12,0.12);
          border: 1px solid rgba(234,88,12,0.3);
          border-radius: 999px;
          padding: 5px 14px;
          font-size: 12px;
          color: #fb923c;
          font-weight: 600;
        }
        .dot-pulse {
          width: 6px; height: 6px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse-ring 1.5s infinite;
        }
      `}</style>

      <div className="hero-gradient grid-bg min-h-screen" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.4s" }}>

        {/* ─── HERO SECTION ─── */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 40, alignItems: "center" }}>

            {/* Left Column */}
            <div>
              {/* Badge */}
              <div className="badge-pill anim-1" style={{ marginBottom: 24 }}>
                <span className="dot-pulse"></span>
                {language === "English" ? "India's AI-Powered Legal Assistant" : "भारत का AI कानूनी सहायक"}
              </div>

              {/* Hero Title */}
              <h1 className="anim-2" style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800, lineHeight: 1.1, color: "#fff", marginBottom: 16 }}>
                {language === "English" ? (
                  <>न्याय-<span className="orange-shimmer">BOT</span><br />
                  <span style={{ fontSize: "0.65em", color: "#d1d5db", fontWeight: 600 }}>
                    Your Right. Your Law. Your Bot.
                  </span></>
                ) : (
                  <>न्याय-<span className="orange-shimmer">बॉट</span><br />
                  <span style={{ fontSize: "0.65em", color: "#d1d5db", fontWeight: 600 }}>
                    आपका अधिकार। आपका कानून।
                  </span></>
                )}
              </h1>

              {/* Typewriter */}
              <p className="cursor-blink anim-3" style={{ fontSize: 20, color: "#f97316", fontWeight: 600, marginBottom: 32, minHeight: 32 }}>
                {displayText}
              </p>

              {/* Feature pills row */}
              <div className="anim-3" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 40 }}>
                {[
                  { en: "💬 Ask Legal Query", hi: "💬 कानूनी सवाल पूछें" },
                  { en: "🌐 Hindi & English", hi: "🌐 हिंदी और अंग्रेजी" },
                  { en: "📄 Draft FIR", hi: "📄 FIR ड्राफ्ट" },
                  { en: "🆓 100% Free", hi: "🆓 बिल्कुल मुफ्त" },
                ].map((p, i) => (
                  <span key={i} style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 999,
                    padding: "6px 16px",
                    fontSize: 13,
                    color: "#d1d5db"
                  }}>
                    {language === "English" ? p.en : p.hi}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="anim-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  onClick={() => setActivePage("search")}
                  style={{
                    background: "linear-gradient(135deg, #ea580c, #f97316)",
                    color: "#fff", border: "none", borderRadius: 12,
                    padding: "14px 28px", fontWeight: 700, fontSize: 15,
                    cursor: "pointer", fontFamily: "inherit",
                    boxShadow: "0 8px 24px rgba(234,88,12,0.4)",
                    transition: "all 0.2s"
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  🔍 {language === "English" ? "Search Laws" : "कानून खोजें"}
                </button>
                <button
                  onClick={() => setActivePage("generator")}
                  style={{
                    background: "transparent",
                    color: "#fb923c",
                    border: "1.5px solid rgba(234,88,12,0.5)",
                    borderRadius: 12,
                    padding: "14px 28px", fontWeight: 700, fontSize: 15,
                    cursor: "pointer", fontFamily: "inherit",
                    transition: "all 0.2s"
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = "rgba(234,88,12,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  📄 {language === "English" ? "Draft FIR" : "FIR बनाएं"}
                </button>
              </div>
            </div>

            {/* Right Column — Mascot */}
            <div className="mascot-float anim-2" style={{ width: 180, flexShrink: 0, display: "none" }} id="mascot-col">
              <JusticeMascot />
            </div>
          </div>
        </div>

        {/* Show mascot on larger screens via CSS */}
        <style>{`
          @media(min-width:768px) { #mascot-col { display:block !important; } }
        `}</style>

        {/* ─── AI CHAT SECTION ─── */}
        <div style={{ maxWidth: 860, margin: "0 auto 60px", padding: "0 24px" }}>
          <div className="chat-card anim-4" style={{ padding: "28px 28px 20px" }}>
            {/* Chat header */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36,
                background: "linear-gradient(135deg, #ea580c, #f97316)",
                borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
              }}>⚖️</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                  {language === "English" ? "Hello! How can I help you today?" : "नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूं?"}
                </div>
                <div style={{ color: "#6b7280", fontSize: 12 }}>
                  {language === "English" ? "Ask me anything about Indian law" : "भारतीय कानून के बारे में कुछ भी पूछें"}
                </div>
              </div>
              <div className="dot-pulse" style={{ marginLeft: "auto" }}></div>
            </div>

            {/* Input */}
            <div className="chat-input-wrap" style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
              <input
                className="chat-input"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleChatSubmit()}
                placeholder={language === "English" ? "Ask your legal question..." : "अपना कानूनी सवाल पूछें..."}
              />
              <button className="send-btn" onClick={() => handleChatSubmit()}>
                {language === "English" ? "Ask →" : "पूछें →"}
              </button>
            </div>

            {/* Suggestion pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SUGGESTED_QUERIES[language === "English" ? "English" : "हिंदी"].map((q, i) => (
                <button
                  key={i}
                  className="suggestion-pill"
                  onClick={() => { setChatInput(q); handleChatSubmit(q); }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ─── DIVIDER ─── */}
        <div className="divider-line" style={{ margin: "0 40px 60px" }} />

        {/* ─── FEATURES GRID ─── */}
        <div style={{ maxWidth: 1100, margin: "0 auto 60px", padding: "0 24px" }}>
          <div className="anim-4" style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
              {language === "English" ? "Everything you need" : "सब कुछ एक जगह"}
            </h2>
            <p style={{ color: "#6b7280", fontSize: 15 }}>
              {language === "English"
                ? "5 powerful tools to navigate Indian law"
                : "भारतीय कानून समझने के 5 शक्तिशाली टूल"}
            </p>
          </div>
          <div className="anim-5" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {FEATURES.map((f) => (
              <div key={f.page} className="feature-card" onClick={() => setActivePage(f.page)}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                  {language === "English" ? f.en : f.hi}
                </div>
                <div style={{ color: "#6b7280", fontSize: 12 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── STATS ─── */}
        <div style={{ maxWidth: 900, margin: "0 auto 60px", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
            {STATS.map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ color: "#f97316", fontSize: 32, fontWeight: 800 }}>{s.value}</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{s.label}</div>
                <div style={{ color: "#4b5563", fontSize: 12 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── EMERGENCY BANNER ─── */}
        <div style={{ maxWidth: 900, margin: "0 auto 60px", padding: "0 24px" }}>
          <div style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: 16, padding: "20px 28px",
            display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16
          }}>
            <div style={{ color: "#f87171", fontWeight: 700, fontSize: 16 }}>
              🚨 {language === "English" ? "Emergency Numbers" : "आपातकालीन नंबर"}
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[["🚔","Police","100"],["🚒","Fire","101"],["🚑","Ambulance","102"],["📞","National","112"]].map(([icon,label,num]) => (
                <div key={num} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18 }}>{icon}</div>
                  <div style={{ color: "#9ca3af", fontSize: 11 }}>{label}</div>
                  <div style={{ color: "#f87171", fontWeight: 800, fontSize: 18 }}>{num}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── FOOTER ─── */}
        <div className="divider-line" style={{ margin: "0 40px" }} />
        <div style={{ textAlign: "center", padding: "24px", color: "#374151", fontSize: 13 }}>
          {language === "English"
            ? "⚖️ NYAYA-BOT · AI Legal Assistant · For informational purposes only. Not legal advice."
            : "⚖️ न्याय-बॉट · AI कानूनी सहायक · केवल जानकारी के लिए। कानूनी सलाह नहीं।"}
        </div>
      </div>
    </>
  );
}
