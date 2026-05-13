from groq import Groq
from embeddings.faiss_store import semantic_search
import os

SYSTEM_PROMPT = """You are NYAYA-BOT, an expert Indian legal assistant.
Use ONLY the legal sections provided in the user message to answer the question.
If the answer is not found in the context, say:
"I could not find relevant information in the available legal texts. Please consult a qualified lawyer."
Answer in clear, simple language and explain legal terms where needed."""

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def get_answer(question: str, act_filter: str = None) -> dict:
    # Step 1: Retrieve relevant chunks from FAISS
    results = semantic_search(question, top_k=5)

    # Optional: filter by specific act
    if act_filter:
        results = [r for r in results if r["act"] == act_filter.upper()]

    if not results:
        return {
            "answer": "No relevant legal sections found for your query. Please try rephrasing or consult a lawyer.",
            "sources": [],
            "act": None
        }

    # Step 2: Build context string from retrieved chunks
    context = "\n\n".join(
        f"[{r['act']} | Section {r['section']} — {r['title']}]\n{r['text']}"
        for r in results
    )

    user_message = f"""Legal Context:
{context}

User Question: {question}"""

    # Step 3: Send to Groq (Mistral / LLaMA — ultra fast, free tier)
    response = client.chat.completions.create(
        model=os.getenv("GROQ_MODEL", "mixtral-8x7b-32768"),
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user",   "content": user_message}
        ],
        temperature=0.1,
        max_tokens=1024
    )

    answer = response.choices[0].message.content.strip()

    # Deduplicated source references
    sources = list(dict.fromkeys(
        f"{r['act']} Section {r['section']}" for r in results
    ))

    return {
        "answer": answer,
        "sources": sources,
        "act": results[0]["act"] if results else None
    }
