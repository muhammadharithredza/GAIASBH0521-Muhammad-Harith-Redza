# Exercise 1 (main.py): improved Books API - extra fields (genre, price, rating, review), search and genre filter, genre list and stats endpoints, CORS for React
# Run (inside this folder): uvicorn main:app --reload, then open week6-react-app and pick "6.4 Exercise 01"
from datetime import date
from typing import Annotated, Optional

from fastapi import Depends, FastAPI, HTTPException, Path
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, StrictInt
from sqlalchemy import func
from sqlalchemy.orm import Session

import models
from database import SessionLocal, engine
from models import BookCatalog

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

GENRES = ["Fiction", "Non-Fiction", "Fantasy", "Romance", "History", "Science", "Technology", "Children"]


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


class BookRequest(BaseModel):
    title: str = Field(min_length=3, max_length=1000)
    author: str = Field(min_length=3, max_length=1000)
    published_year: StrictInt = Field(gt=1800, le=date.today().year)
    genre: str
    price: float = Field(ge=0, le=10000)
    rating: StrictInt = Field(ge=1, le=5)
    review: Optional[str] = Field(default=None, max_length=500)


def check_genre(genre: str):
    if genre not in GENRES:
        raise HTTPException(status_code=400, detail=f"Genre must be one of: {', '.join(GENRES)}")


# List of allowed genres (used by the React dropdowns)
@app.get("/genres")
async def read_genres():
    return GENRES


# Read all books, with optional search (title or author) and genre filter
# e.g. /books?search=snyder&genre=History
@app.get("/books")
async def read_all(db: db_dependency, search: Optional[str] = None, genre: Optional[str] = None):
    query = db.query(BookCatalog)
    if search:
        pattern = f"%{search}%"
        query = query.filter(BookCatalog.title.ilike(pattern) | BookCatalog.author.ilike(pattern))
    if genre:
        query = query.filter(BookCatalog.genre == genre)
    return query.order_by(BookCatalog.id).all()


# Summary numbers for the dashboard cards
@app.get("/books/stats")
async def read_stats(db: db_dependency):
    total = db.query(func.count(BookCatalog.id)).scalar()
    average_price = db.query(func.avg(BookCatalog.price)).scalar()
    average_rating = db.query(func.avg(BookCatalog.rating)).scalar()
    return {
        "total_books": total,
        "average_price": round(average_price, 2) if average_price is not None else 0,
        "average_rating": round(average_rating, 1) if average_rating is not None else 0,
    }


@app.get("/books/{book_id}")
async def get_book_by_id(db: db_dependency, book_id: int = Path(gt=0)):
    book = db.query(BookCatalog).filter(BookCatalog.id == book_id).first()
    if book is not None:
        return book
    raise HTTPException(status_code=404, detail="Book not found")


@app.post("/books", status_code=201)
async def create_book(db: db_dependency, book_request: BookRequest):
    check_genre(book_request.genre)
    new_book = BookCatalog(**book_request.model_dump())
    db.add(new_book)
    db.commit()
    db.refresh(new_book)
    return {"message": "Book successfully added", "id": new_book.id}


@app.put("/books/{book_id}")
async def update_book(db: db_dependency, book_request: BookRequest, book_id: int = Path(gt=0)):
    check_genre(book_request.genre)
    book = db.query(BookCatalog).filter(BookCatalog.id == book_id).first()
    if book is None:
        raise HTTPException(status_code=404, detail="Book not found")

    for field, value in book_request.model_dump().items():
        setattr(book, field, value)

    db.add(book)
    db.commit()
    return {"message": "Book successfully updated"}


@app.delete("/books/{book_id}")
async def delete_book(db: db_dependency, book_id: int = Path(gt=0)):
    book = db.query(BookCatalog).filter(BookCatalog.id == book_id).first()
    if book is None:
        raise HTTPException(status_code=404, detail="Book not found")
    db.delete(book)
    db.commit()
    return {"message": "Book successfully deleted"}
