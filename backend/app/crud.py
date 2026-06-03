from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, or_
from app.models import Book
from app.schemas import BookCreate

async def create_book(db: AsyncSession, book: BookCreate):
    db_book = Book(**book.model_dump())
    db.add(db_book)
    await db.commit()
    await db.refresh(db_book)
    return db_book

async def get_book_by_isbn(db: AsyncSession, isbn: str):
    result = await db.execute(select(Book).where(Book.isbn == isbn))
    return result.scalars().first()

async def get_books(db: AsyncSession, skip: int = 0, limit: int = 10):
    # Get total count
    total_result = await db.execute(select(func.count(Book.id)))
    total = total_result.scalar_one()

    # Get paginated results
    result = await db.execute(select(Book).offset(skip).limit(limit))
    items = result.scalars().all()
    
    return {"items": items, "total": total}

async def search_books(db: AsyncSession, query: str, skip: int = 0, limit: int = 10):
    search_pattern = f"%{query}%"
    stmt = select(Book).where(
        or_(
            Book.title.ilike(search_pattern),
            Book.author.ilike(search_pattern)
        )
    )
    
    # Get total count
    total_result = await db.execute(select(func.count(Book.id)).select_from(stmt.subquery()))
    total = total_result.scalar_one()
    
    # Get paginated results
    result = await db.execute(stmt.offset(skip).limit(limit))
    items = result.scalars().all()
    
    return {"items": items, "total": total}
