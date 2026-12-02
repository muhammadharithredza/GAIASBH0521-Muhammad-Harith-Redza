# Exercise 1: To-Do List API - 6 endpoints to read (all, by user path parameter, by date & user query parameters), create, update and delete to-do items
# Run (inside this folder): python exercise01_5.5.py  (uvicorn main:app style does not work here because of the dot in the file name)
# Then test at http://localhost:8000/docs
from fastapi import Body, FastAPI

app = FastAPI()

ITEMS = [
    {"task_id": 456, "date": "2025-05-15", "user": "John", "task": "Learn React", "priority": 5},
    {"task_id": 123, "date": "2025-05-16", "user": "Kelly", "task": "Read a novel", "priority": 3},
    {"task_id": 100, "date": "2025-06-22", "user": "Luke", "task": "Clean living room", "priority": 3},
    {"task_id": 211, "date": "2025-07-12", "user": "John", "task": "Write a blog", "priority": 4},
]


# Endpoint 1: GET "/items" - return all the to-do list items
@app.get("/items")
async def get_all_items():
    return ITEMS


# Endpoint 2: GET "/items/{user}" - path parameter, return the items of that user
@app.get("/items/{user}")
async def get_items_by_user(user: str):
    items_to_return = []
    for item in ITEMS:
        if item.get("user").casefold() == user.casefold():
            items_to_return.append(item)
    return items_to_return


# Endpoint 3: GET "/items/" - two query parameters, date & user
# e.g. /items/?date=2025-05-15&user=John
@app.get("/items/")
async def get_items_by_date_and_user(date: str, user: str):
    items_to_return = []
    for item in ITEMS:
        if item.get("user").casefold() == user.casefold() and item.get("date") == date:
            items_to_return.append(item)
    return items_to_return


# Endpoint 4: POST "/items/create_item" - create a new to-do item
# Try: {"task_id": 300, "date": "2025-08-01", "user": "Harith", "task": "Deploy to Firebase", "priority": 4}
@app.post("/items/create_item")
async def create_item(new_item=Body()):
    ITEMS.append(new_item)
    return "To-Do Item Created Successfully!"


# Endpoint 5: PUT "/items/update_item" - update the item with the same task_id
@app.put("/items/update_item")
async def update_item(updated_item=Body()):
    for i in range(len(ITEMS)):
        if ITEMS[i].get("task_id") == updated_item.get("task_id"):
            ITEMS[i] = updated_item
            return "To-Do Item Updated Successfully!"
    return "Item Not Found"


# Endpoint 6: DELETE "/items/delete_item/{task_id}" - delete by task_id path parameter
@app.delete("/items/delete_item/{task_id}")
async def delete_item(task_id: int):
    for i, item in enumerate(ITEMS):
        if item.get("task_id") == task_id:
            ITEMS.pop(i)
            return "To-Do Item Deleted Successfully!"
    return "Item Not Found"


# Lets this file run with "python exercise01_5.5.py"
if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)
