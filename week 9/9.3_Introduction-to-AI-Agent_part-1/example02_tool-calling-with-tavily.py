# Example 2: AI agent with two tools - the calculator plus Tavily web search, so it can look up real-time information first
# Needs TAVILY_API_KEY in .env (free key from https://www.tavily.com/). Optional: turn on LangSmith tracing in .env to see each tool call.
import os
from dotenv import load_dotenv
from tavily import TavilyClient
from langchain.tools import tool
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from typing import Dict, Any

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY")
tavily_client = TavilyClient(api_key=TAVILY_API_KEY)
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)


@tool("calculator", description="Performs mathematical calculations. Input is a Python math expression.")
def tool1(expression: str) -> str:
    try:
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"Error: {e}"


@tool("web_search", description="Search the web for information.")
def tool2(query: str) -> Dict[str, Any] | str:
    try:
        return tavily_client.search(query)
    except Exception as e:
        return f"Error: {e}"


tools = [tool1, tool2]
agent = create_agent(
    model=llm,
    tools=tools,
    system_prompt="You are a helpful assistant."
)

# A question that needs both tools: search for today's price, then calculate
question = HumanMessage(content="What is the current price of gold per gram in Malaysian Ringgit, and how much would 25 grams cost?")
response = agent.invoke({"messages": [question]})

# Show which tools the agent used, then the answer
used = [m.name for m in response['messages'] if m.type == "tool"]
print("Tools used:", used)

final_message = response['messages'][-1]
print(final_message.text)
