# Week 9: RAG, AI Agents and MCP

| Folder | What is inside |
| --- | --- |
| `9.2_Introduction-to-RAG` | MongoDB Atlas setup guide, `embeddings.py`, Examples 1-5, Exercise 1, `facts.txt` and `diabetes.pdf` |
| `backend/9.2_Introduction-to-RAG/exercise02_9.2` | Exercise 2: FastAPI `GET /ask?question=...` that answers from the PDF |
| `week9-react-app` | Exercise 3: my own diabetes chatbot frontend |
| `9.3_Introduction-to-AI-Agent_part-1` | Agent with a calculator tool, with Tavily web search, LangSmith guide, Exercise 1 (currency exchange tool) |
| `9.4_Introduction-to-AI-Agent_part-2` | Memory (InMemorySaver, PostgresSaver), summarization and model fallback middleware |
| `9.5_Introduction-to-Model-Context-Protocol` | Example: random number (stdio) + dice (HTTP) MCP servers with one agent; Exercise 1 adds Tavily; Exercise 2 adds a read-only Postgres server (`books.sql`) |

## Set up (once, in the week 9 folder)
```bash
cd "week 9"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```
Copy `.env.example` to `.env` in the week 9 folder and fill in the keys you need (`GEMINI_API_KEY`, `MONGODB_ATLAS_CLUSTER_URI`, `TAVILY_API_KEY`, `DB_URI`, `DATABASE_URL`). Every script finds this one `.env`, even from a subfolder. Never commit `.env`.

## Run
- **9.2:** run the scripts in the order shown in `9.2_Introduction-to-RAG/setup_mongodb-atlas.md` (from inside that folder, because they import `embeddings.py`).
- **9.2 Exercise 2 and 3:** `cd backend/9.2_Introduction-to-RAG/exercise02_9.2 && uvicorn main:app --reload`, then `npm install && npm run dev` in `week9-react-app`.
- **9.3 / 9.4:** `python 9.3_Introduction-to-AI-Agent_part-1/example01_agent-with-tool-calling.py` and so on. For PostgresSaver, create the `agentdb` database in pgAdmin first.
- **9.5:** from inside `example01_mcp-agent` (or an exercise folder): terminal 1 `python server/http/roll_dice.py`, terminal 2 `python main.py`. For Exercise 2, create `books_db` and run `books.sql` first.
