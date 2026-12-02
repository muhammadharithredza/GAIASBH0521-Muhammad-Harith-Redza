# Exercise 2: FastAPI GET /ask endpoint - takes a question as a query parameter and answers it from diabetes.pdf with the Example 5 RAG chain
# Run (inside this folder): uvicorn main:app --reload  ->  try it in http://127.0.0.1:8000/docs  (run Example 4 first so the PDF chunks are in Atlas)
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_mongodb import MongoDBAtlasVectorSearch
from pydantic import BaseModel
from pymongo import MongoClient

from embeddings import embeddings

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
MONGODB_URI = os.getenv("MONGODB_ATLAS_CLUSTER_URI")

app = FastAPI(title="Diabetes RAG API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# macOS: if you get an SSL error, use MongoClient(MONGODB_URI, tlsCAFile=certifi.where()) with "import certifi"
client = MongoClient(MONGODB_URI)
DB_NAME = "test_db"
COLLECTION_NAME = "test_collection_pdf"
ATLAS_VECTOR_SEARCH_INDEX_NAME = "test-index-pdf"
MONGODB_COLLECTION = client[DB_NAME][COLLECTION_NAME]

llm = ChatGoogleGenerativeAI(model="gemini-3.8-flash", api_key=GEMINI_API_KEY)

# Same embeddings helper as Example 4, so the question is embedded the same way as the saved chunks.
vector_store = MongoDBAtlasVectorSearch(
    collection=MONGODB_COLLECTION,
    embedding=embeddings,
    index_name=ATLAS_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn="cosine",
)
retriever = vector_store.as_retriever(search_kwargs={"k": 10})

system_prompt = """
You are a professional medical assistant specialized in diabetes.
Use the provided context to answer the user's question accurately.

RULES:
- If the context does not contain the answer, say that the information is not available in the document.
- Use medical terminology correctly but explain complex terms in simple words.
- Keep the response concise: 5 sentences or less.

CONTEXT:
{context}
"""

prompt = ChatPromptTemplate.from_messages([
    ("system", system_prompt),
    ("human", "{question}"),
])

# The retrieval step runs on its own (instead of inside one chain) so we can also return the page numbers it used
answer_chain = prompt | llm | StrOutputParser()


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


class AIResponse(BaseModel):
    question: str
    answer: str
    pages: list[int]


@app.get("/")
def root():
    return {"message": "Diabetes RAG API is running. Try /ask?question=What is type 2 diabetes"}


@app.get("/ask", response_model=AIResponse)
async def ask_question(question: str = Query(min_length=3, max_length=500, description="The user's question about diabetes")):
    try:
        docs = await retriever.ainvoke(question)
        answer = await answer_chain.ainvoke({"context": format_docs(docs), "question": question})
    except Exception as e:
        print(f"Error processing request: {e}")
        raise HTTPException(status_code=500, detail="An error occurred while answering the question. Please try again.")

    pages = sorted({doc.metadata["page"] for doc in docs if "page" in doc.metadata})
    return {"question": question, "answer": answer, "pages": pages}
