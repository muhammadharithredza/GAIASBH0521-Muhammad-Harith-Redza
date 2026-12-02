# Week 7: Cloud Run, Cloud SQL and Generative AI with LangChain

| Folder | What is inside |
| --- | --- |
| `backend/7.1.1_Introduction-to-Cloud-Run` | Step-by-step deployment guide, the Part 1 recipe API and the Part 2 Cloud SQL version (each with its own `Dockerfile` and `requirements.txt`) |
| `backend/7.1.2_Introduction-to-Cloud-SQL` | Cloud SQL setup guide and the recipe CRUD API (its own `requirements.txt` and `.env.example`) |
| `7.2_Generative-AI-and-LLM_part-1` | First Gen AI app, prompt template, simple chatbot |
| `backend/7.2_Generative-AI-and-LLM_part-1/exercise01_7.2` | Exercise 1: translation API (FastAPI + router); its UI is in `week7-react-app` |
| `7.3_Generative-AI-and-LLM_part-3` | Few-shot prompting, chain-of-thought, Exercise 1 (food delivery review sentiment) |
| `7.4_Generative-AI-and-LLM_part-4` | Comma-separated list and JSON output parsers, Exercise 1 (Malaysian dish guide) |
| `7.5_Generative-AI-and-LLM_part-5` | Thinking level, webpage summary, Exercise 1 (all thinking levels) and Exercise 3 (summary styles) |
| `backend/7.5_Generative-AI-and-LLM_part-5` | Example 2 PDF summarizer API and Exercise 2 (prompts per document type) |
| `week7-react-app` | 7.2 Exercise 1 Text Translator UI |

## Set up (once, in the week 7 folder)
```bash
cd "week 7"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```
Copy `.env.example` to `.env` in the week 7 folder and fill in your `GEMINI_API_KEY`. Every script finds this one `.env`, even from a subfolder. Never commit `.env`.

The 7.1.x Cloud Run / Cloud SQL folders are separate projects: follow the `.md` guide inside each one.

## Run
```bash
python 7.2_Generative-AI-and-LLM_part-1/example01_first-gen-ai-app.py
cd backend/7.2_Generative-AI-and-LLM_part-1/exercise01_7.2 && uvicorn main:app --reload
cd backend/7.5_Generative-AI-and-LLM_part-5 && uvicorn example02_text-summarization:app --reload
cd backend/7.5_Generative-AI-and-LLM_part-5 && python exercise02_7.5.py
```
Files with a dot in their name (like `exercise02_7.5.py`) cannot be imported by uvicorn, so they start the server themselves with `python`.
