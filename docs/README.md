# NYAYA-BOT 🏛️

AI-powered legal assistant for Indian law — BNS, BNSS, BSA, RTI, Consumer Protection Act.

## Team

| Name   | Role                              |
|--------|-----------------------------------|
| Diksha | Backend — FastAPI, RAG, FAISS     |
| Anjali | Frontend, Data, APIs, Integration |

---

## Project Structure

```
NYAYA-BOT/
├── backend/
│   ├── main.py                  ← FastAPI app entry point
│   ├── routers/
│   │   ├── query.py             ← POST /query/
│   │   ├── search.py            ← POST /search/
│   │   └── acts.py              ← GET /acts/
│   ├── embeddings/
│   │   ├── embed.py             ← HuggingFace embedding model
│   │   ├── faiss_store.py       ← Load & search FAISS index
│   │   └── build_index.py       ← Run once to build the index
│   ├── faiss_index/             ← Generated index files (gitignored)
│   └── rag_pipeline/
│       └── chain.py             ← LangChain RAG pipeline
├── frontend/                    ← Anjali's React/Streamlit UI
├── data/
│   ├── bns_sections.json
│   ├── bnss_sections.json
│   ├── bsa_sections.json
│   └── other_acts/
├── apis/                        ← Anjali's integrations
├── tests/
│   └── test_queries.py
├── docs/
├── .env
└── requirements.txt
```

---

## Setup (Diksha's Backend)

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Install Ollama and pull Mistral
```bash
# Install Ollama from https://ollama.com
ollama pull mistral
```

### 3. Build the FAISS index (after data is ready)
```bash
cd backend
python embeddings/build_index.py
```

### 4. Start the backend server
```bash
cd backend
uvicorn main:app --reload --port 8000
```

API docs auto-generated at: **http://localhost:8000/docs**
Share this URL with Anjali to test endpoints.

---

## API Endpoints

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| POST   | `/query/`             | Ask a legal question → get answer  |
| POST   | `/search/`            | Semantic search → top 5 sections   |
| GET    | `/acts/`              | List all available acts            |
| GET    | `/acts/{act}/{sec}`   | Fetch a specific section           |
| GET    | `/health`             | Health check                       |

### Example request
```bash
curl -X POST http://localhost:8000/query/ \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the punishment for murder under BNS?"}'
```

---

## RAG Pipeline Flow

```
User Question
    ↓
FastAPI /query endpoint
    ↓
FAISS semantic search (top 5 relevant law sections)
    ↓
LangChain builds prompt with context
    ↓
Mistral LLM generates answer
    ↓
Return answer + source sections
```

---

## Running Tests
```bash
# Make sure backend is running first
python tests/test_queries.py
```
