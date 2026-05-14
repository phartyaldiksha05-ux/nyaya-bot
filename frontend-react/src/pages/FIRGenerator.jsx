import { useState } from "react";

function FIRGenerator({ language }) {
  const [form, setForm] = useState({
    complainant_name: "", complainant_phone: "", complainant_address: "",
    incident_date: "", incident_time: "", incident_location: "",
    offence_type: "Theft", incident_description: "",
    accused_name: "", accused_description: "", witness_name: "",
  });
  const [firDraft, setFirDraft] = useState("");
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  const offenceTypes = ["Theft","Robbery","Murder","Assault","Fraud/Cheating","Domestic Violence","Rape","Dowry Harassment","Kidnapping","Cybercrime","Other"];
  const OFFENCE_SECTIONS = {
    "Theft":"BNS Section 303","Robbery":"BNS Section 309","Murder":"BNS Section 103",
    "Assault":"BNS Section 115","Fraud/Cheating":"BNS Section 318","Domestic Violence":"BNS Section 85",
    "Rape":"BNS Section 63","Dowry Harassment":"BNS Section 80","Kidnapping":"BNS Section 137",
    "Cybercrime":"BNS Section 318 / IT Act","Other":"To be determined"
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleGenerate = () => {
    if (!form.complainant_name || !form.complainant_phone || !form.complainant_address || !form.incident_description) {
      setError(language === "English" ? "Please fill all required fields marked with *" : "कृपया * से चिह्नित सभी आवश्यक फ़ील्ड भरें");
      return;
    }
    setError("");
    const today = new Date().toLocaleDateString("en-IN");
    const now = new Date().toLocaleTimeString("en-IN");
    const section = OFFENCE_SECTIONS[form.offence_type];
    const draft = `================================================================================
                    FIRST INFORMATION REPORT (FIR)
                    (Under Section 173 BNSS 2023)
================================================================================

FIR No.         : _____________ (To be filled by Police)
Date            : ${today}
Time            : ${now}
Police Station  : _____________

================================================================================
                         PART A - COMPLAINANT DETAILS
================================================================================

1. Name         : ${form.complainant_name}
2. Address      : ${form.complainant_address}
3. Contact      : ${form.complainant_phone}

================================================================================
                         PART B - INCIDENT DETAILS
================================================================================

4. Date         : ${form.incident_date}
5. Time         : ${form.incident_time}
6. Place        : ${form.incident_location}
7. Offence      : ${form.offence_type}
8. Section      : ${section}

================================================================================
                      PART C - DESCRIPTION OF INCIDENT
================================================================================

${form.incident_description}

================================================================================
                         PART D - ACCUSED DETAILS
================================================================================

10. Name        : ${form.accused_name || "Unknown"}
11. Description : ${form.accused_description || "Not Available"}

================================================================================
                         PART E - WITNESS DETAILS
================================================================================

12. Witness     : ${form.witness_name || "None"}

================================================================================
                         PART F - DECLARATION
================================================================================

I, ${form.complainant_name}, hereby declare that the information given above is true and correct.

Signature       : _____________
Name            : ${form.complainant_name}
Date            : ${today}

================================================================================
                    YOUR RIGHTS UNDER BNSS 2023
================================================================================

✅ You have the RIGHT to get a FREE copy of this FIR immediately.
✅ Police CANNOT refuse to register this FIR.
✅ If refused, complain to Superintendent of Police.
✅ Emergency Number: 100 | National Emergency: 112

================================================================================`;
    setFirDraft(draft);
    setGenerated(true);
  };

  const handleDownload = () => {
    const blob = new Blob([firDraft], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `FIR_Draft_${form.complainant_name}_${form.incident_date}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, color: "#fff", fontSize: 14, padding: "12px 16px",
    width: "100%", outline: "none", fontFamily: "inherit", transition: "border-color 0.2s",
    boxSizing: "border-box"
  };

  const labelStyle = { color: "#9ca3af", fontSize: 13, marginBottom: 6, display: "block" };
  const sectionTitle = { color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 };

  return (
    <>
      <style>{`
        .fir-gen { color: #fff; }
        .form-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; padding: 24px; margin-bottom: 20px;
        }
        .gen-input:focus { border-color: #ea580c !important; box-shadow: 0 0 0 3px rgba(234,88,12,0.15); }
        .gen-btn {
          width: 100%; background: linear-gradient(135deg, #ea580c, #f97316);
          border: none; border-radius: 14px; color: #fff;
          font-weight: 800; font-size: 16px; padding: 16px;
          cursor: pointer; font-family: inherit; transition: all 0.2s;
          box-shadow: 0 8px 24px rgba(234,88,12,0.35);
        }
        .gen-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }
        .dl-btn {
          background: rgba(34,197,94,0.15); border: 1px solid rgba(34,197,94,0.3);
          border-radius: 10px; color: #4ade80; font-weight: 700; font-size: 14px;
          padding: 10px 20px; cursor: pointer; font-family: inherit; transition: all 0.2s;
        }
        .dl-btn:hover { background: rgba(34,197,94,0.25); }
      `}</style>

      <div className="fir-gen">
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            📄 {language === "English" ? "FIR Draft Generator" : "FIR ड्राफ्ट जनरेटर"}
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            {language === "English" ? "Fill the form to auto-generate your FIR draft" : "FIR ड्राफ्ट बनाने के लिए फॉर्म भरें"}
          </p>
        </div>

        {/* Complainant */}
        <div className="form-card">
          <div style={sectionTitle}>👤 {language === "English" ? "Your Details" : "आपकी जानकारी"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={labelStyle}>{language === "English" ? "Full Name *" : "पूरा नाम *"}</label>
              <input className="gen-input" style={inputStyle} type="text" name="complainant_name" value={form.complainant_name} onChange={handleChange} placeholder="e.g. Rahul Sharma" />
            </div>
            <div>
              <label style={labelStyle}>{language === "English" ? "Phone Number *" : "फ़ोन नंबर *"}</label>
              <input className="gen-input" style={inputStyle} type="text" name="complainant_phone" value={form.complainant_phone} onChange={handleChange} placeholder="9876543210" />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={labelStyle}>{language === "English" ? "Address *" : "पता *"}</label>
              <textarea className="gen-input" style={{ ...inputStyle, resize: "vertical" }} name="complainant_address" value={form.complainant_address} onChange={handleChange} placeholder="123, Main Street, Delhi" rows={2} />
            </div>
          </div>
        </div>

        {/* Incident */}
        <div className="form-card">
          <div style={sectionTitle}>📅 {language === "English" ? "Incident Details" : "घटना की जानकारी"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={labelStyle}>{language === "English" ? "Date *" : "तारीख *"}</label>
              <input className="gen-input" style={inputStyle} type="date" name="incident_date" value={form.incident_date} onChange={handleChange} />
            </div>
            <div>
              <label style={labelStyle}>{language === "English" ? "Time *" : "समय *"}</label>
              <input className="gen-input" style={inputStyle} type="time" name="incident_time" value={form.incident_time} onChange={handleChange} />
            </div>
            <div>
              <label style={labelStyle}>{language === "English" ? "Place *" : "स्थान *"}</label>
              <input className="gen-input" style={inputStyle} type="text" name="incident_location" value={form.incident_location} onChange={handleChange} placeholder="Near Railway Station" />
            </div>
            <div>
              <label style={labelStyle}>{language === "English" ? "Type of Offence *" : "अपराध का प्रकार *"}</label>
              <select className="gen-input" style={{ ...inputStyle, cursor: "pointer" }} name="offence_type" value={form.offence_type} onChange={handleChange}>
                {offenceTypes.map((t) => <option key={t} value={t} style={{ background: "#1a1a1a" }}>{t}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={labelStyle}>{language === "English" ? "Description *" : "विवरण *"}</label>
              <textarea className="gen-input" style={{ ...inputStyle, resize: "vertical" }} name="incident_description" value={form.incident_description} onChange={handleChange} placeholder="Describe what happened in detail..." rows={4} />
            </div>
          </div>
        </div>

        {/* Accused */}
        <div className="form-card">
          <div style={sectionTitle}>🕵️ {language === "English" ? "Accused Details (if known)" : "आरोपी की जानकारी"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={labelStyle}>{language === "English" ? "Name" : "नाम"}</label>
              <input className="gen-input" style={inputStyle} type="text" name="accused_name" value={form.accused_name} onChange={handleChange} placeholder="Unknown" />
            </div>
            <div>
              <label style={labelStyle}>{language === "English" ? "Description" : "विवरण"}</label>
              <input className="gen-input" style={inputStyle} type="text" name="accused_description" value={form.accused_description} onChange={handleChange} placeholder="Male, 30 yrs, black shirt" />
            </div>
          </div>
        </div>

        {/* Witness */}
        <div className="form-card">
          <div style={sectionTitle}>👁️ {language === "English" ? "Witness (if any)" : "गवाह"}</div>
          <input className="gen-input" style={inputStyle} type="text" name="witness_name" value={form.witness_name} onChange={handleChange} placeholder="e.g. Suresh Kumar" />
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 12, padding: "12px 16px", color: "#f87171", fontSize: 14, marginBottom: 16 }}>
            ❌ {error}
          </div>
        )}

        <button className="gen-btn" onClick={handleGenerate}>
          📄 {language === "English" ? "Generate FIR Draft" : "FIR ड्राफ्ट बनाएं"}
        </button>

        {generated && (
          <div className="form-card" style={{ marginTop: 24 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
              <h3 style={{ color: "#4ade80", fontWeight: 700, fontSize: 16 }}>
                ✅ {language === "English" ? "Your FIR Draft" : "आपका FIR ड्राफ्ट"}
              </h3>
              <button className="dl-btn" onClick={handleDownload}>
                ⬇️ {language === "English" ? "Download" : "डाउनलोड"}
              </button>
            </div>
            <textarea
              value={firDraft} readOnly rows={24}
              style={{ ...inputStyle, fontFamily: "monospace", fontSize: 12, resize: "vertical", background: "rgba(0,0,0,0.3)" }}
            />
            <div style={{ background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.25)", borderRadius: 10, padding: "12px 16px", marginTop: 12, color: "#fbbf24", fontSize: 13 }}>
              ⚠️ {language === "English" ? "This is a DRAFT only. Please verify at your nearest police station!" : "यह केवल एक ड्राफ्ट है। कृपया नजदीकी पुलिस स्टेशन में सत्यापित करवाएं!"}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default FIRGenerator;
