# Exercise 1 (models.py): the Todos table blueprint - id, task, completed and due_date columns
from sqlalchemy import Boolean, Column, Date, Integer, String

from database import Base


class Todos(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    task = Column(String)
    completed = Column(Boolean, default=False)
    due_date = Column(Date)
