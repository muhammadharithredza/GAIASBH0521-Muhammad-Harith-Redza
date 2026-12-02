# Example 1 (models.py, same as 6.2): the Books table blueprint - SQLAlchemy creates the "books" table from this class
from sqlalchemy import Column, Integer, String

from database import Base


class Books(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    author = Column(String)
    published_year = Column(Integer)
