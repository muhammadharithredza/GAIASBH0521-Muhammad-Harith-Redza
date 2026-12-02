# Week 8: Image and Video Analytics with Gemini

| Folder | What is inside |
| --- | --- |
| `backend/8.4_Generative-AI-and-LLM_part-6` | Example 1 image analytics API and Exercise 1 API with the customized nutrition prompt (+ CORS) |
| `8.4_Generative-AI-and-LLM_part-6` | Streamlit apps: image Q&A (Example 2) and KYC verification (Example 3) |
| `8.5_Generative-AI-and-LLM_part-7` | Video analytics (Example 1) and Exercise 1 (different analysis requests). Put a short video at `videos/sample-video.mp4` |
| `week8-react-app` | 8.4 Exercise 1 Food Image Analyzer UI |

## Set up (once, in the week 8 folder)
```bash
cd "week 8"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```
Copy `.env.example` to `.env` in the week 8 folder and fill in your `GEMINI_API_KEY`. Every script finds this one `.env`, even from a subfolder. Never commit `.env`.

## Run
```bash
cd backend/8.4_Generative-AI-and-LLM_part-6
uvicorn example01_image-analytics:app --reload      # Example 1, try it at /docs
python exercise01_8.4.py                             # Exercise 1, then start week 8/week8-react-app

streamlit run 8.4_Generative-AI-and-LLM_part-6/example02_image-analysis-app.py
streamlit run 8.4_Generative-AI-and-LLM_part-6/example03_kyc-app.py   # use a sample ID only

python 8.5_Generative-AI-and-LLM_part-7/example01_video-analytics.py
```
