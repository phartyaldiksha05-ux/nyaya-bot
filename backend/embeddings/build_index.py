"""
Run once after Anjali provides the JSON data files:
  cd backend
  python embeddings/build_index.py
"""
import json, faiss, pickle, numpy as np, os, glob
from embed import embed_texts

DATA_DIR   = "../data"
INDEX_PATH = "faiss_index/nyayabot.index"
META_PATH  = "faiss_index/metadata.pkl"
CHUNK_SIZE = 400   # characters per chunk
OVERLAP    = 80

def chunk_text(text, size=CHUNK_SIZE, overlap=OVERLAP):
    chunks = []
    start = 0
    while start < len(text):
        chunks.append(text[start:start + size])
        start += size - overlap
    return chunks

def load_act_json(filepath):
    with open(filepath) as f:
        data = json.load(f)
    act_name = os.path.basename(filepath).replace("_sections.json", "").upper()
    records = []
    for item in data:
        for chunk in chunk_text(item.get("text", "")):
            records.append({
                "text":    chunk,
                "act":     act_name,
                "section": item.get("section", ""),
                "title":   item.get("title", "")
            })
    return records

all_records = []
for fp in glob.glob(f"{DATA_DIR}/**/*_sections.json", recursive=True):
    print(f"Loading {fp}")
    all_records.extend(load_act_json(fp))

print(f"Total chunks to embed: {len(all_records)}")
texts = [r["text"] for r in all_records]
vectors = np.array(embed_texts(texts), dtype="float32")

dim = vectors.shape[1]
index = faiss.IndexFlatL2(dim)
index.add(vectors)

os.makedirs("faiss_index", exist_ok=True)
faiss.write_index(index, INDEX_PATH)
with open(META_PATH, "wb") as f:
    pickle.dump(all_records, f)

print(f"Done — {index.ntotal} vectors saved, dimension={dim}")
