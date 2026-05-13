"""
PDF se BNS/BNSS/BSA data extract karke JSON mein save karta hai.

Usage:
    python embeddings/pdf_to_json.py --pdf ../data/bns.pdf --act BNS
    python embeddings/pdf_to_json.py --pdf ../data/bnss.pdf --act BNSS
    python embeddings/pdf_to_json.py --pdf ../data/bsa.pdf --act BSA
"""

import fitz  # pymupdf
import json
import re
import argparse
import os

def extract_text_from_pdf(pdf_path: str) -> str:
    """PDF ke saare pages se text nikaalega"""
    doc = fitz.open(pdf_path)
    full_text = ""
    for page_num, page in enumerate(doc):
        text = page.get_text()
        full_text += f"\n{text}"
    doc.close()
    print(f"✅ PDF read ki — Total pages: {len(doc)}")
    return full_text

def parse_sections(text: str, act_name: str) -> list:
    """
    Text se sections dhundhta hai.
    Pattern: '1.' ya 'Section 1' ya '1. Short title'
    """
    sections = []

    # Pattern: number + dot + title + content
    # Ye most Indian legal PDFs ke liye kaam karta hai
    pattern = re.compile(
        r'(?:Section\s+)?(\d+[A-Z]?)\.\s+([^\n]{3,100})\n(.*?)(?=(?:Section\s+)?\d+[A-Z]?\.\s+[A-Z]|\Z)',
        re.DOTALL
    )

    matches = pattern.findall(text)

    if not matches:
        # Fallback: simple split by numbered sections
        print("⚠️  Auto pattern nahi mila — simple split try kar raha hai...")
        lines = text.split('\n')
        current_section = None
        current_title = ""
        current_text = []

        for line in lines:
            line = line.strip()
            if not line:
                continue

            # Check karo ki ye line ek nayi section hai
            match = re.match(r'^(\d+[A-Z]?)\.\s+(.+)$', line)
            if match:
                # Pichli section save karo
                if current_section and current_text:
                    sections.append({
                        "section": current_section,
                        "title": current_title,
                        "text": " ".join(current_text).strip(),
                        "act": act_name
                    })
                current_section = match.group(1)
                current_title = match.group(2).strip()
                current_text = []
            else:
                if current_section:
                    current_text.append(line)

        # Last section save karo
        if current_section and current_text:
            sections.append({
                "section": current_section,
                "title": current_title,
                "text": " ".join(current_text).strip(),
                "act": act_name
            })
    else:
        for match in matches:
            section_num, title, content = match
            content_clean = " ".join(content.split()).strip()
            if len(content_clean) > 20:  # too short sections skip karo
                sections.append({
                    "section": section_num,
                    "title": title.strip(),
                    "text": content_clean,
                    "act": act_name
                })

    print(f"✅ Total sections mili: {len(sections)}")
    return sections

def save_json(sections: list, output_path: str):
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(sections, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON saved: {output_path}")

def main():
    parser = argparse.ArgumentParser(description="PDF to JSON converter for legal acts")
    parser.add_argument("--pdf",  required=True, help="PDF file ka path")
    parser.add_argument("--act",  required=True, help="Act name: BNS, BNSS, BSA, RTI")
    parser.add_argument("--out",  default=None,  help="Output JSON path (optional)")
    args = parser.parse_args()

    if not os.path.exists(args.pdf):
        print(f"❌ PDF nahi mili: {args.pdf}")
        return

    # Output path decide karo
    act_lower = args.act.lower()
    out_path = args.out or f"../data/{act_lower}_sections.json"

    print(f"\n📄 PDF padh raha hai: {args.pdf}")
    print(f"📁 Act: {args.act}")

    # Extract + Parse + Save
    text     = extract_text_from_pdf(args.pdf)
    sections = parse_sections(text, args.act.upper())
    save_json(sections, out_path)

    # Preview dikhaao
    print(f"\n🔍 Preview (pehli 3 sections):")
    for s in sections[:3]:
        print(f"  Section {s['section']}: {s['title']}")
        print(f"  Text: {s['text'][:100]}...")
        print()

if __name__ == "__main__":
    main()
