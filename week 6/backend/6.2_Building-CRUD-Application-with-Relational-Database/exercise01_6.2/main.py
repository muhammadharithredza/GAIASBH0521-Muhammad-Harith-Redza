# Exercise 1 (main.py): To-Do List CRUD API on PostgreSQL - create, read (all, one, filter by completed), update and delete to-do items
# Run (inside this folder): uvicorn main:app --reload, then test at http://localhost:8000/docs
# The "todos" table is created inside the database named in .env (DB_NAME)
from datetime import date
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Path
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

import models
from database import SessionLocal, engine
from models import Todos

app = FastAPI()
models.Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


class TodoRequest(BaseModel):
    task: str = Field(min_length=3, max_length=200)
    completed: bool = False
    due_date: date  # format: YYYY-MM-DD


# Read all to-do items
@app.get("/todos")
async def read_all_todos(db: db_dependency):
    return db.query(Todos).all()


# Read to-do items by completed status, e.g. /todos/filter?completed=false
@app.get("/todos/filter")
async def read_todos_by_completed(db: db_dependency, completed: bool):
    return db.query(Todos).filter(Todos.completed == completed).all()


# Read one to-do item by id
@app.get("/todos/{todo_id}")
async def read_todo(db: db_dependency, todo_id: int = Path(gt=0)):
    todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if todo is not None:
        return todo
    raise HTTPException(status_code=404, detail="To-do item not found")


# Create a to-do item
# Try: {"task": "Learn PostgreSQL", "completed": false, "due_date": "2026-11-20"}
@app.post("/todos", status_code=201)
async def create_todo(db: db_dependency, todo_request: TodoRequest):
    new_todo = Todos(
        task=todo_request.task,
        completed=todo_request.completed,
        due_date=todo_request.due_date,
    )
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return {"message": "To-do item successfully added", "id": new_todo.id}


# Update a to-do item
@app.put("/todos/{todo_id}")
async def update_todo(db: db_dependency, todo_request: TodoRequest, todo_id: int = Path(gt=0)):
    todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if todo is None:
        raise HTTPException(status_code=404, detail="To-do item not found")

    todo.task = todo_request.task
    todo.completed = todo_request.completed
    todo.due_date = todo_request.due_date

    db.add(todo)
    db.commit()
    return {"message": "To-do item successfully updated"}


# Delete a to-do item
@app.delete("/todos/{todo_id}")
async def delete_todo(db: db_dependency, todo_id: int = Path(gt=0)):
    todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if todo is None:
        raise HTTPException(status_code=404, detail="To-do item not found")

    db.delete(todo)
    db.commit()
    return {"message": "To-do item successfully deleted"}
