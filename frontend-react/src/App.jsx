import { useState } from "react";
import Navbar from "./components/Navbar";        // ← add /components/
import HeroLanding from "./pages/HeroLanding";   // ← add /pages/
import LegalSearch from "./pages/LegalSearch";
import IPCMapper from "./pages/IPCMapper";
import FIRGuide from "./pages/FIRGuide";
import PoliceLocator from "./pages/PoliceLocator";
import FIRGenerator from "./pages/FIRGenerator";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [language, setLanguage] = useState("English");

  const renderPage = () => {
    switch (activePage) {
      case "home":      return <HeroLanding language={language} setActivePage={setActivePage} />;
      case "search":    return <LegalSearch language={language} />;
      case "mapper":    return <IPCMapper language={language} />;
      case "fir":       return <FIRGuide language={language} />;
      case "police":    return <PoliceLocator language={language} />;
      case "generator": return <FIRGenerator language={language} />;
      default:          return <HeroLanding language={language} setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#0f0f0f", fontFamily: "'Sora', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap" rel="stylesheet" />
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        language={language}
        setLanguage={setLanguage}
      />
      <main className={activePage === "home" ? "" : "container mx-auto px-4 py-8 max-w-5xl"}>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
