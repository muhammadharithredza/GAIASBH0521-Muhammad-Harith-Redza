# Exercise 1: Todos & Books API (routers/books.py) - the 5.5 library endpoints moved into an APIRouter mounted at /books
from fastapi import APIRouter, Body

router = APIRouter()

BOOKS = [
    {"title": "Fourth Wing", "author": "Rebecca Yarros", "published_year": 2023},
    {"title": "On Freedom", "author": "Timothy Snyder", "published_year": 2024},
    {"title": "It Starts with Us", "author": "Colleen Hoover", "published_year": 2022},
    {"title": "The Book of Bill", "author": "Alex Hirsh", "published_year": 2024},
    {"title": "On Tyranny", "author": "Timothy Snyder", "published_year": 2017},
]


# GET /books - all books
@router.get("")
async def get_all_books():
    return BOOKS


# GET /books/?author=...&published_year=... - query parameters (published_year is optional)
@router.get("/")
async def get_books_by_query(author: str, published_year: int | None = None):
    books_to_return = []
    for book in BOOKS:
        if book.get("author").casefold() == author.casefold():
            if published_year is None or book.get("published_year") == published_year:
                books_to_return.append(book)
    return books_to_return


# POST /books/create_book
@router.post("/create_book")
async def create_book(new_book=Body()):
    BOOKS.append(new_book)
    return "Book Record Created Successfully!"


# PUT /books/update_book
@router.put("/update_book")
async def update_book(updated_book=Body()):
    for i in range(len(BOOKS)):
        if BOOKS[i].get("title").casefold() == updated_book.get("title").casefold():
            BOOKS[i] = updated_book
            return "Book Record Updated Successfully!"
    return "Book Not Found"


# DELETE /books/delete_book/{book_title}
@router.delete("/delete_book/{book_title}")
async def delete_book(book_title: str):
    for i, book in enumerate(BOOKS):
        if book.get("title").casefold() == book_title.casefold():
            BOOKS.pop(i)
            return "Book Record Deleted Successfully!"
    return "Book Not Found"


# GET /books/{book_title} - path parameter (declared last so it does not catch the paths above)
@router.get("/{book_title}")
async def get_book(book_title: str):
    for book in BOOKS:
        if book.get("title").casefold() == book_title.casefold():
            return book
    return "Book Not Found"
