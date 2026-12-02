# Week 9 React App

One Vite + React app for all of week 9's React examples and exercises. Pick one from the dropdown at the top of the page.

**Topics:** 9.2 Exercise 3 (Option 2): my own chat frontend for the diabetes RAG chatbot.

Each topic has its own folder inside `src/`, named after the slide (e.g. `src/9.2_Introduction-to-RAG`). Files are named `exampleNN_...jsx` and `exerciseNN_X.Y.jsx`, and the first line of each file says what it does.

## Run it
```bash
cd "week 9/week9-react-app"
npm install
npm run dev
```
Then open http://localhost:5173.

## Before you start
Start the Exercise 2 API first: in `week 9/backend/9.2_Introduction-to-RAG/exercise02_9.2` run `uvicorn main:app --reload` (port 8000). Run 9.2 Example 4 before that so the PDF chunks are in MongoDB Atlas.

## Other commands
- `npm run lint` checks the code with ESLint
- `npm run build` makes a production build in `dist/`
