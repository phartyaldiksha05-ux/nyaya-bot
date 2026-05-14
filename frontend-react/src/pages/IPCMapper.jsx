import { useState } from "react";
import mappingData from "../data/ipc_bns_mapping.json";

function IPCMapper({ language }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    const q = query.toLowerCase();
    const found = mappingData.mappings.filter((m) => {
      const keywords = (m.keywords || []).map((k) => k.toLowerCase());
      return (
        keywords.some((k) => k.includes(q)) ||
        m.ipc_title.toLowerCase().includes(q) ||
        m.bns_title.toLowerCase().includes(q) ||
        m.ipc_section.includes(q) ||
        m.bns_section.includes(q)
      );
    });
    setResults(found);
    setSearched(true);
  };

  return (
    <>
      <style>{`
        .mapper-page { color: #fff; }
        .mapper-search-wrap {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(234,88,12,0.25);
          border-radius: 16px; padding: 24px; margin-bottom: 24px;
        }
        .m-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; color: #fff;
          font-size: 15px; padding: 13px 18px; flex: 1;
          outline: none; font-family: inherit; transition: border-color 0.2s;
        }
        .m-input:focus { border-color: #ea580c; }
        .m-input::placeholder { color: #4b5563; }
        .m-btn {
          background: linear-gradient(135deg, #ea580c, #f97316);
          border: none; border-radius: 12px; color: #fff;
          font-weight: 700; font-size: 14px; padding: 13px 24px;
          cursor: pointer; font-family: inherit; transition: all 0.2s;
        }
        .m-btn:hover { filter: brightness(1.1); }
        .mapping-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 22px;
          margin-bottom: 16px; transition: all 0.2s;
        }
        .mapping-card:hover { background: rgba(255,255,255,0.05); border-color: rgba(234,88,12,0.3); }
        .old-box {
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 12px; padding: 16px;
        }
        .new-box {
          background: rgba(34,197,94,0.08);
          border: 1px solid rgba(34,197,94,0.25);
          border-radius: 12px; padding: 16px;
        }
        .arrow-box {
          display: flex; align-items: center; justify-content: center;
          font-size: 24px; color: #f97316;
        }
        .changes-box {
          background: rgba(59,130,246,0.08);
          border: 1px solid rgba(59,130,246,0.2);
          border-radius: 10px; padding: 12px 14px;
          margin-top: 14px; font-size: 13px; color: #93c5fd;
        }
      `}</style>

      <div className="mapper-page">
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            🗺️ {language === "English" ? "IPC ↔ BNS Mapper" : "IPC ↔ BNS मैपर"}
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            {language === "English"
              ? "Find new BNS section for any old IPC section"
              : "पुरानी IPC धारा के लिए नई BNS धारा खोजें"}
          </p>
        </div>

        <div className="mapper-search-wrap">
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              className="m-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder={language === "English" ? "e.g. murder, theft, rape, cheating, 302..." : "जैसे: हत्या, चोरी, बलात्कार..."}
            />
            <button className="m-btn" onClick={handleSearch}>
              {language === "English" ? "Find Mapping" : "मैपिंग खोजें"}
            </button>
          </div>
        </div>

        {searched && results.length === 0 && (
          <div style={{ background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.25)", borderRadius: 14, padding: 20, textAlign: "center", color: "#fbbf24" }}>
            {language === "English" ? "No mapping found. Try different keywords!" : "कोई मैपिंग नहीं मिली।"}
          </div>
        )}

        {results.length > 0 && (
          <div>
            <p style={{ color: "#6b7280", marginBottom: 16, fontSize: 14 }}>
              {language === "English" ? `Found ${results.length} mapping(s)` : `${results.length} मैपिंग मिली`}
            </p>
            {results.map((m, i) => (
              <div key={i} className="mapping-card">
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, alignItems: "center" }}>
                  <div className="old-box">
                    <p style={{ color: "#f87171", fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>OLD · IPC</p>
                    <p style={{ color: "#fca5a5", fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{m.ipc_section}</p>
                    <p style={{ color: "#f87171", fontSize: 13, marginTop: 4 }}>{m.ipc_title}</p>
                  </div>
                  <div className="arrow-box">→</div>
                  <div className="new-box">
                    <p style={{ color: "#4ade80", fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>NEW · BNS</p>
                    <p style={{ color: "#86efac", fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{m.bns_section}</p>
                    <p style={{ color: "#4ade80", fontSize: 13, marginTop: 4 }}>{m.bns_title}</p>
                  </div>
                </div>
                <div className="changes-box">
                  <strong>📝 Changes: </strong>{m.changes}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default IPCMapper;
