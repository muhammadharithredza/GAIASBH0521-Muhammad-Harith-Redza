# Exercise 1 (main.py): Text Translator API - FastAPI app with CORS that includes the translate router
# Run (inside this folder): uvicorn main:app --reload, then open week7-react-app
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import translate

app = FastAPI(title="Text Translator API")

# Allow the React dev server (Vite) to call this API from the browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(translate.router, tags=["Translation"])


@app.get("/")
def root():
    return {"message": "Text Translator API is running"}
