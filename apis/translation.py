from deep_translator import GoogleTranslator

def translate_to_hindi(text):
    try:
        result = GoogleTranslator(source='en', target='hi').translate(text)
        return result
    except Exception as e:
        return text  # If translation fails, return original text

def translate_to_english(text):
    try:
        result = GoogleTranslator(source='hi', target='en').translate(text)
        return result
    except Exception as e:
        return text  # If translation fails, return original text

# Hindi UI Labels
HINDI_LABELS = {
    "title": "न्याय-बॉट",
    "subtitle": "आपका AI-आधारित भारतीय कानूनी सहायक",
    "search_tab": "🔍 कानूनी खोज",
    "mapper_tab": "🗺️ IPC ↔ BNS मैपर",
    "fir_tab": "📋 FIR गाइड",
    "search_placeholder": "जैसे: चोरी, हत्या, FIR, जमानत...",
    "search_btn": "🔍 खोजें",
    "clear_btn": "🗑️ साफ करें",
    "punishment": "सजा",
    "procedure": "प्रक्रिया",
    "your_rights": "आपके अधिकार",
    "fir_guide": "FIR दर्ज करने की गाइड",
    "regular_fir": "सामान्य FIR",
    "zero_fir": "जीरो FIR",
    "online_fir": "ऑनलाइन FIR",
    "your_rights_fir": "FIR दर्ज करते समय आपके अधिकार",
    "found_results": "परिणाम मिले",
    "no_results": "कोई परिणाम नहीं मिला। अलग कीवर्ड आज़माएं!",
    "section": "धारा",
    "changes": "बदलाव",
    "find_mapping": "🔍 मैपिंग खोजें",
    "sidebar_sources": "डेटा स्रोत",
    "sidebar_topics": "त्वरित विषय",
    "sidebar_team": "टीम",
    "quick_topics": {
        "FIR": "FIR",
        "Bail": "जमानत",
        "Arrest": "गिरफ्तारी",
        "Theft": "चोरी",
        "Murder": "हत्या",
        "Evidence": "सबूत",
        "Rape": "बलात्कार",
        "Dowry": "दहेज"
    }
}

ENGLISH_LABELS = {
    "title": "NYAYA-BOT",
    "subtitle": "Your AI-Powered Indian Legal Assistant",
    "search_tab": "🔍 Legal Search",
    "mapper_tab": "🗺️ IPC ↔ BNS Mapper",
    "fir_tab": "📋 FIR Guide",
    "search_placeholder": "e.g. theft, murder, FIR, bail, evidence, arrest...",
    "search_btn": "🔍 Search",
    "clear_btn": "🗑️ Clear",
    "punishment": "Punishment",
    "procedure": "Procedure",
    "your_rights": "Your Rights",
    "fir_guide": "FIR Filing Guide",
    "regular_fir": "Regular FIR",
    "zero_fir": "Zero FIR",
    "online_fir": "Online FIR",
    "your_rights_fir": "Your Rights When Filing FIR",
    "found_results": "result(s) found",
    "no_results": "No results found. Try different keywords!",
    "section": "Section",
    "changes": "Changes",
    "find_mapping": "🔍 Find Mapping",
    "sidebar_sources": "Data Sources",
    "sidebar_topics": "Quick Topics",
    "sidebar_team": "Team",
    "quick_topics": {
        "FIR": "FIR",
        "Bail": "Bail",
        "Arrest": "Arrest",
        "Theft": "Theft",
        "Murder": "Murder",
        "Evidence": "Evidence",
        "Rape": "Rape",
        "Dowry": "Dowry"
    }
}

def get_labels(language):
    if language == "हिंदी":
        return HINDI_LABELS
    return ENGLISH_LABELS