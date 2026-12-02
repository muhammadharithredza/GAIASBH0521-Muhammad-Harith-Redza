# Example 2 (database.py): same as 7.1.2 - Cloud SQL connection; on Cloud Run the settings come from --set-env-vars and Secret Manager instead of .env
from pathlib import Path

from google.cloud.sql.connector import Connector
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# macOS only: if you get an SSL / certificate error, uncomment the two lines below (and pip install certifi)
# import os, certifi
# os.environ.setdefault("SSL_CERT_FILE", certifi.where())


class Settings(BaseSettings):
    # no defaults - fails fast if .env is missing any of these
    DB_USER: str
    DB_PASS: str
    DB_NAME: str
    INSTANCE_CONNECTION_NAME: str
    model_config = SettingsConfigDict(env_file=Path(__file__).parent / ".env")


settings = Settings()  # type: ignore

connector = Connector()


def getconn():
    return connector.connect(
        settings.INSTANCE_CONNECTION_NAME,
        "pg8000",
        user=settings.DB_USER,
        password=settings.DB_PASS,
        db=settings.DB_NAME,
    )


# Production connection baseline
engine = create_engine(
    "postgresql+pg8000://",
    creator=getconn,
    pool_size=5, max_overflow=10, pool_recycle=3600, pool_timeout=30,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
