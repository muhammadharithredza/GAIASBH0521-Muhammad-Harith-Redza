# Exercise 1: create a second vector store (test_collection_pdf with index test-index-pdf) using Example 1 as the guide - Atlas should then list two vector indexes
import os
from dotenv import load_dotenv
from pymongo import MongoClient
from langchain_mongodb import MongoDBAtlasVectorSearch
from embeddings import embeddings

load_dotenv()
MONGODB_URI = os.getenv("MONGODB_ATLAS_CLUSTER_URI")

# Connect to MongoDB
client = MongoClient(MONGODB_URI)

# Define database and collection names (new collection and index for the PDF)
DB_NAME = "test_db"
COLLECTION_NAME = "test_collection_pdf"
ATLAS_VECTOR_SEARCH_INDEX_NAME = "test-index-pdf"
MONGODB_COLLECTION = client[DB_NAME][COLLECTION_NAME]

# Instantiate the vector store
vector_store = MongoDBAtlasVectorSearch(
    collection=MONGODB_COLLECTION,
    embedding=embeddings,
    index_name=ATLAS_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn="cosine",
)

# Create the vector search index
print("Creating vector search index...")
vector_store.create_vector_search_index(
    dimensions=768, wait_until_complete=60
)
print("Vector Store Created!")

client.close()
