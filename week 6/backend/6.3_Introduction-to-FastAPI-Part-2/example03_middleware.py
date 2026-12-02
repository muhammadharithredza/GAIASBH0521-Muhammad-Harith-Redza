# Example 3: BaseHTTPMiddleware - a "fuel sensor" that runs before and after EVERY request (safety check and logging)
# Run (inside this folder): uvicorn example03_middleware:app --reload, open http://localhost:8000 and watch the terminal
from fastapi import FastAPI, Request, Response
from starlette.middleware.base import BaseHTTPMiddleware


class FuelSensorMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, jalan):
        # 1. BEFORE DRIVING (Authentication & Safety)
        fuel_level_empty = False
        print("SENSOR: Checking fuel level before ignition...")
        if fuel_level_empty:
            print("SENSOR: Tank is empty. Kenot start!")
            return Response(content="Error: Out of fuel", status_code=401)

        # 2. DURING DRIVING - fuel is not empty, so we can jalan (run the endpoint)
        trip_result = await jalan(request)

        # 3. AFTER REACHING (Logging)
        print("SENSOR: Trip finished. Logging fuel economy to dashboard.")
        return trip_result


app = FastAPI()
app.add_middleware(FuelSensorMiddleware)


@app.get("/")
def root():
    return {"message": "Middleware example. Check your terminal for logs."}
