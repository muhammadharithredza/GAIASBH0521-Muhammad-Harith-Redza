# Example 4: ModelFallbackMiddleware - if the primary model fails (e.g. retired or overloaded), retry with the fallback models in order
# The last line prints which model actually answered
import os
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.agents.middleware import ModelFallbackMiddleware
from langchain_core.messages import HumanMessage

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
primary_llm = ChatGoogleGenerativeAI(model="gemini-2.5-pro", api_key=GEMINI_API_KEY)
fallback1 = ChatGoogleGenerativeAI(model="gemini-3.8-flash", api_key=GEMINI_API_KEY)
fallback2 = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

agent = create_agent(
    model=primary_llm,
    middleware=[
        ModelFallbackMiddleware(
            fallback1,
            fallback2,
        )
    ],
    system_prompt="You are a helpful assistant."
)

response = agent.invoke(
    {"messages": [HumanMessage(content="Hello, how are you?")]}
)

print(response["messages"][-1].text)
print(response["messages"][-1].response_metadata["model_name"])
