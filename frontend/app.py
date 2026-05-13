import streamlit as st
import json
import os
import sys

# Add apis folder to path FIRST
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'apis'))

# Now import from apis folder
from translation import get_labels, translate_to_hindi
from police_locator import get_coordinates, get_nearby_police_stations, create_map
from fir_generator import generate_fir_draft
from streamlit_folium import st_folium


# ─── Page Configuration ───────────────────────────────────────────────────────
st.set_page_config(
    page_title="NYAYA-BOT",
    page_icon="⚖️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# ─── Load Data Files ──────────────────────────────────────────────────────────
DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data')

@st.cache_data
def load_bns():
    with open(os.path.join(DATA_PATH, 'bns_sections.json'), 'r', encoding='utf-8') as f:
        return json.load(f)

@st.cache_data
def load_bnss():
    with open(os.path.join(DATA_PATH, 'bnss_sections.json'), 'r', encoding='utf-8') as f:
        return json.load(f)

@st.cache_data
def load_bsa():
    with open(os.path.join(DATA_PATH, 'bsa_sections.json'), 'r', encoding='utf-8') as f:
        return json.load(f)

@st.cache_data
def load_mapping():
    with open(os.path.join(DATA_PATH, 'ipc_bns_mapping.json'), 'r', encoding='utf-8') as f:
        return json.load(f)

# ─── Search Functions ─────────────────────────────────────────────────────────
def search_legal(query, data, source):
    query = query.lower()
    results = []
    for chapter in data.get('chapters', []):
        for section in chapter.get('sections', []):
            keywords = [k.lower() for k in section.get('keywords', [])]
            title = section.get('title', '').lower()
            description = section.get('description', '').lower()
            if any(query in k for k in keywords) or query in title or query in description:
                results.append({
                    'source': source,
                    'section': section.get('section_number'),
                    'title': section.get('title'),
                    'description': section.get('description'),
                    'punishment': section.get('punishment', 'N/A'),
                    'procedure': section.get('procedure', []),
                    'rights': section.get('important_rights', [])
                })
    return results

def search_ipc_mapping(query):
    mapping = load_mapping()
    query = query.lower()
    results = []
    for m in mapping.get('mappings', []):
        keywords = [k.lower() for k in m.get('keywords', [])]
        if any(query in k for k in keywords) or query in m.get('ipc_title', '').lower():
            results.append(m)
    return results

def search_all(query):
    results = []
    results += search_legal(query, load_bns(), 'BNS 2023')
    results += search_legal(query, load_bnss(), 'BNSS 2023')
    results += search_legal(query, load_bsa(), 'BSA 2023')
    return results

# ─── Custom CSS ───────────────────────────────────────────────────────────────
st.markdown("""
    <style>
    .main { background-color: #f5f5f5; }
    .stApp { font-family: 'Arial', sans-serif; }
    .result-card {
        background-color: white;
        padding: 20px;
        border-radius: 10px;
        border-left: 5px solid #FF6B00;
        margin: 10px 0;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .header-title {
        color: #1a1a2e;
        font-size: 2.5em;
        font-weight: bold;
    }
    .badge {
        background-color: #FF6B00;
        color: white;
        padding: 3px 10px;
        border-radius: 15px;
        font-size: 0.8em;
    }
    </style>
""", unsafe_allow_html=True)

# ─── Sidebar ──────────────────────────────────────────────────────────────────
with st.sidebar:
    st.image("https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg", width=80)
    st.markdown("## ⚖️ NYAYA-BOT")

    # ── Language Toggle ───────────────────────────────────────────────────────
    st.divider()
    language = st.radio(
        "🌐 Language / भाषा",
        ["English", "हिंदी"],
        horizontal=True,
        key="language"
    )
    labels = get_labels(language)
    st.divider()

    # ── Data Sources ──────────────────────────────────────────────────────────
    st.markdown(f"### 📚 {labels['sidebar_sources']}")
    st.success("✅ BNS 2023")
    st.success("✅ BNSS 2023")
    st.success("✅ BSA 2023")
    st.success("✅ IPC ↔ BNS Mapping")
    st.divider()

    # ── Quick Topics ──────────────────────────────────────────────────────────
    st.markdown(f"### 🔍 {labels['sidebar_topics']}")
    quick_topics = ["FIR", "Bail", "Arrest", "Theft", "Murder", "Evidence", "Rape", "Dowry"]
    for topic in quick_topics:
        display = labels['quick_topics'].get(topic, topic)
        if st.button(display, key=f"quick_{topic}"):
            st.session_state.quick_search = topic
    st.divider()

    # ── Team ──────────────────────────────────────────────────────────────────
    st.markdown(f"### 👥 {labels['sidebar_team']}")
    st.markdown("👩‍💻 **Anjali** — Frontend & Data")
    st.markdown("👩‍💻 **Diksha** — Backend & AI")

# ─── Main Header ──────────────────────────────────────────────────────────────
st.markdown(f'<p class="header-title">⚖️ {labels["title"]}</p>', unsafe_allow_html=True)
st.markdown(f"##### *{labels['subtitle']}*")
st.divider()

# ─── Tabs ─────────────────────────────────────────────────────────────────────
tab1, tab2, tab3, tab4, tab5 = st.tabs([labels['search_tab'], labels['mapper_tab'], labels['fir_tab'], "🚔 Police Locator", "📄 FIR Generator"])

# ─── Tab 1: Legal Search ──────────────────────────────────────────────────────
with tab1:
    st.markdown(f"### {labels['search_tab']}")

    default_query = st.session_state.get('quick_search', '')
    query = st.text_input(
        "🔍",
        value=default_query,
        placeholder=labels['search_placeholder'],
        key="main_search"
    )

    col1, col2 = st.columns([1, 4])
    with col1:
        search_btn = st.button(labels['search_btn'], type="primary", use_container_width=True)
    with col2:
        clear_btn = st.button(labels['clear_btn'], use_container_width=True)

    if clear_btn:
        st.session_state.quick_search = ''
        st.rerun()

    if search_btn and query:
        with st.spinner("Searching..." if language == "English" else "खोज रहे हैं..."):
            results = search_all(query)

        if results:
            st.success(f"Found **{len(results)}** {labels['found_results']} for '*{query}*'")
            for r in results:
                title = translate_to_hindi(r['title']) if language == "हिंदी" else r['title']
                description = translate_to_hindi(r['description']) if language == "हिंदी" else r['description']

                st.markdown(f"""
                    <div class="result-card">
                        <span class="badge">{r['source']}</span>
                        <h4>{labels['section']} {r['section']} — {title}</h4>
                        <p>{description}</p>
                    </div>
                """, unsafe_allow_html=True)

                if r['punishment'] != 'N/A':
                    punishment = translate_to_hindi(r['punishment']) if language == "हिंदी" else r['punishment']
                    st.error(f"⚖️ **{labels['punishment']}:** {punishment}")

                if r['procedure']:
                    st.markdown(f"**📋 {labels['procedure']}:**")
                    for step in r['procedure']:
                        s = translate_to_hindi(step) if language == "हिंदी" else step
                        st.markdown(f"- {s}")

                if r['rights']:
                    st.markdown(f"**🛡️ {labels['your_rights']}:**")
                    for right in r['rights']:
                        rr = translate_to_hindi(right) if language == "हिंदी" else right
                        st.info(f"✅ {rr}")

                st.divider()
        else:
            st.warning(labels['no_results'])

# ─── Tab 2: IPC ↔ BNS Mapper ─────────────────────────────────────────────────
with tab2:
    st.markdown(f"### {labels['mapper_tab']}")

    map_query = st.text_input(
        "🔍",
        placeholder="e.g. murder, theft, rape, cheating, dowry...",
        key="map_search"
    )

    if st.button(labels['find_mapping'], type="primary"):
        if map_query:
            with st.spinner("Finding mapping..." if language == "English" else "मैपिंग खोज रहे हैं..."):
                mappings = search_ipc_mapping(map_query)

            if mappings:
                st.success(f"Found **{len(mappings)}** mapping(s)!")
                for m in mappings:
                    col1, col2 = st.columns(2)
                    with col1:
                        st.error(f"**Old IPC {labels['section']} {m['ipc_section']}**\n\n{m['ipc_title']}")
                    with col2:
                        st.success(f"**New BNS {labels['section']} {m['bns_section']}**\n\n{m['bns_title']}")
                    changes = translate_to_hindi(m['changes']) if language == "हिंदी" else m['changes']
                    st.info(f"📝 **{labels['changes']}:** {changes}")
                    st.divider()
            else:
                st.warning(labels['no_results'])

# ─── Tab 3: FIR Guide ─────────────────────────────────────────────────────────
with tab3:
    st.markdown(f"### 📋 {labels['fir_guide']}")

    fir_type = st.selectbox(
        "Select FIR Type" if language == "English" else "FIR प्रकार चुनें",
        [labels['regular_fir'], labels['zero_fir'], labels['online_fir']]
    )

    if fir_type == labels['regular_fir']:
        steps = [
            "Visit your **nearest police station**",
            "Meet the **Station House Officer (SHO)**",
            "Give information about the offence verbally or in writing",
            "Police **must** register FIR for cognizable offences",
            "Get a **free copy of FIR** — it is your right!",
            "Note down the **FIR number** for future reference"
        ]
        for i, step in enumerate(steps, 1):
            s = translate_to_hindi(step) if language == "हिंदी" else step
            st.markdown(f"**Step {i}:** {s}")

    elif fir_type == labels['zero_fir']:
        info = "Zero FIR can be filed at ANY police station regardless of jurisdiction!"
        st.info(f"💡 {translate_to_hindi(info) if language == 'हिंदी' else info}")
        steps = [
            "Go to ANY nearest police station",
            "File complaint — they MUST register it as Zero FIR",
            "Zero FIR will be transferred to correct police station",
            "You will get a copy of Zero FIR",
            "Follow up with the correct police station"
        ]
        for i, step in enumerate(steps, 1):
            s = translate_to_hindi(step) if language == "हिंदी" else step
            st.markdown(f"**Step {i}:** {s}")

    elif fir_type == labels['online_fir']:
        info = "Many states in India now allow Online FIR filing!"
        st.info(f"💡 {translate_to_hindi(info) if language == 'हिंदी' else info}")
        portals = {
            "Uttar Pradesh": "https://uppolice.gov.in",
            "Delhi": "https://delhipolice.gov.in",
            "Maharashtra": "https://maharashtrapolice.gov.in",
            "Karnataka": "https://ksp.karnataka.gov.in",
            "Tamil Nadu": "https://www.tnpolice.gov.in"
        }
        for state, url in portals.items():
            st.markdown(f"- **{state}:** [{url}]({url})")

    st.divider()
    st.markdown(f"### 🛡️ {labels['your_rights_fir']}")
    rights = [
        "You have the RIGHT to get a free copy of FIR",
        "Police CANNOT refuse to register FIR for cognizable offences",
        "You can complain to Superintendent of Police if FIR is refused",
        "You can file a Zero FIR at any police station",
        "FIR copy must be given immediately"
    ]
    for right in rights:
        r = translate_to_hindi(right) if language == "हिंदी" else right
        st.success(f"✅ {r}")

# ─── Tab 4: Police Station Locator ───────────────────────────────────────────
with tab4:
    st.markdown("### 🚔 Nearest Police Station Locator")
    st.markdown("Find the **nearest police station** to your location!")

    col1, col2 = st.columns([2, 1])
    with col1:
        city = st.text_input(
            "Enter your city or area",
            placeholder="e.g. Moradabad, Delhi, Mumbai, Lucknow...",
            key="city_search"
        )
    with col2:
        st.info("🔍 Searches within 10km radius")

    if st.button("🗺️ Find Police Stations", type="primary"):
        if city:
            lat, lon = get_coordinates(city)

            if lat and lon:
                stations = get_nearby_police_stations(lat, lon, city)

                if stations:
                    st.success(f"Found **{len(stations)}** police station(s) near **{city}**!")
                else:
                    st.warning("No police stations found nearby. Try a different area!")

                # Store in session state to prevent disappearing
                st.session_state.map_lat = lat
                st.session_state.map_lon = lon
                st.session_state.map_stations = stations
                st.session_state.map_city = city

            else:
                st.error(f"Could not find location for '{city}'. Please try a different city name!")
        else:
            st.warning("Please enter a city name!")

    # Show map from session state — this prevents it from disappearing!
    if 'map_lat' in st.session_state:
        stations = st.session_state.map_stations
        lat = st.session_state.map_lat
        lon = st.session_state.map_lon
        city = st.session_state.map_city

        map_obj = create_map(lat, lon, stations)
        st_folium(map_obj, width=700, height=450, returned_objects=[])

        if stations:
            st.markdown("### 📋 Police Stations List")
            for i, station in enumerate(stations, 1):
                with st.expander(f"🚔 {i}. {station['name']}"):
                    st.markdown(f"📞 **Emergency:** {station['phone']}")
                    st.markdown(f"📍 **Address:** {station['address']}")
                    st.markdown(f"🌐 **Coordinates:** {station['lat']:.4f}, {station['lon']:.4f}")

    st.divider()
    st.markdown("### 🚨 Emergency Numbers")
    col1, col2, col3 = st.columns(3)
    with col1:
        st.error("🚔 **Police**\n\n# 100")
    with col2:
        st.error("🚒 **Fire**\n\n# 101")
    with col3:
        st.error("🚑 **Ambulance**\n\n# 102")
    st.info("📞 **National Emergency Number: 112**")
    # ─── Tab 5: FIR Draft Generator ──────────────────────────────────────────────
with tab5:
    st.markdown("### 📄 FIR Draft Generator")
    st.markdown("Fill the form below to **auto-generate your FIR draft!**")
    st.info("💡 Fill as many details as possible for a complete FIR draft!")

    with st.form("fir_form"):
        st.markdown("#### 👤 Your Details")
        col1, col2 = st.columns(2)
        with col1:
            complainant_name = st.text_input("Your Full Name *", placeholder="e.g. Rahul Sharma")
            complainant_phone = st.text_input("Your Phone Number *", placeholder="e.g. 9876543210")
        with col2:
            complainant_address = st.text_area("Your Address *", placeholder="e.g. 123, Main Street, Delhi", height=100)

        st.markdown("#### 📅 Incident Details")
        col1, col2 = st.columns(2)
        with col1:
            incident_date = st.date_input("Date of Incident *")
            incident_time = st.time_input("Time of Incident *")
        with col2:
            incident_location = st.text_input("Place of Incident *", placeholder="e.g. Near Railway Station, Delhi")
            offence_type = st.selectbox("Type of Offence *", [
                "Theft", "Robbery", "Murder", "Assault",
                "Fraud/Cheating", "Domestic Violence", "Rape",
                "Dowry Harassment", "Kidnapping", "Cybercrime", "Other"
            ])

        st.markdown("#### 📝 Incident Description")
        incident_description = st.text_area(
            "Describe what happened in detail *",
            placeholder="Describe the incident clearly — what happened, when, how...",
            height=150
        )

        st.markdown("#### 🕵️ Accused Details (if known)")
        col1, col2 = st.columns(2)
        with col1:
            accused_name = st.text_input("Name of Accused", placeholder="e.g. Unknown / John Doe")
        with col2:
            accused_description = st.text_input("Description of Accused", placeholder="e.g. Male, 30 years, black shirt")

        st.markdown("#### 👁️ Witness Details (if any)")
        witness_name = st.text_input("Name of Witness", placeholder="e.g. None / Suresh Kumar")

        submitted = st.form_submit_button("📄 Generate FIR Draft", type="primary", use_container_width=True)

    if submitted:
        if complainant_name and complainant_address and complainant_phone and incident_description:
            with st.spinner("Generating your FIR draft..."):
                fir_draft = generate_fir_draft(
                    complainant_name=complainant_name,
                    complainant_address=complainant_address,
                    complainant_phone=complainant_phone,
                    incident_date=str(incident_date),
                    incident_time=str(incident_time),
                    incident_location=incident_location,
                    incident_description=incident_description,
                    accused_name=accused_name,
                    accused_description=accused_description,
                    witness_name=witness_name,
                    offence_type=offence_type
                )

            st.success("✅ FIR Draft Generated Successfully!")
            st.markdown("### 📄 Your FIR Draft")
            st.text_area("FIR Draft", fir_draft, height=600)

            # Download button
            st.download_button(
                label="⬇️ Download FIR Draft",
                data=fir_draft,
                file_name=f"FIR_Draft_{complainant_name}_{str(incident_date)}.txt",
                mime="text/plain",
                use_container_width=True
            )

            st.warning("⚠️ This is a DRAFT only. Please get it verified at your nearest police station!")
        else:
            st.error("❌ Please fill all required fields marked with *")