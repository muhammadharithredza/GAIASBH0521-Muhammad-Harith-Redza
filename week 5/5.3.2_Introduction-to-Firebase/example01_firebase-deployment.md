<!-- Example 1: Deploy a React + Vite app to Firebase Hosting - create a project, build, install the CLI, log in, init, deploy -->
# Example 1: Deploying a React + Vite App to Firebase Hosting

Firebase is Google's Backend-as-a-Service. Its Hosting feature takes the static files from `npm run build` and serves them on a live URL. This guide deploys the **week5-react-app**. The two config files that `firebase init` creates are in `example01_firebase-config/` for reference.

## 1. Set up Firebase

1. Go to https://firebase.google.com/ and click **Sign In** with your Google account.
2. Click **Go to console**.

## 2. Create a new Firebase project

1. In the console, click **Get started by setting up a Firebase project**.
2. Give it a unique name (for example `hello-radd`).
3. Click **Create project** and wait until it says the project is ready.

![New Firebase project](screenshots/01_create-project.png)
![Project ready](screenshots/02_project-ready.png)

## 3. Build the app

`npm run dev` is for development only. For production, Vite packs the app into a small set of static files:

```bash
cd "week 5/week5-react-app"
npm install
npm run build
```

This creates a new `dist` folder. That folder is the whole app, ready to deploy.

![dist folder after build](screenshots/03_dist-folder.png)

## 4. Install the Firebase CLI (once per computer)

```bash
npm install -g firebase-tools
```

## 5. Log into Firebase

```bash
firebase login
```

A Google login window opens in the browser. Allow the requested permissions.

## 6. Initialize Firebase in the project root

```bash
firebase init
```

Answer the questions like this:

| Question | Answer |
| --- | --- |
| Which features? | **Hosting: Set up deployments for static web apps** |
| Project setup? | **Use an existing project** (pick the one you created) |
| Public directory? | **dist** (the most important answer) |
| Configure as a single-page app? | **Yes** (needed for React Router) |
| Set up automatic builds with GitHub? | **No** |
| File dist/index.html already exists. Overwrite? | **No** |

This creates `firebase.json` and `.firebaserc` (see `example01_firebase-config/`).

![firebase init answers](screenshots/04_firebase-init.png)

## 7. Deploy

Always build first, then deploy:

```bash
npm run build
firebase deploy
```

After a few seconds the terminal shows **Deploy complete!** and the **Hosting URL**.

![Deploy complete](screenshots/05_deploy-complete.png)
![Live site](screenshots/06_live-site.png)

## Redeploying after changes

Run `npm run build` and then `firebase deploy` again.

## Troubleshooting

If the live URL still shows the default "Welcome to Firebase" page, go to **Project Settings** in the Firebase console. Under **Your apps**, click **Add app**, choose the web icon (`</>`), give it a nickname, tick **Also set up Firebase Hosting**, then build and deploy again.

Note: Firebase only hosts the frontend. A FastAPI backend still has to be started locally with `uvicorn` until it is deployed (week 7, Cloud Run).
