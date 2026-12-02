# Example 1 (schemas.py): Pydantic models for the request body and the response (response_model, from 6.3)
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class RecipeRequest(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    ingredients: str = Field(min_length=1)
    instructions: str = Field(min_length=10)
    cooking_time: int = Field(gt=0, description="Minutes")
    image: Optional[str] = None


class RecipeResponse(RecipeRequest):
    id: int

    # lets FastAPI read the SQLAlchemy object's attributes
    model_config = ConfigDict(from_attributes=True)
