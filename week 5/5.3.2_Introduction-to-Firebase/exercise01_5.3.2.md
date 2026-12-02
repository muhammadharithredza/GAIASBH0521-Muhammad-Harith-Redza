<!-- Exercise 1: Deploy the capstone React + Vite frontend to Firebase Hosting with the URL format gaia-sabah-c2-<group#>-<name>.web.app -->
# Exercise 1: Deploy the Capstone Frontend to Firebase

**Task:** Configure and deploy the capstone project (React + Vite) frontend so the URL follows this format:

`https://gaia-sabah-c2-<group#>-<name>.web.app/`

Example: `https://gaia-sabah-c2-group3-khaizul.web.app/`

Then submit the deployed Firebase Hosting URL in the Google Drive folder.

## Steps

1. In the Firebase console, create a new project. Set the **project ID** to `gaia-sabah-c2-<group#>-<name>`. The project ID decides the `.web.app` address, so set it before clicking Create. You cannot change it later.

   ![Project ID set](screenshots/07_capstone-project-id.png)

2. In the capstone project folder, build the app:

   ```bash
   npm install
   npm run build
   ```

3. Connect the folder to the new project:

   ```bash
   firebase login
   firebase init
   ```

   Pick **Hosting**, **Use an existing project** (`gaia-sabah-c2-<group#>-<name>`), public directory **dist**, single-page app **Yes**, GitHub builds **No**.

4. Deploy:

   ```bash
   firebase deploy
   ```

5. Open the Hosting URL from the terminal and check every page, including refreshing a page that is not the home page. If refreshing gives a 404, the single-page app answer was **No**. Run `firebase init hosting` again and answer **Yes**.

   ![Capstone deployed](screenshots/08_capstone-live.png)

6. Copy the URL and submit it in the Google Drive folder.

**My deployed URL:** `https://gaia-sabah-c2-<group#>-<name>.web.app/`
