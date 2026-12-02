# Example 2: Library Books API - list all books (GET), find by title (path parameter), find by author and year (query parameters),
# add (POST with Body), update (PUT) and delete (DELETE) books stored in a Python list
# Run (inside this folder): uvicorn example02_books_api:app --reload, then test at http://localhost:8000/docs
from fastapi import Body, FastAPI

app = FastAPI()

BOOKS = [
    {"title": "Fourth Wing", "author": "Rebecca Yarros", "published_year": 2023},
    {"title": "On Freedom", "author": "Timothy Snyder", "published_year": 2024},
    {"title": "It Starts with Us", "author": "Colleen Hoover", "published_year": 2022},
    {"title": "The Book of Bill", "author": "Alex Hirsh", "published_year": 2024},
    {"title": "On Tyranny", "author": "Timothy Snyder", "published_year": 2017},
]


@app.get("/")
async def read_root():
    return {"message": "Hello World!"}


# 1. List all books
@app.get("/books")
async def get_all_books():
    return BOOKS


# Find a book by title - PATH parameter, e.g. /books/On Freedom
@app.get("/books/{book_title}")
async def get_book(book_title: str):
    for book in BOOKS:
        if book.get("title").casefold() == book_title.casefold():
            return book
    return "Book Not Found"


# Find books by author, and optionally by published year - QUERY parameters
# e.g. /books/?author=Timothy Snyder  or  /books/?author=Timothy Snyder&published_year=2024
@app.get("/books/")
async def get_books_by_query(author: str, published_year: int | None = None):
    books_to_return = []
    for book in BOOKS:
        if book.get("author").casefold() == author.casefold():
            if published_year is None or book.get("published_year") == published_year:
                books_to_return.append(book)
    return books_to_return


# 2. Add a new book - POST, the new book comes in the request body
# Try: {"title": "A Story of Yesterday", "author": "Sergio Cobo", "published_year": 2014}
@app.post("/books/create_book")
async def create_book(new_book=Body()):
    BOOKS.append(new_book)
    return "Book Record Created Successfully!"


# 3. Update a book - PUT, matched by title
# Try: {"title": "The Book of Bill", "author": "Alex Hirsh", "published_year": 2022}
@app.put("/books/update_book")
async def update_book(updated_book=Body()):
    for i in range(len(BOOKS)):
        if BOOKS[i].get("title").casefold() == updated_book.get("title").casefold():
            BOOKS[i] = updated_book
            return "Book Record Updated Successfully!"
    return "Book Not Found"


# 4. Delete a book - DELETE, title as a path parameter
@app.delete("/books/delete_book/{book_title}")
async def delete_book(book_title: str):
    for i, book in enumerate(BOOKS):
        if book.get("title").casefold() == book_title.casefold():
            BOOKS.pop(i)
            return "Book Record Deleted Successfully!"
    return "Book Not Found"
