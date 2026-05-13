"""
Run after starting the backend:
  python tests/test_queries.py
"""
import httpx

BASE = "http://localhost:8000"

QUERIES = [
    {"question": "What is the punishment for murder under BNS?"},
    {"question": "How do I file an FIR?"},
    {"question": "What are my rights if I am arrested?"},
    {"question": "Is electronic evidence valid in Indian courts?"},
    {"question": "What is abetment of an offence?", "act_filter": "BNS"},
]

def test_health():
    r = httpx.get(f"{BASE}/health")
    assert r.status_code == 200, "Health check failed!"
    print("✅ Health check passed\n")

def test_acts():
    r = httpx.get(f"{BASE}/acts/")
    print(f"✅ Acts available: {list(r.json()['acts'].keys())}\n")

def test_queries():
    for q in QUERIES:
        print(f"Q: {q['question']}")
        r = httpx.post(f"{BASE}/query/", json=q, timeout=60)
        data = r.json()
        print(f"A: {data.get('answer', 'ERROR')}")
        print(f"Sources: {data.get('sources', [])}")
        print("-" * 60)

if __name__ == "__main__":
    test_health()
    test_acts()
    test_queries()
