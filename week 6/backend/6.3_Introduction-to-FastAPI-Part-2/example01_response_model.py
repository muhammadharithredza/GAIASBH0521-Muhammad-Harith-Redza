# Example 1: Pydantic Response Model - the "faulty ATM" returns every field, the response model only returns the safe receipt fields
# Run (inside this folder): uvicorn example01_response_model:app --reload, then compare both endpoints at http://localhost:8000/docs
from typing import List, Optional

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


# class defines the structure of a receipt (only these fields are allowed out)
class Receipt(BaseModel):
    date: str
    terminal: str
    transaction: str
    amount_RM: Optional[float] = None


# [ ] list of items, each item is a { } dict of key: value pairs
atm_database = [
    {
        "date": "06/08/2026",
        "terminal": "842251",
        "transaction": "WITHDRAWAL",
        "amount_RM": 500.01,
        "password": "p@$$w0rd123",
        "house_possessed": 6,
        "car_possessed": 7,
    }
]


# Faulty ATM: prints everything, including the password!
@app.get("/receipt-with-no-model")
def get_receipt_no_model():
    return atm_database


# ATM with response_model: response_model filters the output down to the Receipt fields
@app.get("/receipt-with-model", response_model=List[Receipt])
def get_receipt_with_model():
    return atm_database
