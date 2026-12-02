# Exercise 1: JSON output parser for a new use case - a Malaysian dish guide (DishInfo Pydantic model), type 'quit' to exit
import os, json
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)


class DishInfo(BaseModel):
    name: str = Field(description="Name of the dish")
    origin_state: str = Field(description="Malaysian state or region the dish is most associated with")
    main_ingredients: List[str] = Field(description="List of 3 to 6 main ingredients")
    spice_level: int = Field(description="Spiciness from 0 (not spicy) to 5 (very spicy)")
    is_vegetarian: bool = Field(description="True if the usual recipe has no meat or seafood")
    estimated_price_rm: float = Field(description="Typical price of one plate at a hawker stall in RM")
    best_time_to_eat: str = Field(description="Breakfast, lunch, dinner or supper")


output_parser = JsonOutputParser(pydantic_object=DishInfo)

chat_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are a Malaysian food expert. Describe the dish the user asks about in the specified JSON format.
        Use typical hawker stall prices. If the dish is not Malaysian, still fill every field as best you can."""
    ),
    (
        "human",
        "Tell me about this dish: {dish}\n{format_instructions}"
    )
])

chain = chat_prompt | llm | output_parser

print("Malaysian Dish Guide (type 'quit' to exit)")
while True:
    dish = input("\nEnter a dish (e.g. char kuey teow): ").strip()
    if not dish:
        continue
    if dish.lower() == "quit":
        break
    try:
        response = chain.invoke({
            "dish": dish,
            "format_instructions": output_parser.get_format_instructions()
        })
        print(json.dumps(response, indent=4))
        # The result is a normal Python dict, so we can use its fields directly
        print(f"Spice level: {'*' * response['spice_level']} ({response['spice_level']}/5)")
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
