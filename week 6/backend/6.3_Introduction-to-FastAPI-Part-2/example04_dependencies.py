# Example 4: Dependencies - "on-demand" functions that only run for the endpoints that ask for them (middleware is "always-on")
# Run (inside this folder): uvicorn example04_dependencies:app --reload, call /public and /admin and watch the terminal
from fastapi import Depends, FastAPI, Request


# Different "middleware" as dependencies
async def auth_dependency(request: Request):
    # Authentication logic
    print("Auth middleware executed")
    return "authenticated"


async def admin_dependency(request: Request):
    # Admin-specific logic
    print("Admin middleware executed")
    return "admin-verified"


app = FastAPI()


# Apply different dependencies to different endpoints
@app.get("/public")
async def public_endpoint(
    auth: str = Depends(auth_dependency),
):
    return {"message": "Public endpoint"}


@app.get("/admin")
async def admin_endpoint(
    auth: str = Depends(auth_dependency),
    admin: str = Depends(admin_dependency),
):
    return {"message": "Admin endpoint"}
