# Exercise 1 (routers/translate.py): POST /translate - a LangChain prompt template + Gemini chain that translates text between two languages
import os

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

router = APIRouter()

llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a helpful assistant that translates {input_language} to {output_language}. Translate the provided sentence only."
        ),
        (
            "human",
            "{input}"
        ),
    ]
)

chain = prompt | llm | StrOutputParser()


class TranslationRequest(BaseModel):
    input_language: str = Field(min_length=2, max_length=50)
    output_language: str = Field(min_length=2, max_length=50)
    text_input: str = Field(min_length=1, max_length=2000)


class TranslationResponse(BaseModel):
    translated_text: str


@router.post("/translate", response_model=TranslationResponse)
def translate_text(request: TranslationRequest):
    try:
        result = chain.invoke(
            {
                "input_language": request.input_language,
                "output_language": request.output_language,
                "input": request.text_input,
            }
        )
        return TranslationResponse(translated_text=result.strip())

    except Exception as e:
        print(e)   # the real error stays in the terminal
        raise HTTPException(status_code=500, detail="Translation failed. Please try again.")
