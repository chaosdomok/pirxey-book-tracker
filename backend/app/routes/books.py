from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.schemas import BookCreate, BookResponse, PaginatedBooksResponse
from app import crud
import math

router = APIRouter()

@router.post("/", response_model=BookResponse, status_code=status.HTTP_201_CREATED)
async def create_book(book: BookCreate, db: AsyncSession = Depends(get_db)):
    db_book = await crud.get_book_by_isbn(db, isbn=book.isbn)
    if db_book:
        raise HTTPException(status_code=400, detail="ISBN already registered")
    return await crud.create_book(db=db, book=book)

@router.get("/", response_model=PaginatedBooksResponse)
async def read_books(page: int = Query(1, ge=1), size: int = Query(10, ge=1, le=100), db: AsyncSession = Depends(get_db)):
    skip = (page - 1) * size
    result = await crud.get_books(db, skip=skip, limit=size)
    total_pages = math.ceil(result["total"] / size) if result["total"] > 0 else 1
    return {
        "items": result["items"],
        "total": result["total"],
        "page": page,
        "size": size,
        "pages": total_pages
    }

@router.get("/search", response_model=PaginatedBooksResponse)
async def search_books(q: str = Query(..., min_length=1), page: int = Query(1, ge=1), size: int = Query(10, ge=1, le=100), db: AsyncSession = Depends(get_db)):
    skip = (page - 1) * size
    result = await crud.search_books(db, query=q, skip=skip, limit=size)
    total_pages = math.ceil(result["total"] / size) if result["total"] > 0 else 1
    return {
        "items": result["items"],
        "total": result["total"],
        "page": page,
        "size": size,
        "pages": total_pages
    }
