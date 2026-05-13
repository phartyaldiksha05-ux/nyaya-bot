from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from rag_pipeline.chain import get_answer

router = APIRouter(prefix="/query", tags=["Query"])

class QueryRequest(BaseModel):
    question: str
    language: Optional[str] = "en"   # "en" or "hi"
    act_filter: Optional[str] = None  # "BNS", "BNSS", "BSA", "RTI"

class QueryResponse(BaseModel):
    answer: str
    sources: list[str]
    act: Optional[str]

@router.post("/", response_model=QueryResponse)
def query_bot(req: QueryRequest):
    if not req.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty")
    result = get_answer(req.question, act_filter=req.act_filter)
    return QueryResponse(
        answer=result["answer"],
        sources=result["sources"],
        act=result.get("act")
    )
