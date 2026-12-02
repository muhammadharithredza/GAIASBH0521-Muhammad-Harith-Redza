<!-- Example 1: host a PostgreSQL database on Google Cloud SQL and connect the recipe FastAPI app to it -->
# 7.1.2 Introduction to Cloud SQL

Code for this example: `example01_recipe-cloud-sql/`

## 1. Enable the Cloud SQL Admin API
Sign in to Google Cloud with your personal Gmail, then go to **APIs & Services > Library > Cloud SQL Admin API** and click **Enable**.

![Cloud SQL Admin API enabled](screenshots/01_enable-api.png)

## 2. Create a PostgreSQL instance
**Cloud SQL > Create instance > PostgreSQL**. Fill in the details (read the free trial instance documentation first) and click **Create**. Creating the instance takes a few minutes.

![Instance created](screenshots/02_instance-created.png)

## 3. Copy the connection name
On the instance **Overview**, scroll down to **Connect to this instance**. The connection name has the format `project-id:region:instance-name`.

![Connection name](screenshots/03_connection-name.png)

## 4. Create the database
**Databases > Create database**, name it `recipe_db`. It is empty at first (no tables).

![recipe_db created](screenshots/04_recipe-db.png)

## 5. Set up the project
```bash
cd example01_recipe-cloud-sql
python -m venv venv
venv\Scripts\activate          # Windows  (macOS / Linux: source venv/bin/activate)
pip install -r requirements.txt
```
Copy `.env.example` to `.env` and fill in `DB_USER`, `DB_PASS`, `DB_NAME=recipe_db` and `INSTANCE_CONNECTION_NAME`. Do not hard-code these in `database.py`.

## 6. Log in with Application Default Credentials
Install the Google Cloud SDK (https://cloud.google.com/sdk/docs/install), open **Google Cloud SDK Shell** and run:
```bash
gcloud auth application-default login
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```
No key file is needed: the Cloud SQL Python Connector uses these credentials.

## 7. Run the API and test CRUD
```bash
fastapi dev main.py
```
Open http://127.0.0.1:8000/docs, create, read, update and delete a few recipes. The `recipes` table is created automatically on start-up.

![Swagger CRUD](screenshots/05_swagger-crud.png)

## 8. Check the data in Cloud SQL
Open **Cloud SQL Studio** for `recipe_db` and run `SELECT * FROM recipes;`.

![Cloud SQL Studio](screenshots/06_cloud-sql-studio.png)

## 9. Clean up
When you no longer need it, go to **Instances** and delete the instance so it stops costing money. (Keep it if you are doing 7.1.1 Part 2 next.)
