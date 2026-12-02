# Exercise 1: video analytics with different analysis requests (detailed summary, short bullets, timecodes, summary + quiz) - pick one from the menu
# Uses the same video as Example 1: videos/sample-video.mp4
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

video_file_path = os.path.join(os.path.dirname(__file__), "videos", "sample-video.mp4")
with open(video_file_path, "rb") as video_file:
    encoded_video = base64.b64encode(video_file.read()).decode()

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert video analyst. Analyze videos carefully and provide detailed descriptions."),
    ("human", [
        {"type": "text", "text": "{analysis_request}"},
        {"type": "media", "data": "{video_data}", "mime_type": "{mime_type}"}
    ])
])

chain = prompt | llm | StrOutputParser()

ANALYSIS_REQUESTS = {
    "1": "Give a detailed summary of this video.",
    "2": "Summarize this video in a few short bullets.",
    "3": "Generate a paragraph that summarizes this video, with corresponding timecodes.",
    "4": "Summarize this video. Then create a quiz with an answer key based on the information in this video.",
}

while True:
    print("\nChoose an analysis request:")
    for key, request in ANALYSIS_REQUESTS.items():
        print(f"  {key}. {request}")
    print("  5. Type my own request")
    choice = input("Enter 1-5 (or 'quit' to exit): ").strip()

    if choice.lower() == "quit":
        break
    if choice == "5":
        analysis_request = input("Your request: ").strip()
        if not analysis_request:
            continue
    elif choice in ANALYSIS_REQUESTS:
        analysis_request = ANALYSIS_REQUESTS[choice]
    else:
        print("Please enter a number from 1 to 5.")
        continue

    print("Analyzing video...")
    try:
        response = chain.invoke({
            "analysis_request": analysis_request,
            "video_data": encoded_video,
            "mime_type": "video/mp4"
        })
        print("\nResults:\n" + "-" * 40)
        print(response)
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
