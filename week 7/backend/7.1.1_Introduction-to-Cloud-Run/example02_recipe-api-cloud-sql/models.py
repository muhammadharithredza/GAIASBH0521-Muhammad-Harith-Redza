# Example 2 (models.py): same as 7.1.2 - the recipes table
from sqlalchemy import Column, Integer, String, Text

from database import Base


class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    ingredients = Column(Text, nullable=False)
    instructions = Column(Text, nullable=False)
    cooking_time = Column(Integer, nullable=False)
    image = Column(String, nullable=True)
