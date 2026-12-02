# Example 1 (main.py): a simple read-only Recipe API (data kept in a Python list) to deploy on Cloud Run
from fastapi import FastAPI, HTTPException, Path

app = FastAPI(title="Recipe API")

RECIPES = [
    {
        "id": 1,
        "title": "Pasta Carbonara",
        "ingredients": ["eggs", "cheese", "bacon", "spaghetti", "black pepper"],
        "instructions": "Boil the spaghetti, fry the bacon, then toss everything with the beaten eggs and cheese off the heat.",
        "cooking_time": 20,
        "image": "/images/pasta-carbonara.jpg",
    },
    {
        "id": 2,
        "title": "Nasi Lemak",
        "ingredients": ["rice", "coconut milk", "pandan leaves", "sambal", "anchovies", "peanuts", "boiled egg", "cucumber"],
        "instructions": "Cook the rice with coconut milk and pandan, then serve with sambal, fried anchovies, peanuts, egg and cucumber.",
        "cooking_time": 45,
        "image": "/images/nasi-lemak.jpg",
    },
    {
        "id": 3,
        "title": "Chicken Fried Rice",
        "ingredients": ["cooked rice", "chicken", "eggs", "garlic", "soy sauce", "spring onion"],
        "instructions": "Fry the garlic and chicken, push aside to scramble the eggs, add the rice and soy sauce, then toss with spring onion.",
        "cooking_time": 15,
        "image": "/images/chicken-fried-rice.jpg",
    },
]


@app.get("/")
async def root():
    return {"message": "Recipe API is running. Try /recipes/"}


@app.get("/recipes/")
async def read_recipes():
    return RECIPES


@app.get("/recipes/{recipe_id}")
async def read_recipe(recipe_id: int = Path(gt=0)):
    for recipe in RECIPES:
        if recipe["id"] == recipe_id:
            return recipe
    raise HTTPException(status_code=404, detail="Recipe not found")
