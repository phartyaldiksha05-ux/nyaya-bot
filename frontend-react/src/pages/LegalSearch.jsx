import { useState } from "react";
import bnsData from "../data/bns_sections.json";
import bnssData from "../data/bnss_sections.json";
import bsaData from "../data/bsa_sections.json";

const searchLegal = (query, data, source) => {
  query = query.toLowerCase();
  const results = [];
  for (const chapter of data.chapters || []) {
    for (const section of chapter.sections || []) {
      const keywords = (section.keywords || []).map((k) => k.toLowerCase());
      const title = (section.title || "").toLowerCase();
      const description = (section.description || "").toLowerCase();
      if (
        keywords.some((k) => k.includes(query)) ||
        title.includes(query) ||
        description.includes(query)
      ) {
        results.push({ source, ...section });
      }
    }
  }
  return results;
};

const SOURCE_COLORS = {
  "BNS 2023":  { bg: "rgba(234,88,12,0.15)",  border: "rgba(234,88,12,0.4)",  text: "#f97316" },
  "BNSS 2023": { bg: "rgba(59,130,246,0.15)", border: "rgba(59,130,246,0.4)", text: "#60a5fa" },
  "BSA 2023":  { bg: "rgba(34,197,94,0.15)",  border: "rgba(34,197,94,0.4)",  text: "#4ade80" },
};

function LegalSearch({ language }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const quickTopics = [
    { en: "FIR", hi: "FIR" },
    { en: "Bail", hi: "जमानत" },
    { en: "Arrest", hi: "गिरफ्तारी" },
    { en: "Theft", hi: "चोरी" },
    { en: "Murder", hi: "हत्या" },
    { en: "Evidence", hi: "सबूत" },
    { en: "Rape", hi: "बलात्कार" },
    { en: "Dowry", hi: "दहेज" },
  ];

  const handleSearch = (q = query) => {
    if (!q.trim()) return;
    const all = [
      ...searchLegal(q, bnsData, "BNS 2023"),
      ...searchLegal(q, bnssData, "BNSS 2023"),
      ...searchLegal(q, bsaData, "BSA 2023"),
    ];
    setResults(all);
    setSearched(true);
  };

  return (
    <>
      <style>{`
        .search-page { color: #fff; }
        .page-header { margin-bottom: 28px; }
        .search-box-wrap {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(234,88,12,0.3);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 24px;
        }
        .search-box-wrap:focus-within { border-color: #ea580c; }
        .s-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: #fff;
          font-size: 15px;
          padding: 13px 18px;
          flex: 1;
          outline: none;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .s-input:focus { border-color: #ea580c; }
        .s-input::placeholder { color: #4b5563; }
        .s-btn-primary {
          background: linear-gradient(135deg, #ea580c, #f97316);
          border: none; border-radius: 12px;
          color: #fff; font-weight: 700; font-size: 14px;
          padding: 13px 24px; cursor: pointer; font-family: inherit;
          transition: all 0.2s;
        }
        .s-btn-primary:hover { filter: brightness(1.1); transform: translateY(-1px); }
        .s-btn-secondary {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; color: #9ca3af;
          font-weight: 600; font-size: 14px;
          padding: 13px 20px; cursor: pointer; font-family: inherit;
          transition: all 0.2s;
        }
        .s-btn-secondary:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .topic-pill {
          background: rgba(234,88,12,0.08);
          border: 1px solid rgba(234,88,12,0.2);
          color: #fb923c; border-radius: 999px;
          padding: 5px 14px; font-size: 13px;
          cursor: pointer; transition: all 0.2s;
        }
        .topic-pill:hover { background: rgba(234,88,12,0.2); border-color: #ea580c; color: #fff; }
        .result-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 22px;
          margin-bottom: 16px;
          border-left: 3px solid #ea580c;
          transition: all 0.2s;
        }
        .result-card:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(234,88,12,0.4);
          transform: translateX(4px);
        }
        .info-box {
          border-radius: 10px; padding: 12px 14px; margin-top: 10px; font-size: 13px;
        }
      `}</style>

      <div className="search-page">
        <div className="page-header">
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            🔍 {language === "English" ? "Legal Search" : "कानूनी खोज"}
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            {language === "English"
              ? "Search across BNS 2023, BNSS 2023 and BSA 2023"
              : "BNS 2023, BNSS 2023 और BSA 2023 में खोजें"}
          </p>
        </div>

        <div className="search-box-wrap">
          <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
            <input
              className="s-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder={language === "English" ? "e.g. theft, murder, FIR, bail..." : "जैसे: चोरी, हत्या, FIR, जमानत..."}
            />
            <button className="s-btn-primary" onClick={() => handleSearch()}>
              {language === "English" ? "Search" : "खोजें"}
            </button>
            <button className="s-btn-secondary" onClick={() => { setQuery(""); setResults([]); setSearched(false); }}>
              {language === "English" ? "Clear" : "साफ"}
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {quickTopics.map((t) => (
              <button key={t.en} className="topic-pill"
                onClick={() => { setQuery(t.en); handleSearch(t.en); }}>
                {language === "English" ? t.en : t.hi}
              </button>
            ))}
          </div>
        </div>

        {searched && results.length === 0 && (
          <div style={{ background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.25)", borderRadius: 14, padding: "20px", textAlign: "center", color: "#fbbf24" }}>
            {language === "English" ? "No results found. Try different keywords!" : "कोई परिणाम नहीं मिला। अलग कीवर्ड आज़माएं!"}
          </div>
        )}

        {results.length > 0 && (
          <div>
            <p style={{ color: "#6b7280", marginBottom: 16, fontSize: 14 }}>
              {language === "English" ? `Found ${results.length} result(s)` : `${results.length} परिणाम मिले`}
            </p>
            {results.map((r, i) => {
              const sc = SOURCE_COLORS[r.source] || SOURCE_COLORS["BNS 2023"];
              return (
                <div key={i} className="result-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{ background: sc.bg, border: `1px solid ${sc.border}`, color: sc.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 999 }}>
                      {r.source}
                    </span>
                    <span style={{ color: "#6b7280", fontSize: 13 }}>Section {r.section_number}</span>
                  </div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{r.title}</h3>
                  <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, marginBottom: 8 }}>{r.description}</p>

                  {r.punishment && r.punishment !== "N/A" && (
                    <div className="info-box" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}>
                      <strong>⚖️ Punishment: </strong>{r.punishment}
                    </div>
                  )}
                  {r.procedure && r.procedure.length > 0 && (
                    <div className="info-box" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", color: "#93c5fd" }}>
                      <p style={{ fontWeight: 700, marginBottom: 6 }}>📋 Procedure:</p>
                      {r.procedure.map((step, j) => <p key={j} style={{ fontSize: 13 }}>• {step}</p>)}
                    </div>
                  )}
                  {r.important_rights && r.important_rights.length > 0 && (
                    <div className="info-box" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", color: "#86efac" }}>
                      <p style={{ fontWeight: 700, marginBottom: 6 }}>🛡️ Your Rights:</p>
                      {r.important_rights.map((right, j) => <p key={j} style={{ fontSize: 13 }}>✅ {right}</p>)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default LegalSearch;
