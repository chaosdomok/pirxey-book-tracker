import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  pages: number;
  rating: number;
}

export interface PaginatedBooks {
  items: Book[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface BookCreate {
  title: string;
  author: string;
  isbn: string;
  pages: number;
  rating: number;
}

export const getBooks = async (page: number = 1, size: number = 10) => {
  const response = await api.get<PaginatedBooks>('/books/', { params: { page, size } });
  return response.data;
};

export const searchBooks = async (q: string, page: number = 1, size: number = 10) => {
  const response = await api.get<PaginatedBooks>('/books/search', { params: { q, page, size } });
  return response.data;
};

export const createBook = async (book: BookCreate) => {
  const response = await api.post<Book>('/books/', book);
  return response.data;
};
