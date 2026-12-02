# Example 2: store the embeddings - split facts.txt into ~200 character chunks, embed them and save them in test_collection
import os
from dotenv import load_dotenv
from pymongo import MongoClient
from langchain_core.documents import Document
from langchain_text_splitters import CharacterTextSplitter
from langchain_mongodb import MongoDBAtlasVectorSearch
from embeddings import embeddings

load_dotenv()
MONGODB_URI = os.getenv("MONGODB_ATLAS_CLUSTER_URI")

client = MongoClient(MONGODB_URI)
DB_NAME = "test_db"
COLLECTION_NAME = "test_collection"
ATLAS_VECTOR_SEARCH_INDEX_NAME = "test-index-1"
MONGODB_COLLECTION = client[DB_NAME][COLLECTION_NAME]

vector_store = MongoDBAtlasVectorSearch(
    collection=MONGODB_COLLECTION,
    embedding=embeddings,
    index_name=ATLAS_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn="cosine",
)

# Start clean: re-embed everything on each run
MONGODB_COLLECTION.delete_many({})
print("Previous documents cleared")


# Load the text file as one Document
def load_text_document(file_path: str) -> list[Document]:
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()
    return [Document(page_content=text, metadata={"source": file_path})]


# Path is built from this script's folder, so you can run it from anywhere
docs = load_text_document(os.path.join(os.path.dirname(__file__), "facts.txt"))

# Split into chunks of about 200 characters
text_splitter = CharacterTextSplitter(
    separator="\n",
    chunk_size=200,
    chunk_overlap=0,
)
split_docs = text_splitter.split_documents(docs)

# Add the chunks to the vector store
print("Adding documents...")
vector_store.add_documents(split_docs)
print("Documents Added")

client.close()
