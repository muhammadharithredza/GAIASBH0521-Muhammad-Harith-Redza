# Exercise 1 (models.py): an improved book table with extra fields - genre, price (RM) and rating (customer review 1 to 5)
# It uses a new table name, "book_catalog", because create_all() does not add new columns to the existing "books" table
from sqlalchemy import Column, Float, Integer, String

from database import Base


class BookCatalog(Base):
    __tablename__ = "book_catalog"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    author = Column(String)
    published_year = Column(Integer)
    genre = Column(String)
    price = Column(Float)
    rating = Column(Integer)
    review = Column(String, nullable=True)
