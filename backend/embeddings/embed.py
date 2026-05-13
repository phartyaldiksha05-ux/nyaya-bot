from sentence_transformers import SentenceTransformer

# Fast & accurate for legal text — no GPU needed
MODEL_NAME = "all-MiniLM-L6-v2"
_model = None

def get_model() -> SentenceTransformer:
    global _model
    if _model is None:
        print(f"Loading embedding model: {MODEL_NAME}")
        _model = SentenceTransformer(MODEL_NAME)
    return _model

def embed_texts(texts: list[str]) -> list:
    model = get_model()
    return model.encode(texts, show_progress_bar=True).tolist()

def embed_query(query: str) -> list:
    model = get_model()
    return model.encode([query])[0].tolist()
