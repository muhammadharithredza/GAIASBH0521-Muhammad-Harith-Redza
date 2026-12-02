# Example 1 (main.py): the 6.2 Books CRUD API plus CORS, so the React app on http://localhost:5173 is allowed to call it
# Run (inside this folder): uvicorn main:app --reload, then test at http://localhost:8000/docs
# Check the rows in pgAdmin: books_db > Schemas > Tables > books > View/Edit Data > All Rows
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Path
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, StrictInt
from sqlalchemy.orm import Session

import models
from database import SessionLocal, engine
from models import Books

app = FastAPI()

# CORS: allow the Vite dev server (a different origin) to call this API from the browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create the tables defined in models.py (only if they do not exist yet)
models.Base.metadata.create_all(bind=engine)


# Opens a database session for one request, and always closes it afterwards
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


# Validation rules for the data sent in POST and PUT requests
class BookRequest(BaseModel):
    title: str = Field(min_length=3, max_length=1000)
    author: str = Field(min_length=3, max_length=1000)
    published_year: StrictInt = Field(gt=1800, lt=2026)


# To read book data
@app.get("/books")
async def read_all(db: db_dependency):
    return db.query(Books).all()


@app.get("/books/{book_id}")
async def get_book_by_id(db: db_dependency, book_id: int = Path(gt=0)):
    book_result = db.query(Books).filter(Books.id == book_id).first()

    if book_result is not None:
        return book_result

    raise HTTPException(status_code=404, detail="Book not found")


# To create book data
@app.post("/books")
async def create_book(db: db_dependency, book_request: BookRequest):
    new_book = Books(
        title=book_request.title,
        author=book_request.author,
        published_year=book_request.published_year,
    )
    db.add(new_book)
    db.commit()
    db.refresh(new_book)
    return {"message": "Book successfully added"}


# To update book data
@app.put("/books/{book_id}")
async def update_book(db: db_dependency, book_id: int, book_request: BookRequest):
    book_result = db.query(Books).filter(Books.id == book_id).first()

    if book_result is None:
        raise HTTPException(status_code=404, detail="Book not found")

    book_result.title = book_request.title
    book_result.author = book_request.author
    book_result.published_year = book_request.published_year

    db.add(book_result)
    db.commit()
    return {"message": "Book successfully updated"}


# To delete book data
@app.delete("/books/{book_id}")
async def delete_book(db: db_dependency, book_id: int = Path(gt=0)):
    book_result = db.query(Books).filter(Books.id == book_id).first()

    if book_result is None:
        raise HTTPException(status_code=404, detail="Book not found")
    else:
        db.delete(book_result)
        db.commit()
        return {"message": "Book successfully deleted"}
