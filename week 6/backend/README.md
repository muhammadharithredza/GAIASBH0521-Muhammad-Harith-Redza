# Week 6 Backend (FastAPI + PostgreSQL)

- **6.2** Books CRUD on PostgreSQL (example) and a to-do CRUD with a due date and a filter (exercise)
- **6.3** response_model, routers, middleware, dependencies, basic authentication, and the router exercise
- **6.4** the books API with CORS for React (example) and the improved book catalog API with genre, price, rating, search and stats (exercise)

## Set up (once)
1. In pgAdmin, create a database named `books_db`.
2. Copy `.env.example` to `.env` and put in your own PostgreSQL user and password. Never commit `.env`.
3. Install the packages:
```bash
cd "week 6/backend"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```

## Run
Apps that are a folder (they have `main.py`, `database.py`, `models.py`) run from inside that folder:
```bash
cd 6.2_Building-CRUD-Application-with-Relational-Database/example01_books-crud
uvicorn main:app --reload
```
Single-file examples run from their topic folder:
```bash
cd 6.3_Introduction-to-FastAPI-Part-2
uvicorn example01_response_model:app --reload
```
Open http://127.0.0.1:8000/docs. Tables are created automatically the first time an app starts. Each folder's `database.py` finds `.env` in `week 6/backend`.

For 6.4, start the API first, then the React app in `week 6/week6-react-app`.
