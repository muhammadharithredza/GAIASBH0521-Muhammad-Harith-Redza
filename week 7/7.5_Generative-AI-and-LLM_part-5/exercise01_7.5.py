# Exercise 1: run the same question with every thinking level (minimal, low, medium, high) and compare the answers and the time taken
import os
import time
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()

THINKING_LEVELS = ["minimal", "low", "medium", "high"]
QUESTION = "What is the sum of the first 50 prime numbers?"   # correct answer: 5117

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    ("human", "{question}")
])

for level in THINKING_LEVELS:
    llm = ChatGoogleGenerativeAI(
        model="gemini-3.5-flash-lite",
        google_api_key=os.getenv("GEMINI_API_KEY"),
        thinking_level=level
    )
    chain = prompt | llm | StrOutputParser()

    start = time.time()
    try:
        response = chain.invoke({"question": QUESTION})
    except Exception as e:
        response = f"Error: {e}"
    seconds = time.time() - start

    print("=" * 60)
    print(f"Thinking Level : {level}  ({seconds:.1f} seconds)")
    print(f"Response       : \n{response}\n")

# Discuss: which levels got 5117? How did the time and the length of the answer change as the level went up?
