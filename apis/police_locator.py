import folium
from geopy.geocoders import Nominatim
from geopy.exc import GeocoderTimedOut
import requests

# Hardcoded police stations for major Indian cities (backup data)
CITY_POLICE_STATIONS = {
    "moradabad": [
        {"name": "Moradabad Kotwali", "lat": 28.8386, "lon": 78.7733, "phone": "100", "address": "Civil Lines, Moradabad"},
        {"name": "Civil Lines Police Station", "lat": 28.8450, "lon": 78.7800, "phone": "100", "address": "Civil Lines, Moradabad"},
        {"name": "Katghar Police Station", "lat": 28.8300, "lon": 78.7600, "phone": "100", "address": "Katghar, Moradabad"},
    ],
    "delhi": [
        {"name": "Connaught Place Police Station", "lat": 28.6315, "lon": 77.2167, "phone": "100", "address": "Connaught Place, New Delhi"},
        {"name": "Karol Bagh Police Station", "lat": 28.6514, "lon": 77.1907, "phone": "100", "address": "Karol Bagh, New Delhi"},
        {"name": "Lajpat Nagar Police Station", "lat": 28.5677, "lon": 77.2433, "phone": "100", "address": "Lajpat Nagar, New Delhi"},
    ],
    "mumbai": [
        {"name": "Colaba Police Station", "lat": 18.9067, "lon": 72.8147, "phone": "100", "address": "Colaba, Mumbai"},
        {"name": "Dadar Police Station", "lat": 19.0178, "lon": 72.8478, "phone": "100", "address": "Dadar, Mumbai"},
        {"name": "Andheri Police Station", "lat": 19.1197, "lon": 72.8468, "phone": "100", "address": "Andheri, Mumbai"},
    ],
    "lucknow": [
        {"name": "Hazratganj Police Station", "lat": 26.8500, "lon": 80.9462, "phone": "100", "address": "Hazratganj, Lucknow"},
        {"name": "Gomti Nagar Police Station", "lat": 26.8600, "lon": 81.0000, "phone": "100", "address": "Gomti Nagar, Lucknow"},
        {"name": "Alambagh Police Station", "lat": 26.8200, "lon": 80.9000, "phone": "100", "address": "Alambagh, Lucknow"},
    ],
    "agra": [
        {"name": "Agra Kotwali", "lat": 27.1767, "lon": 78.0081, "phone": "100", "address": "Kotwali, Agra"},
        {"name": "Taj Ganj Police Station", "lat": 27.1724, "lon": 78.0421, "phone": "100", "address": "Taj Ganj, Agra"},
        {"name": "Civil Lines Police Station", "lat": 27.1900, "lon": 78.0100, "phone": "100", "address": "Civil Lines, Agra"},
    ],
    "bangalore": [
        {"name": "Cubbon Park Police Station", "lat": 12.9763, "lon": 77.5929, "phone": "100", "address": "Cubbon Park, Bangalore"},
        {"name": "Indiranagar Police Station", "lat": 12.9784, "lon": 77.6408, "phone": "100", "address": "Indiranagar, Bangalore"},
        {"name": "Koramangala Police Station", "lat": 12.9352, "lon": 77.6245, "phone": "100", "address": "Koramangala, Bangalore"},
    ],
    "hyderabad": [
        {"name": "Banjara Hills Police Station", "lat": 17.4126, "lon": 78.4479, "phone": "100", "address": "Banjara Hills, Hyderabad"},
        {"name": "Jubilee Hills Police Station", "lat": 17.4239, "lon": 78.4089, "phone": "100", "address": "Jubilee Hills, Hyderabad"},
        {"name": "Secunderabad Police Station", "lat": 17.4399, "lon": 78.4983, "phone": "100", "address": "Secunderabad, Hyderabad"},
    ],
    "chennai": [
        {"name": "Anna Nagar Police Station", "lat": 13.0850, "lon": 80.2101, "phone": "100", "address": "Anna Nagar, Chennai"},
        {"name": "T Nagar Police Station", "lat": 13.0418, "lon": 80.2341, "phone": "100", "address": "T Nagar, Chennai"},
        {"name": "Egmore Police Station", "lat": 13.0732, "lon": 80.2609, "phone": "100", "address": "Egmore, Chennai"},
    ],
    "kolkata": [
        {"name": "Park Street Police Station", "lat": 22.5526, "lon": 88.3516, "phone": "100", "address": "Park Street, Kolkata"},
        {"name": "Lalbazar Police Station", "lat": 22.5726, "lon": 88.3639, "phone": "100", "address": "Lalbazar, Kolkata"},
        {"name": "Salt Lake Police Station", "lat": 22.5800, "lon": 88.4200, "phone": "100", "address": "Salt Lake, Kolkata"},
    ],
}

def get_coordinates(city_name):
    """Get latitude and longitude for a city"""
    try:
        geolocator = Nominatim(user_agent="nyaya-bot-legal")
        location = geolocator.geocode(city_name + ", India", timeout=10)
        if location:
            return location.latitude, location.longitude
        return None, None
    except Exception:
        return None, None

def get_nearby_police_stations(lat, lon, city_name=""):
    """Get nearby police stations — tries API first, falls back to hardcoded data"""

    # First try hardcoded data
    city_key = city_name.lower().strip()
    if city_key in CITY_POLICE_STATIONS:
        return CITY_POLICE_STATIONS[city_key]

    # Try Overpass API
    overpass_url = "http://overpass-api.de/api/interpreter"
    overpass_query = f"""
    [out:json];
    (
      node["amenity"="police"](around:10000,{lat},{lon});
      way["amenity"="police"](around:10000,{lat},{lon});
    );
    out center;
    """
    try:
        response = requests.get(
            overpass_url,
            params={"data": overpass_query},
            timeout=15
        )
        data = response.json()
        stations = []
        for element in data.get("elements", []):
            name = element.get("tags", {}).get("name", "Police Station")
            if element["type"] == "node":
                slat = element["lat"]
                slon = element["lon"]
            else:
                slat = element["center"]["lat"]
                slon = element["center"]["lon"]
            stations.append({
                "name": name,
                "lat": slat,
                "lon": slon,
                "phone": element.get("tags", {}).get("phone", "100"),
                "address": element.get("tags", {}).get("addr:full", "N/A")
            })
        if stations:
            return stations
    except Exception:
        pass

    # If nothing found return empty
    return []

def create_map(lat, lon, stations):
    """Create folium map with police stations"""
    m = folium.Map(location=[lat, lon], zoom_start=13)

    # Add user location marker
    folium.Marker(
        location=[lat, lon],
        popup="📍 Your Location",
        tooltip="You are here",
        icon=folium.Icon(color="blue", icon="home")
    ).add_to(m)

    # Add police station markers
    for station in stations:
        folium.Marker(
            location=[station["lat"], station["lon"]],
            popup=f"""
                <b>🚔 {station['name']}</b><br>
                📞 Emergency: {station['phone']}<br>
                📍 {station['address']}
            """,
            tooltip=station["name"],
            icon=folium.Icon(color="red", icon="info-sign")
        ).add_to(m)

    return m