# Exercise 1: few-shot sentiment analysis for a different use case - food delivery app reviews (Positive, Negative, Mixed or Neutral), type 'quit' to exit
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

# More examples, covering every label and a few tricky cases (Malay / Manglish, sarcasm, mixed feelings)
examples = [
    {"review": "Rider was super fast and the nasi lemak was still hot. Will order again!", "sentiment": "Positive"},
    {"review": "Waited 1 hour 20 minutes and the food came cold. Refund pls.", "sentiment": "Negative"},
    {"review": "Food was sedap but the rider couldn't find my condo and called me 5 times.", "sentiment": "Mixed"},
    {"review": "Ordered teh tarik and roti canai. Arrived on time.", "sentiment": "Neutral"},
    {"review": "Wow, only 2 hours for a burger. Amazing service as usual.", "sentiment": "Negative"},
    {"review": "Packaging tak bocor, portion banyak, harga ok. Puas hati!", "sentiment": "Positive"},
    {"review": "App keeps crashing at checkout but the promo code saved me RM10.", "sentiment": "Mixed"},
]

example_prompt = PromptTemplate(
    input_variables=["review", "sentiment"],
    template="Food Delivery Review: {review}\nSentiment: {sentiment}"
)

prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix=(
        "You analyze customer reviews for a Malaysian food delivery app. Reviews may mix English and Malay.\n"
        "Watch out for sarcasm. If a review has both good and bad points, answer Mixed.\n"
        "Respond with ONLY ONE WORD: Positive, Negative, Mixed, or Neutral.\n"
    ),
    suffix="Food Delivery Review: {input}\nSentiment:",
    input_variables=["input"]
)

chain = prompt | llm | StrOutputParser()

print("Food Delivery Review Sentiment Analyzer (type 'quit' to exit)")
while True:
    review = input("Enter review: ").strip()
    if not review:
        continue
    if review.lower() == 'quit':
        break
    try:
        response = chain.invoke({"input": review})
        print(response.strip())
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
