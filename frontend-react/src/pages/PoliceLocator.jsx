import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const CITY_POLICE_STATIONS = {
  moradabad: { lat: 28.8386, lon: 78.7733, stations: [
    { name: "Moradabad Kotwali", lat: 28.8386, lon: 78.7733, phone: "100", address: "Civil Lines, Moradabad" },
    { name: "Civil Lines Police Station", lat: 28.8450, lon: 78.7800, phone: "100", address: "Civil Lines, Moradabad" },
    { name: "Katghar Police Station", lat: 28.8300, lon: 78.7600, phone: "100", address: "Katghar, Moradabad" },
  ]},
  delhi: { lat: 28.6139, lon: 77.2090, stations: [
    { name: "Connaught Place Police Station", lat: 28.6315, lon: 77.2167, phone: "100", address: "Connaught Place, New Delhi" },
    { name: "Karol Bagh Police Station", lat: 28.6514, lon: 77.1907, phone: "100", address: "Karol Bagh, New Delhi" },
    { name: "Lajpat Nagar Police Station", lat: 28.5677, lon: 77.2433, phone: "100", address: "Lajpat Nagar, New Delhi" },
  ]},
  mumbai: { lat: 19.0760, lon: 72.8777, stations: [
    { name: "Colaba Police Station", lat: 18.9067, lon: 72.8147, phone: "100", address: "Colaba, Mumbai" },
    { name: "Dadar Police Station", lat: 19.0178, lon: 72.8478, phone: "100", address: "Dadar, Mumbai" },
    { name: "Andheri Police Station", lat: 19.1197, lon: 72.8468, phone: "100", address: "Andheri, Mumbai" },
  ]},
  lucknow: { lat: 26.8467, lon: 80.9462, stations: [
    { name: "Hazratganj Police Station", lat: 26.8500, lon: 80.9462, phone: "100", address: "Hazratganj, Lucknow" },
    { name: "Gomti Nagar Police Station", lat: 26.8600, lon: 81.0000, phone: "100", address: "Gomti Nagar, Lucknow" },
    { name: "Alambagh Police Station", lat: 26.8200, lon: 80.9000, phone: "100", address: "Alambagh, Lucknow" },
  ]},
  agra: { lat: 27.1767, lon: 78.0081, stations: [
    { name: "Agra Kotwali", lat: 27.1767, lon: 78.0081, phone: "100", address: "Kotwali, Agra" },
    { name: "Taj Ganj Police Station", lat: 27.1724, lon: 78.0421, phone: "100", address: "Taj Ganj, Agra" },
    { name: "Civil Lines Police Station", lat: 27.1900, lon: 78.0100, phone: "100", address: "Civil Lines, Agra" },
  ]},
  bangalore: { lat: 12.9716, lon: 77.5946, stations: [
    { name: "Cubbon Park Police Station", lat: 12.9763, lon: 77.5929, phone: "100", address: "Cubbon Park, Bangalore" },
    { name: "Indiranagar Police Station", lat: 12.9784, lon: 77.6408, phone: "100", address: "Indiranagar, Bangalore" },
    { name: "Koramangala Police Station", lat: 12.9352, lon: 77.6245, phone: "100", address: "Koramangala, Bangalore" },
  ]},
  hyderabad: { lat: 17.3850, lon: 78.4867, stations: [
    { name: "Banjara Hills Police Station", lat: 17.4126, lon: 78.4479, phone: "100", address: "Banjara Hills, Hyderabad" },
    { name: "Jubilee Hills Police Station", lat: 17.4239, lon: 78.4089, phone: "100", address: "Jubilee Hills, Hyderabad" },
    { name: "Secunderabad Police Station", lat: 17.4399, lon: 78.4983, phone: "100", address: "Secunderabad, Hyderabad" },
  ]},
  chennai: { lat: 13.0827, lon: 80.2707, stations: [
    { name: "Anna Nagar Police Station", lat: 13.0850, lon: 80.2101, phone: "100", address: "Anna Nagar, Chennai" },
    { name: "T Nagar Police Station", lat: 13.0418, lon: 80.2341, phone: "100", address: "T Nagar, Chennai" },
    { name: "Egmore Police Station", lat: 13.0732, lon: 80.2609, phone: "100", address: "Egmore, Chennai" },
  ]},
  kolkata: { lat: 22.5726, lon: 88.3639, stations: [
    { name: "Park Street Police Station", lat: 22.5526, lon: 88.3516, phone: "100", address: "Park Street, Kolkata" },
    { name: "Lalbazar Police Station", lat: 22.5726, lon: 88.3639, phone: "100", address: "Lalbazar, Kolkata" },
    { name: "Salt Lake Police Station", lat: 22.5800, lon: 88.4200, phone: "100", address: "Salt Lake, Kolkata" },
  ]},
};

function PoliceLocator({ language }) {
  const [city, setCity] = useState("");
  const [mapData, setMapData] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;
    const key = city.toLowerCase().trim();
    const data = CITY_POLICE_STATIONS[key];
    if (data) { setMapData(data); setError(""); }
    else {
      setMapData(null);
      setError(language === "English"
        ? `No data for "${city}". Try: Delhi, Mumbai, Lucknow, Agra, Bangalore, Hyderabad, Chennai, Kolkata, Moradabad`
        : `"${city}" के लिए डेटा नहीं मिला।`);
    }
  };

  return (
    <>
      <style>{`
        .police-page { color: #fff; }
        .p-input {
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; color: #fff; font-size: 15px;
          padding: 13px 18px; flex: 1; outline: none; font-family: inherit;
          transition: border-color 0.2s;
        }
        .p-input:focus { border-color: #ea580c; }
        .p-input::placeholder { color: #4b5563; }
        .p-btn {
          background: linear-gradient(135deg, #ea580c, #f97316);
          border: none; border-radius: 12px; color: #fff;
          font-weight: 700; font-size: 14px; padding: 13px 24px;
          cursor: pointer; font-family: inherit; transition: all 0.2s;
        }
        .p-btn:hover { filter: brightness(1.1); }
        .city-chip {
          background: rgba(234,88,12,0.08); border: 1px solid rgba(234,88,12,0.2);
          color: #fb923c; border-radius: 999px; padding: 5px 14px;
          font-size: 12px; cursor: pointer; transition: all 0.2s; text-transform: capitalize;
        }
        .city-chip:hover { background: rgba(234,88,12,0.2); border-color: #ea580c; color: #fff; }
        .station-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px; padding: 16px;
          display: flex; align-items: center; gap: 16;
          transition: all 0.2s;
        }
        .station-card:hover { background: rgba(234,88,12,0.07); border-color: rgba(234,88,12,0.3); }
        .map-wrap {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; overflow: hidden; margin-bottom: 20px;
        }
      `}</style>

      <div className="police-page">
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            🚔 {language === "English" ? "Police Station Locator" : "पुलिस स्टेशन लोकेटर"}
          </h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            {language === "English" ? "Find nearest police station to your location" : "अपने नजदीकी पुलिस स्टेशन का पता लगाएं"}
          </p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(234,88,12,0.25)", borderRadius: 16, padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
            <input className="p-input" type="text" value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder={language === "English" ? "e.g. Delhi, Mumbai, Lucknow..." : "जैसे: Delhi, Mumbai, Lucknow..."} />
            <button className="p-btn" onClick={handleSearch}>
              {language === "English" ? "Find" : "खोजें"}
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {Object.keys(CITY_POLICE_STATIONS).map((c) => (
              <button key={c} className="city-chip" onClick={() => setCity(c)}>{c}</button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.25)", borderRadius: 14, padding: 16, color: "#fbbf24", marginBottom: 20 }}>
            {error}
          </div>
        )}

        {mapData && (
          <>
            <p style={{ color: "#9ca3af", marginBottom: 16, fontSize: 14 }}>
              ✅ {language === "English" ? `Found ${mapData.stations.length} stations near` : `${mapData.stations.length} स्टेशन मिले`}{" "}
              <span style={{ color: "#f97316", textTransform: "capitalize", fontWeight: 600 }}>{city}</span>
            </p>
            <div className="map-wrap">
              <div style={{ height: 380 }}>
                <MapContainer center={[mapData.lat, mapData.lon]} zoom={13} style={{ height: "100%", width: "100%" }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap" />
                  {mapData.stations.map((s, i) => (
                    <Marker key={i} position={[s.lat, s.lon]}>
                      <Popup><b>🚔 {s.name}</b><br />📞 {s.phone}<br />📍 {s.address}</Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {mapData.stations.map((s, i) => (
                <div key={i} className="station-card">
                  <div style={{ fontSize: 32, flexShrink: 0 }}>🚔</div>
                  <div>
                    <p style={{ fontWeight: 700, color: "#fff", marginBottom: 2 }}>{s.name}</p>
                    <p style={{ color: "#6b7280", fontSize: 13 }}>📍 {s.address}</p>
                    <p style={{ color: "#f97316", fontSize: 13, fontWeight: 600 }}>📞 {s.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12 }}>
          {[["🚔","Police","100"],["🚒","Fire","101"],["🚑","Ambulance","102"]].map(([icon,label,num]) => (
            <div key={num} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 12, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>{icon}</div>
              <div style={{ color: "#9ca3af", fontSize: 12 }}>{label}</div>
              <div style={{ color: "#f87171", fontSize: 28, fontWeight: 800 }}>{num}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(234,88,12,0.08)", border: "1px solid rgba(234,88,12,0.25)", borderRadius: 12, padding: 16, textAlign: "center", marginTop: 12 }}>
          <p style={{ color: "#f97316", fontWeight: 700, fontSize: 17 }}>📞 National Emergency: 112</p>
        </div>
      </div>
    </>
  );
}

export default PoliceLocator;
