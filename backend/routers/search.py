from fastapi import APIRouter
from pydantic import BaseModel
from embeddings.faiss_store import semantic_search

router = APIRouter(prefix="/search", tags=["Search"])

class SearchRequest(BaseModel):
    query: str
    top_k: int = 5

@router.post("/")
def search_sections(req: SearchRequest):
    results = semantic_search(req.query, top_k=req.top_k)
    return {"results": results}
