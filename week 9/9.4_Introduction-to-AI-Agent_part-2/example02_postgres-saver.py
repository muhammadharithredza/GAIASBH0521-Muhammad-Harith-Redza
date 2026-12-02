# Example 2: PostgresSaver - store the agent's memory in PostgreSQL (database "agentdb") so it survives restarts
# Setup: pgAdmin > Databases > Create > Database "agentdb", and set DB_URI in .env
# Run once with setup() to create the tables, then comment it out. Run again with a follow-up question, then try another thread_id.
import os
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langgraph.checkpoint.postgres import PostgresSaver
from langchain_core.messages import HumanMessage

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
DB_URI = os.getenv("DB_URI")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

with PostgresSaver.from_conn_string(DB_URI) as checkpointer:
    checkpointer.setup()   # creates the checkpoint tables; comment out after the first run
    # checkpointer.delete_thread("1")   # uncomment to wipe everything stored for thread 1

    agent = create_agent(
        model=llm,
        checkpointer=checkpointer
    )

    config = {"configurable": {"thread_id": "1"}}

    response = agent.invoke({"messages": [HumanMessage(content="Hi! My name is Ali.")]}, config)
    print(response["messages"][-1].text)

    # Second run: change the message above to "What is my name?" - the answer comes from the database
