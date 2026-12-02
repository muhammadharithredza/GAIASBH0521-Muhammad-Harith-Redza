# Example 1 (database.py, same as 6.2): PostgreSQL connection with SQLAlchemy - reads the details from .env and uses connection pooling
import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Load environment variables from the .env file (it is found by searching up from this folder)
load_dotenv()

# PostgreSQL connection details
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_NAME = os.getenv("DB_NAME")

# Database URL
DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(
    DATABASE_URL,
    pool_size=5,         # connections kept open and ready
    max_overflow=10,     # extra temporary connections during traffic spikes
    pool_timeout=30,     # seconds to wait for a free connection before giving up
    pool_recycle=1800,   # replace connections every 30 minutes so they never go stale
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
