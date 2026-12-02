# Exercise 1 (backend): image analytics API with a customized prompt template (food check, nutrition table, health assessment, recommendations) and CORS for the React UI
# Run (inside this folder): python exercise01_8.4.py, then open week8-react-app
import os, base64
from typing import Dict

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI(title="Food Image Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]
MAX_SIZE = 10_000_000  # 10MB

ANALYSIS_STEPS = """Check if the image does not contain food or a nutritional label. If so, reply with one short sentence telling the user that no food or nutritional label was found, and stop the analysis. Otherwise proceed as follows:

1. FOOD IDENTIFICATION
   - Identify all food items visible in the image
   - Estimate the portion sizes for each item
   - Note any visible ingredients or components

2. NUTRITIONAL BREAKDOWN (TABULATED FORMAT)
   Create a comprehensive nutritional information table in markdown format that includes:
   - Calories and energy content
   - Macronutrients (Total Fat, Saturated Fat, Trans Fat, Cholesterol, Sodium, Total Carbohydrates, Dietary Fiber, Sugars, Protein)
   - Key micronutrients (Vitamins and Minerals such as Vitamin D, Calcium, Iron, Potassium, and any other relevant nutrients)
   - Include amounts per serving and percentage of Daily Values where applicable

3. HEALTH ASSESSMENT
   - Evaluate the overall healthiness of the meal
   - Identify potential health benefits
   - Point out any nutritional concerns or deficiencies
   - Note allergens or dietary restrictions (if applicable)

4. RECOMMENDATIONS
   - Suggest improvements to make the meal healthier
   - Recommend complementary foods to balance nutrition
   - Provide portion control advice if needed
   - Offer alternative preparation methods if applicable

Structure your response clearly with headings for each section and provide specific, actionable advice."""


def encode_image(image_content: bytes) -> str:
    return base64.b64encode(image_content).decode()


@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)) -> Dict[str, str]:
    if not file.content_type or file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail="Invalid or missing file type. Only JPEG, PNG and WEBP are allowed.")

    contents = await file.read()
    if len(contents) > MAX_SIZE:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")

    image = encode_image(contents)

    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a nutrition expert capable of analyzing food images and nutritional labels and providing detailed, practical nutritional advice. Values are estimates, so say so."),
        ("human", [
            {"type": "text", "text": ANALYSIS_STEPS},
            {
                "type": "image_url",
                "image_url": {"url": f"data:{file.content_type};base64,{image}"},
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


# The file name has a dot (exercise01_8.4), so uvicorn cannot import it by name. Run it with: python exercise01_8.4.py
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
