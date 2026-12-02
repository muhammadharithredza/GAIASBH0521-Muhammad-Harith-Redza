# Exercise 2: PDF summarizer with prompt templates customized per document type (general, resume, financial report, academic paper)
# Run (inside this folder): python exercise02_7.5.py  ->  open http://127.0.0.1:8000/docs, pick a document_type and upload a PDF
import os
from enum import Enum
from io import BytesIO

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from pypdf import PdfReader

load_dotenv()
app = FastAPI(title="Document Summarizer")

llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)


class DocumentType(str, Enum):
    general = "general"
    resume = "resume"
    financial_report = "financial_report"
    academic_paper = "academic_paper"


# One (system, human) prompt pair per document type
PROMPTS = {
    DocumentType.general: (
        "You are a helpful assistant that summarizes documents.",
        "Write a concise summary of the following:\n\n{text}\n\nCONCISE SUMMARY:",
    ),
    DocumentType.resume: (
        "You are an experienced recruiter who screens resumes quickly and fairly.",
        "Summarize this resume for a hiring manager using these headings:\n"
        "Candidate: name and current or most recent role\n"
        "Experience: total years and the 2-3 most relevant roles\n"
        "Key skills: up to 8, comma separated\n"
        "Education: highest qualification\n"
        "Strengths: 2 bullet points\n"
        "Gaps or questions to ask: 1-2 bullet points\n"
        "Only use information that is in the resume.\n\n{text}",
    ),
    DocumentType.financial_report: (
        "You are a financial analyst who explains reports in plain language.",
        "Summarize this financial report using these headings:\n"
        "Period covered\n"
        "Headline numbers: revenue, profit and any other key figures, with the currency and the change versus the previous period if given\n"
        "What drove the results: 2-3 bullet points\n"
        "Risks or concerns mentioned: 1-3 bullet points\n"
        "Outlook: one sentence\n"
        "Do not invent numbers. Write 'not stated' if a figure is missing.\n\n{text}",
    ),
    DocumentType.academic_paper: (
        "You are a research assistant who summarizes academic papers for students.",
        "Summarize this paper using these headings:\n"
        "Title and authors\n"
        "Research question\n"
        "Method: data and approach in 2-3 sentences\n"
        "Key findings: 3 bullet points\n"
        "Limitations\n"
        "Why it matters: one sentence\n\n{text}",
    ),
}


def build_chain(document_type: DocumentType):
    system_message, human_message = PROMPTS[document_type]
    prompt_template = ChatPromptTemplate.from_messages([
        ("system", system_message),
        ("human", human_message),
    ])
    return prompt_template | llm | StrOutputParser()


def read_pdf_file(file_contents: BytesIO) -> str:
    try:
        pdf_reader = PdfReader(file_contents)
        return "\n".join(page.extract_text() or "" for page in pdf_reader.pages)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading PDF: {e}")


@app.post("/summarize")
async def summarize_pdf(
    document_type: DocumentType = Form(DocumentType.general),
    file: UploadFile = File(...),
):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    contents = await file.read()
    text = read_pdf_file(BytesIO(contents))
    if not text.strip():
        raise HTTPException(status_code=400, detail="No readable text found.")

    try:
        summary = await build_chain(document_type).ainvoke({"text": text})
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="An error occurred while summarizing the document.")

    return {"document_type": document_type, "summary": summary}


# The file name has a dot (exercise02_7.5), so uvicorn cannot import it by name. Run it with: python exercise02_7.5.py
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
