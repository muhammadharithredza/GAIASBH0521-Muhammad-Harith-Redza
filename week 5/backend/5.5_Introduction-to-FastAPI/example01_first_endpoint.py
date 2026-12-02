# Example 1: Your First API Endpoint - a GET endpoint at "/" that returns a JSON message
# Run (inside this folder): uvicorn example01_first_endpoint:app --reload
# Then open http://localhost:8000 (and http://localhost:8000/docs for Swagger UI)
from fastapi import FastAPI

app = FastAPI()


# Decorator that defines an endpoint responding to a GET request at "/"
@app.get("/")
async def read_root():
    return {"message": "Hello World!"}
