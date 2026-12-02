# Week 5 Backend (FastAPI)

**5.5 Introduction to FastAPI**: first endpoint, a books API and the to-do exercise. Data lives in Python lists, so no database is needed.

## Set up (once)
```bash
cd "week 5/backend"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```

## Run
```bash
cd 5.5_Introduction-to-FastAPI
uvicorn example01_first_endpoint:app --reload
uvicorn example02_books_api:app --reload
python exercise01_5.5.py      # the dot in the file name stops uvicorn importing it, so it starts itself
```
Open http://127.0.0.1:8000/docs to try the endpoints in Swagger UI. Stop the server with Ctrl+C before starting the next one.
