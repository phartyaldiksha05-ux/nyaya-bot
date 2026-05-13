import faiss
import numpy as np
import pickle
import os
from embeddings.embed import embed_query

INDEX_PATH = "faiss_index/nyayabot.index"
META_PATH  = "faiss_index/metadata.pkl"

_index = None
_metadata = []   # list of dicts: {text, act, section, title}

def load_index():
    global _index, _metadata
    if os.path.exists(INDEX_PATH) and os.path.exists(META_PATH):
        _index = faiss.read_index(INDEX_PATH)
        with open(META_PATH, "rb") as f:
            _metadata = pickle.load(f)
        print(f"FAISS index loaded — {_index.ntotal} vectors")
    else:
        print("No FAISS index found. Run build_index.py first.")

def semantic_search(query: str, top_k: int = 5) -> list[dict]:
    if _index is None:
        load_index()
    vec = np.array([embed_query(query)], dtype="float32")
    distances, indices = _index.search(vec, top_k)
    results = []
    for dist, idx in zip(distances[0], indices[0]):
        if idx == -1:
            continue
        meta = _metadata[idx].copy()
        meta["score"] = round(float(1 / (1 + dist)), 4)
        results.append(meta)
    return results

load_index()
