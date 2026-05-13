from fastapi import APIRouter

router = APIRouter(prefix="/acts", tags=["Acts"])

ACTS = {
    "BNS":  "Bharatiya Nyaya Sanhita 2023",
    "BNSS": "Bharatiya Nagarik Suraksha Sanhita 2023",
    "BSA":  "Bharatiya Sakshya Adhiniyam 2023",
    "RTI":  "Right to Information Act 2005",
    "CPA":  "Consumer Protection Act 2019"
}

@router.get("/")
def list_acts():
    return {"acts": ACTS}

@router.get("/{act}/{section_number}")
def get_section(act: str, section_number: str):
    # Load from Anjali's JSON data
    return {
        "act": act.upper(),
        "section": section_number,
        "text": f"[Section {section_number} of {ACTS.get(act.upper(), act)}]"
    }
