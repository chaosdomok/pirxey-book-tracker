from pydantic import BaseModel, Field, UUID4, validator
import re

class BookBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    author: str = Field(..., min_length=1, max_length=255)
    isbn: str = Field(..., min_length=10, max_length=17)
    pages: int = Field(..., gt=0)
    rating: int = Field(..., ge=1, le=5)

    @validator("isbn")
    def validate_isbn(cls, v):
        # Basic ISBN-10 or ISBN-13 format validation
        clean_isbn = re.sub(r'[-\s]', '', v)
        if not (len(clean_isbn) == 10 or len(clean_isbn) == 13) or not clean_isbn.isdigit():
            raise ValueError("Invalid ISBN format")
        return clean_isbn

class BookCreate(BookBase):
    pass

class BookResponse(BookBase):
    id: UUID4

    class Config:
        from_attributes = True

class PaginatedBooksResponse(BaseModel):
    items: list[BookResponse]
    total: int
    page: int
    size: int
    pages: int
