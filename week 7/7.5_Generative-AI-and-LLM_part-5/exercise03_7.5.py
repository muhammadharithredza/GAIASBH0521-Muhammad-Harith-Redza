# Exercise 3: webpage summaries in different styles (bullet points, key takeaways, Q&A, one paragraph for a 10-year-old) using the url_context tool
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    google_api_key=os.getenv("GEMINI_API_KEY")
)

llm_with_url = llm.bind_tools([{"url_context": {}}])
chain = llm_with_url | StrOutputParser()

SUMMARY_STYLES = {
    "1": ("Bullet points", "Summarize this page in 5 concise bullet points: {url}"),
    "2": ("Key takeaways", "Read this page and list the 3 most important key takeaways, each with one sentence explaining why it matters: {url}"),
    "3": ("Q&A", "Read this page and write 4 question-and-answer pairs that cover its main points. Format each as 'Q: ...' then 'A: ...': {url}"),
    "4": ("Explain like I'm 10", "Explain what this page is about in one short paragraph that a 10-year-old can understand: {url}"),
}

url = input("Enter a public webpage URL (blank = Google Gemini blog post): ").strip()
if not url:
    url = "https://blog.google/technology/ai/google-gemini-ai"
if not url.startswith("http"):
    url = "https://" + url   # the tool needs the full URL, including the protocol

while True:
    print("\nChoose a summary style:")
    for key, (name, _) in SUMMARY_STYLES.items():
        print(f"  {key}. {name}")
    choice = input("Enter 1-4 (or 'quit' to exit): ").strip()
    if choice.lower() == "quit":
        break
    if choice not in SUMMARY_STYLES:
        print("Please enter 1, 2, 3 or 4.")
        continue

    name, template = SUMMARY_STYLES[choice]
    try:
        response = chain.invoke([HumanMessage(content=template.format(url=url))])
        print(f"\n--- {name} ---\n{response}")
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
