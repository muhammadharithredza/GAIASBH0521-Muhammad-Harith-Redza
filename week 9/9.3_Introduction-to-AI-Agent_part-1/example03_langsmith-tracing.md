<!-- Example 3: trace your agent's model and tool calls with LangSmith -->
# 9.3 LangSmith tracing

LangSmith shows every request your agent makes: the prompt, each tool call, the tool output and the final answer.

1. Go to https://smith.langchain.com/ and sign up with your personal Gmail.
2. **Settings > + API Key**, create a key and copy it straight away. Keep it secret.

   ![Create LangSmith API key](screenshots/01_langsmith-api-key.png)
3. In the week 9 `.env`, add (or switch on):
   ```
   LANGCHAIN_TRACING_V2=true
   LANGCHAIN_API_KEY=your_langsmith_api_key
   LANGCHAIN_PROJECT=my-agent-project
   ```
4. Run any agent again, e.g. `python example02_tool-calling-with-tavily.py`. No code change is needed: LangChain sends the trace automatically.
5. Open your project in LangSmith and click the latest run to see each step.

   ![Agent trace](screenshots/02_langsmith-trace.png)

Set `LANGCHAIN_TRACING_V2=false` when you no longer want traces.
