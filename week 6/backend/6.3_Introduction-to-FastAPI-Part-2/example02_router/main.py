# Example 2: Router (main.py) - include the left and right window routers with their own URL prefix and Swagger tag
# Run (inside example02_router): uvicorn main:app --reload, then test at http://localhost:8000/docs
from fastapi import FastAPI

from routers import left_window, right_window

app = FastAPI()

app.include_router(
    right_window.router,
    prefix="/right",
    tags=["Right Window Buttons"],
)

app.include_router(
    left_window.router,
    prefix="/left",
    tags=["Left Window Buttons"],
)
