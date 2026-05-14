import { useState } from "react";

function FIRGuide({ language }) {
  const [activeType, setActiveType] = useState("regular");

  const firTypes = [
    { id: "regular", label: "Regular FIR", hindi: "सामान्य FIR" },
    { id: "zero",    label: "Zero FIR",    hindi: "जीरो FIR" },
    { id: "online",  label: "Online FIR",  hindi: "ऑनलाइन FIR" },
  ];

  const regularSteps = [
    { en: "Visit your nearest police station", hi: "नजदीकी पुलिस स्टेशन जाएं" },
    { en: "Meet the Station House Officer (SHO)", hi: "SHO से मिलें" },
    { en: "Give information about the offence verbally or in writing", hi: "अपराध की जानकारी दें" },
    { en: "Police MUST register FIR for cognizable offences", hi: "पुलिस को FIR दर्ज करनी होगी" },
    { en: "Get a FREE copy of FIR — it is your right!", hi: "FIR की मुफ्त कॉपी लें!" },
    { en: "Note down the FIR number for future reference", hi: "FIR नंबर नोट करें" },
  ];

  const zeroSteps = [
    { en: "Go to ANY nearest police station", hi: "किसी भी पुलिस स्टेशन जाएं" },
    { en: "File complaint — they MUST register it as Zero FIR", hi: "शिकायत दर्ज करें" },
    { en: "Zero FIR will be transferred to correct police station", hi: "जीरो FIR सही स्टेशन को भेजी जाएगी" },
    { en: "You will get a copy of Zero FIR", hi: "आपको कॉपी मिलेगी" },
    { en: "Follow up with the correct police station", hi: "फॉलो अप करें" },
  ];

  const onlinePortals = [
    { state: "Uttar Pradesh", url: "https://uppolice.gov.in" },
    { state: "Delhi",         url: "https://delhipolice.gov.in" },
    { state: "Maharashtra",   url: "https://maharashtrapolice.gov.in" },
    { state: "Karnataka",     url: "https://ksp.karnataka.gov.in" },
    { state: "Tamil Nadu",    url: "https://www.tnpolice.gov.in" },
    { state: "Rajasthan",     url: "https://police.rajasthan.gov.in" },
    { state: "Gujarat",       url: "https://gujpolice.nic.in" },
    { state: "Punjab",        url: "https://punjabpolice.gov.in" },
  ];

  const rights = [
    { en: "You have the RIGHT to get a FREE copy of FIR", hi: "आपको FIR की मुफ्त कॉपी पाने का अधिकार है" },
    { en: "Police CANNOT refuse to register FIR", hi: "पुलिस FIR दर्ज करने से मना नहीं कर सकती" },
    { en: "Complain to SP if FIR is refused", hi: "FIR से मना करने पर SP से शिकायत करें" },
    { en: "You can file Zero FIR at any police station", hi: "किसी भी स्टेशन में जीरो FIR दर्ज करें" },
    { en: "FIR copy must be given immediately", hi: "FIR की कॉपी तुरंत दी जानी चाहिए" },
  ];

  return (
    <>
      <style>{`
        .fir-guide { color: #fff; }
        .tab-btn {
          padding: 9px 20px; border-radius: 10px; font-size: 14px;
          font-weight: 600; cursor: pointer; font-family: inherit;
          transition: all 0.2s; border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04); color: #9ca3af;
        }
        .tab-btn.active {
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: #fff; border-color: #ea580c;
          box-shadow: 0 4px 14px rgba(234,88,12,0.35);
        }
        .tab-btn:hover:not(.active) { background: rgba(234,88,12,0.1); color: #fff; }
        .guide-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 24px; margin-bottom: 20px;
        }
        .step-num {
          width: 30px; height: 30px; border-radius: 50%;
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: #fff; font-size: 13px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; box-shadow: 0 4px 10px rgba(234,88,12,0.3);
        }
        .rights-item {
          display: flex; align-items: flex-start; gap: 10;
          background: rgba(34,197,94,0.06); border: 1px solid rgba(34,197,94,0.2);
          border-radius: 10px; padding: 12px 14px; margin-bottom: 8px;
        }
        .portal-item {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px; padding: 12px 16px; cursor: pointer;
          transition: all 0.2s;
        }
        .portal-item:hover { background: rgba(234,88,12,0.1); border-color: rgba(234,88,12,0.4); }
        .emergency-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px;
        }
        .emergency-item {
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2);
          border-radius: 12px; padding: 16px; text-align: center;
        }
      `}</style>

      <div className="fir-guide">
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            📋 {language === "English" ? "FIR Guide" : "FIR गाइड"}
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            {language === "English" ? "Step-by-step guide to file an FIR in India" : "भारत में FIR दर्ज करने की गाइड"}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
          {firTypes.map((type) => (
            <button key={type.id} className={`tab-btn ${activeType === type.id ? "active" : ""}`}
              onClick={() => setActiveType(type.id)}>
              {language === "English" ? type.label : type.hindi}
            </button>
          ))}
        </div>

        {/* Regular FIR */}
        {activeType === "regular" && (
          <div className="guide-card">
            <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 18, color: "#fff" }}>
              📝 {language === "English" ? "How to File a Regular FIR" : "सामान्य FIR कैसे दर्ज करें"}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {regularSteps.map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div className="step-num">{i + 1}</div>
                  <p style={{ color: "#d1d5db", paddingTop: 5, fontSize: 15 }}>
                    {language === "English" ? step.en : step.hi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Zero FIR */}
        {activeType === "zero" && (
          <div className="guide-card">
            <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, padding: "10px 14px", marginBottom: 18, color: "#93c5fd", fontSize: 13 }}>
              💡 {language === "English" ? "Zero FIR can be filed at ANY police station!" : "जीरो FIR किसी भी पुलिस स्टेशन में दर्ज की जा सकती है!"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {zeroSteps.map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div className="step-num">{i + 1}</div>
                  <p style={{ color: "#d1d5db", paddingTop: 5, fontSize: 15 }}>
                    {language === "English" ? step.en : step.hi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Online FIR */}
        {activeType === "online" && (
          <div className="guide-card">
            <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, padding: "10px 14px", marginBottom: 18, color: "#93c5fd", fontSize: 13 }}>
              💡 {language === "English" ? "Many states allow Online FIR filing!" : "कई राज्य ऑनलाइन FIR की अनुमति देते हैं!"}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
              {onlinePortals.map((portal, i) => (
                <div key={i} className="portal-item" onClick={() => window.open(portal.url, "_blank")}>
                  <p style={{ fontWeight: 600, color: "#fff", fontSize: 14, marginBottom: 2 }}>{portal.state}</p>
                  <p style={{ color: "#f97316", fontSize: 11 }}>🌐 {portal.url}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rights */}
        <div className="guide-card">
          <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 16, color: "#fff" }}>
            🛡️ {language === "English" ? "Your Rights When Filing FIR" : "FIR दर्ज करते समय आपके अधिकार"}
          </h3>
          {rights.map((r, i) => (
            <div key={i} className="rights-item">
              <span style={{ color: "#4ade80", marginTop: 1 }}>✅</span>
              <p style={{ color: "#86efac", fontSize: 14 }}>{language === "English" ? r.en : r.hi}</p>
            </div>
          ))}
        </div>

        {/* Emergency */}
        <div className="emergency-grid">
          {[["🚔","Police","100"],["🚒","Fire","101"],["🚑","Ambulance","102"]].map(([icon,label,num]) => (
            <div key={num} className="emergency-item">
              <div style={{ fontSize: 28, marginBottom: 4 }}>{icon}</div>
              <div style={{ color: "#9ca3af", fontSize: 12 }}>{label}</div>
              <div style={{ color: "#f87171", fontSize: 28, fontWeight: 800 }}>{num}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(234,88,12,0.08)", border: "1px solid rgba(234,88,12,0.25)", borderRadius: 12, padding: 16, textAlign: "center", marginTop: 12 }}>
          <p style={{ color: "#f97316", fontWeight: 700, fontSize: 17 }}>
            📞 {language === "English" ? "National Emergency" : "राष्ट्रीय आपातकाल"}: 112
          </p>
        </div>
      </div>
    </>
  );
}

export default FIRGuide;
