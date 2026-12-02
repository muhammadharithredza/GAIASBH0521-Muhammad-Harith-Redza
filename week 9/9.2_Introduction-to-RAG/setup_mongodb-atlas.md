<!-- Setup for 9.2: create a free MongoDB Atlas cluster, a database user and the connection string used by every RAG example -->
# 9.2 Setup: MongoDB Atlas

1. Sign up at https://www.mongodb.com/cloud/atlas/register, accept the privacy policy and click **Submit**. Fill in the basic details.
2. Choose the **Free** tier, choose **Google Cloud** as the provider and click **Deploy**.

   ![Free cluster on Google Cloud](screenshots/01_free-cluster.png)
3. **Create Database User**: click **Copy** to copy the generated password and keep it somewhere safe (e.g. Notepad).

   ![Database user](screenshots/02_database-user.png)
4. **Choose a connection method > Drivers**, then copy the connection string.

   ![Connection string](screenshots/03_connection-string.png)
5. **Network Access**: allow access from anywhere (classroom only; in real projects add only your own IP address).
6. In the week 9 folder, copy `.env.example` to `.env` and set:
   ```
   GEMINI_API_KEY=your-gemini-api-key
   MONGODB_ATLAS_CLUSTER_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/
   ```
   Put your real database password in the string. Never share or commit `.env`.
7. Install the packages (in the week 9 folder):
   ```bash
   python -m venv .venv
   .venv\Scripts\activate        # macOS / Linux: source .venv/bin/activate
   pip install -r requirements.txt
   ```

## Run order
| Step | Script | Check in Atlas |
| --- | --- | --- |
| 1 | `python example01_vector-store.py` | **Search & Vector Search** shows `test-index-1` |
| 2 | `python example02_store-the-embeddings.py` | **Data Explorer** shows chunks in `test_collection` |
| 3 | `python example03_perform-the-query.py` | |
| 4 | `python exercise01_9.2.py` | Two vector indexes listed |
| 5 | `python example04_store-the-PDF-chunks.py` | `test_collection_pdf` has the PDF chunks (takes a few minutes because of the rate limit pauses) |
| 6 | `python example05_query-the-PDF.py` | |

![Two vector indexes](screenshots/04_two-indexes.png)

**macOS only:** if you see `SSL: CERTIFICATE_VERIFY_FAILED` or `ServerSelectionTimeoutError`, use `MongoClient(MONGODB_URI, tlsCAFile=certifi.where())` (with `import certifi`) in every script.

**Rate limits:** free Gemini keys have per-minute and per-day limits (check https://aistudio.google.com/rate-limit). An error mentioning 429 means wait and run again.
