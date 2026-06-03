import uuid
from sqlalchemy import Column, String, Integer, Index
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base

class Book(Base):
    __tablename__ = "books"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String, nullable=False, index=True)
    author = Column(String, nullable=False, index=True)
    isbn = Column(String, unique=True, nullable=False)
    pages = Column(Integer, nullable=False)
    rating = Column(Integer, nullable=False)

# Explicitly create indexes for the 10M scale requirement
Index('idx_books_title_author', Book.title, Book.author)
