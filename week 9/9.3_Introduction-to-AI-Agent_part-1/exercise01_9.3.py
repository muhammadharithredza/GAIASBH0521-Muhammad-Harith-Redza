# Exercise 1: add the Frankfurter currency API as a tool so the agent can answer "What is the current exchange rate from US dollars to Malaysian Ringgit?"
# Frankfurter docs: https://frankfurter.dev/ (free, no API key needed)
import os
import requests
from dotenv import load_dotenv
from langchain.tools import tool
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from typing import Dict, Any

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

FRANKFURTER_URL = "https://api.frankfurter.dev/v2/rate"   # e.g. /v2/rate/usd/myr


@tool("calculator", description="Performs mathematical calculations. Input is a Python math expression.")
def tool1(expression: str) -> str:
    try:
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"Error: {e}"


@tool(
    "exchange_rate",
    description=(
        "Get the latest exchange rate between two currencies from the free Frankfurter API. "
        "Use 3-letter currency codes, e.g. base='USD', target='MYR'. Returns the rate and the date it was published."
    ),
)
def tool2(base: str, target: str) -> Dict[str, Any] | str:
    try:
        response = requests.get(f"{FRANKFURTER_URL}/{base.lower()}/{target.lower()}", timeout=10)
        response.raise_for_status()
        data = response.json()   # e.g. {"date": "2026-12-01", "base": "USD", "quote": "MYR", "rate": 4.08}
        return {
            "base": data["base"],
            "target": data["quote"],
            "rate": data["rate"],
            "date": data["date"],
        }
    except Exception as e:
        return f"Error: {e}"


tools = [tool1, tool2]
agent = create_agent(
    model=llm,
    tools=tools,
    system_prompt=(
        "You are a helpful assistant. Always use the exchange_rate tool for currency rates instead of guessing, "
        "and mention the date of the rate in your answer."
    )
)

question = HumanMessage(content="What is the current exchange rate from US dollars to Malaysian Ringgit?")
response = agent.invoke({"messages": [question]})

used = [m.name for m in response['messages'] if m.type == "tool"]
print("Tools used:", used)
print(response['messages'][-1].text)

# Try a follow-up that needs both tools, e.g. "How many Ringgit is 350 US dollars?"
