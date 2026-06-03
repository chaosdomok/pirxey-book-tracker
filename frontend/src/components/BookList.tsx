import type { Book, PaginatedBooks } from '../services/api';
import { Star, BookOpen, ArrowLeft, ArrowRight, Library } from 'lucide-react';

interface BookListProps {
  data: PaginatedBooks | null;
  isLoading: boolean;
  onPageChange: (newPage: number) => void;
}

const BookList = ({ data, isLoading, onPageChange }: BookListProps) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-500">Loading books...</p>
      </div>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center text-center">
        <Library className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">No books found</h3>
        <p className="text-gray-500 max-w-sm">
          We couldn't find any books matching your search. Try adding a new book to your collection.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
              <th className="p-4 font-medium">Title & Author</th>
              <th className="p-4 font-medium hidden md:table-cell">ISBN</th>
              <th className="p-4 font-medium text-center">Pages</th>
              <th className="p-4 font-medium text-center">Rating</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {data.items.map((book: Book) => (
              <tr key={book.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="p-4">
                  <div className="font-semibold text-gray-900">{book.title}</div>
                  <div className="text-gray-500 text-xs mt-1">{book.author}</div>
                </td>
                <td className="p-4 hidden md:table-cell text-gray-500 font-mono text-xs">
                  {book.isbn}
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-gray-600">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span>{book.pages}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium text-gray-700 ml-1">{book.rating}/5</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="mt-auto border-t border-gray-100 p-4 flex items-center justify-between bg-gray-50/50">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-900">{(data.page - 1) * data.size + 1}</span> to <span className="font-medium text-gray-900">{Math.min(data.page * data.size, data.total)}</span> of <span className="font-medium text-gray-900">{data.total}</span> books
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(data.page - 1)}
            disabled={data.page <= 1}
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            onClick={() => onPageChange(data.page + 1)}
            disabled={data.page >= data.pages}
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookList;
