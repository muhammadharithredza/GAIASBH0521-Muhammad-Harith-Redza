# Exercise 1: Todos & Books API (main.py) - one app that combines the books and todos endpoints using routers
# Run (inside exercise01_6.3): uvicorn main:app --reload, then test at http://localhost:8000/docs
from fastapi import FastAPI

from routers import books, todos

app = FastAPI()

app.include_router(books.router, prefix="/books", tags=["Books"])
app.include_router(todos.router, prefix="/todos", tags=["Todos"])


@app.get("/")
async def read_root():
    return {"message": "Welcome to the Todos & Books API! Open /docs to try the endpoints."}
