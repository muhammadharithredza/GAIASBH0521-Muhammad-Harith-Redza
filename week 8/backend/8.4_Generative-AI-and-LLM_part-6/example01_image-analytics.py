# Example 1: image analytics API - upload a food photo (JPEG/PNG) to POST /analyze-image and Gemini returns a nutritional breakdown
# Run (inside this folder): uvicorn example01_image-analytics:app --reload  ->  open http://127.0.0.1:8000/docs
import os, base64
from fastapi import FastAPI, File, UploadFile, HTTPException
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from dotenv import load_dotenv
from typing import Dict

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",   # a Gemini model that accepts images
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()


def encode_image(image_content: bytes) -> str:
    return base64.b64encode(image_content).decode()


@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)) -> Dict[str, str]:

    if not file.content_type or file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Invalid or missing file type. Only JPEG and PNG are allowed.")

    contents = await file.read()

    if len(contents) > 10_000_000:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")

    image = encode_image(contents)

    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a nutrition expert capable of analyzing food images and providing detailed nutritional advice."),
        ("human", [
            {
                "type": "text",
                "text": """Analyze the image and provide a comprehensive nutritional breakdown and health advice. Follow these steps:
                1. Identify all food items and estimate their portion sizes.
                2. Estimate the calories, protein, carbohydrates and fat for each item and for the whole meal.
                3. Give a short health assessment and one or two suggestions to make the meal healthier.
                """
            },
            {
                "type": "image_url",
                "image_url": {
                    "url": f"data:{file.content_type};base64,{image}",
                },
            },
        ]),
    ])

    try:
        chain = prompt | llm | StrOutputParser()
        res = await chain.ainvoke({})
    except Exception as e:
        print(str(e))
        raise HTTPException(status_code=500, detail="An error occurred while analyzing the image.")

    return {"analysis": res}
