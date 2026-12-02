# Example 1: video analytics - send a short video to Gemini as base64 "media" and print a description of what happens in it
# Put a short .mp4 (under about 20MB) at videos/sample-video.mp4, then run: python example01_video-analytics.py
import os, base64
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

# Path is built from this script's folder, so it works no matter where you run it from
video_file_path = os.path.join(os.path.dirname(__file__), "videos", "sample-video.mp4")
with open(video_file_path, "rb") as video_file:
    encoded_video = base64.b64encode(video_file.read()).decode()

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert video analyst. Analyze videos carefully and provide detailed descriptions."),
    ("human", [
        {
            "type": "text",
            "text": "{analysis_request}"
        },
        {
            "type": "media",
            "data": "{video_data}",
            "mime_type": "{mime_type}"
        }
    ])
])

chain = prompt | llm | StrOutputParser()
print("Analyzing video...")

response = chain.invoke({
    "analysis_request": "Describe what's happening in this video.",
    "video_data": encoded_video,
    "mime_type": "video/mp4"
})

print("Analysis completed")
print("\nResults:\n" + "-" * 40)
print(response)
