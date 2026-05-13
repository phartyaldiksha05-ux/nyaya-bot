from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

from routers import query, search, acts

app = FastAPI(
    title="NYAYA-BOT API",
    description="Legal AI assistant for BNS, BNSS, BSA, RTI and more",
    version="1.0.0"
)

# Allow Anjali's frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(query.router)
app.include_router(search.router)
app.include_router(acts.router)

@app.get("/health")
def health_check():
    return {"status": "ok", "bot": "NYAYA-BOT"}
