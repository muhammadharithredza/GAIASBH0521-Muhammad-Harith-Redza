# Example 1 (main.py): Recipe CRUD API stored in Cloud SQL - run with: fastapi dev main.py, then use the Swagger UI at /docs
from typing import Annotated, List

from fastapi import Depends, FastAPI, HTTPException, Path
from sqlalchemy.orm import Session

import models
from database import SessionLocal, engine
from schemas import RecipeRequest, RecipeResponse

app = FastAPI(title="Recipe API")

models.Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


@app.get("/")
async def root():
    return {"message": "Recipe API is running. Go to /docs to try it."}


@app.get("/recipes/", response_model=List[RecipeResponse])
async def read_recipes(db: db_dependency):
    return db.query(models.Recipe).order_by(models.Recipe.id).all()


@app.get("/recipes/{recipe_id}", response_model=RecipeResponse)
async def read_recipe(db: db_dependency, recipe_id: int = Path(gt=0)):
    recipe = db.query(models.Recipe).filter(models.Recipe.id == recipe_id).first()
    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe


@app.post("/recipes/", response_model=RecipeResponse, status_code=201)
async def create_recipe(db: db_dependency, recipe_request: RecipeRequest):
    recipe = models.Recipe(**recipe_request.model_dump())
    db.add(recipe)
    db.commit()
    db.refresh(recipe)
    return recipe


@app.put("/recipes/{recipe_id}", response_model=RecipeResponse)
async def update_recipe(db: db_dependency, recipe_request: RecipeRequest, recipe_id: int = Path(gt=0)):
    recipe = db.query(models.Recipe).filter(models.Recipe.id == recipe_id).first()
    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")
    for field, value in recipe_request.model_dump().items():
        setattr(recipe, field, value)
    db.commit()
    db.refresh(recipe)
    return recipe


@app.delete("/recipes/{recipe_id}")
async def delete_recipe(db: db_dependency, recipe_id: int = Path(gt=0)):
    recipe = db.query(models.Recipe).filter(models.Recipe.id == recipe_id).first()
    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")
    db.delete(recipe)
    db.commit()
    return {"message": "Recipe deleted"}
