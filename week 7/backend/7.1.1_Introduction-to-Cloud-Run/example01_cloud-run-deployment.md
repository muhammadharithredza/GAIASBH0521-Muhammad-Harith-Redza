<!-- Example 1: deploy a FastAPI app to Cloud Run (Part 1) and connect it to Cloud SQL (Part 2) -->
# 7.1.1 Introduction to Cloud Run

Cloud Run is Google Cloud's fully managed serverless platform for running stateless containers (web apps, APIs, jobs).

**Before you start**
- Install the Google Cloud SDK: https://cloud.google.com/sdk/docs/install. Windows: use **Google Cloud SDK Shell**. macOS / Linux: use Terminal.
- Docker is optional. Cloud Build builds the image in the cloud; Docker is only needed to build and test containers on your own machine.
- Replace `your_project_id`, `PROJECT_NUMBER` and the database values with your own. Keep each command on one line, with the quotes.
- Never create or download service account key (JSON) files. You deploy with your own login, and the app runs as the runtime service account.

---

## Part 1: Create an API endpoint with Cloud Run

Code: `example01_recipe-api/` (`Dockerfile`, `main.py`, `requirements.txt`, `.dockerignore`)

### 1. Sign in and enable the services
Open the SDK Shell / Terminal in `example01_recipe-api` and run these one at a time:
```bash
gcloud auth login
gcloud config set project your_project_id
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
gcloud auth list
```
`gcloud auth list` marks the active account with `*`.

### 2. Create the Artifact Registry repository (once per project)
```bash
gcloud artifacts repositories create recipe-repo --repository-format=docker --location=us-central1 --description="Recipe API images"
```
An `ALREADY_EXISTS` error means it was created before, which is fine.

### 3. Build the image with Cloud Build
```bash
gcloud builds submit --tag us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api
```

### 4. Deploy to Cloud Run
```bash
gcloud run deploy recipe-api --image us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api --region us-central1 --allow-unauthenticated
```
`--allow-unauthenticated` makes it public (fine for this class demo, not for private APIs).

![Deploy finished with service URL](screenshots/01_deploy-url.png)

### 5. Open the service URL
Find it in the terminal output or in **Cloud Run > Services > recipe-api**. Add `/recipes/` to the URL, for example `https://recipe-api-[PROJECT_NUMBER].us-central1.run.app/recipes/`. The recipe list appears as JSON.

![Cloud Run services list](screenshots/02_services-list.png)
![Recipes JSON in the browser](screenshots/03_recipes-json.png)

---

## Part 2: Connect Cloud Run to Cloud SQL

Code: `example02_recipe-api-cloud-sql/` (the 7.1.2 recipe project plus `Dockerfile` and `.dockerignore`).
Use the Cloud SQL instance from 7.1.2 and make sure the `recipe_db` database exists. Copy the instance **connection name** (`project-id:region:instance-name`) from its Overview page.

`.env` is for local testing only. `.dockerignore` keeps it (and your venv) out of the image; on Cloud Run the values come from `--set-env-vars` and Secret Manager.

### 1. Store the database password in Secret Manager
```bash
gcloud services enable secretmanager.googleapis.com
```
Console: **Security > Secret Manager > Create secret**, name `db-pass`, value = your database password, then **Create secret**. Do not type the password into a command (it stays in your shell history).

![db-pass secret](screenshots/04_secret-db-pass.png)

### 2. Give the runtime service account only what it needs
```bash
gcloud projects describe your_project_id --format="value(projectNumber)"
gcloud projects add-iam-policy-binding your_project_id --member="serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com" --role="roles/cloudsql.client"
gcloud secrets add-iam-policy-binding db-pass --member="serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com" --role="roles/secretmanager.secretAccessor"
```
`PROJECT_NUMBER` is the number printed by the first command (not the project ID). In a team project where you only have Editor access, an Owner must run these.

### 3. Build and deploy with the database settings
Run inside `example02_recipe-api-cloud-sql`:
```bash
gcloud builds submit --tag us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api
gcloud run deploy recipe-api --image us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api --region us-central1 --allow-unauthenticated --set-env-vars "DB_USER=your_db_user,DB_NAME=recipe_db,INSTANCE_CONNECTION_NAME=project:region:instance" --set-secrets "DB_PASS=db-pass:latest"
```
Same service name, so this becomes a new revision of the Part 1 service. Check **Cloud Run > recipe-api > Revisions**: the new revision should serve 100% of traffic.

![New revision serving 100%](screenshots/05_revisions.png)

### 4. Test CRUD with Swagger UI
Open `https://recipe-api-[PROJECT_NUMBER].us-central1.run.app/docs` and try `POST /recipes/` with:
```json
{
  "title": "Nasi Lemak",
  "ingredients": "rice, coconut milk, sambal",
  "instructions": "Cook rice in coconut milk.",
  "cooking_time": 45,
  "image": null
}
```
`instructions` needs at least 10 characters and `cooking_time` must be greater than 0, otherwise you get a 422 error.

![Swagger on Cloud Run](screenshots/06_swagger-cloud-run.png)

Then check the rows in **Cloud SQL Studio** (`SELECT * FROM recipes;`).

![Cloud SQL Studio rows](screenshots/07_cloud-sql-studio.png)

---

## Redeploy after changing code
Cloud Run runs the image, not your folder, so always rebuild:
```bash
gcloud builds submit --tag us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api
gcloud run deploy recipe-api --image us-central1-docker.pkg.dev/your_project_id/recipe-repo/recipe-api --region us-central1
```
Environment variables and secrets carry over from the previous revision. To roll back: **Revisions > Manage traffic**, send 100% to the previous revision.

## Troubleshooting
| Problem | Fix |
| --- | --- |
| Container failed to start and listen on the port | Open **Cloud Run > recipe-api > Logs** and read the Python error |
| `ModuleNotFoundError` | A package is missing from `requirements.txt` (for example `pydantic-settings`) |
| Validation error for `DB_USER` / `DB_PASS` | A variable or secret is missing from the deploy command |
| Permission denied (Cloud SQL) | Enable the Cloud SQL Admin API and grant Cloud SQL Client to the runtime service account |
| Permission denied (secret) | Grant Secret Manager Secret Accessor on `db-pass` |
| Build or push permission denied | Your account lacks Cloud Build or Artifact Registry access |

## Clean up (so it stops costing money)
```bash
gcloud run services delete recipe-api --region us-central1
gcloud artifacts repositories delete recipe-repo --location us-central1
gcloud secrets delete db-pass
```
Each asks you to confirm with `y`. Finally delete the Cloud SQL instance (**Cloud SQL > Instances > Delete**); it costs the most.

## Useful account commands
```bash
gcloud auth list                          # active account (*)
gcloud config set account ACCOUNT         # switch account
gcloud config get-value project           # current project
gcloud config set project your_project_id # change project
gcloud auth revoke ACCOUNT                # sign out
```
