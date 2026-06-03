import { useState, useEffect, useCallback } from 'react';
import { getBooks, searchBooks } from './services/api';
import type { PaginatedBooks } from './services/api';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import SearchBar from './components/SearchBar';
import { LibraryBig } from 'lucide-react';

function App() {
  const [data, setData] = useState<PaginatedBooks | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchBooks = useCallback(async (currentPage: number, query: string) => {
    setIsLoading(true);
    try {
      if (query.trim() === '') {
        const result = await getBooks(currentPage, 10);
        setData(result);
      } else {
        const result = await searchBooks(query, currentPage, 10);
        setData(result);
      }
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks(page, searchQuery);
  }, [page, searchQuery, fetchBooks]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page on new search
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleBookAdded = () => {
    // Refresh the list and go to the first page to see the new book
    setPage(1);
    fetchBooks(1, searchQuery);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg text-white shadow-sm">
                <LibraryBig className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900">BookTracker</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <AddBookForm onSuccess={handleBookAdded} />
          </div>

          {/* Right Column: List & Search */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Your Collection</h2>
              <SearchBar onSearch={handleSearch} />
            </div>
            
            <div className="h-[calc(100vh-220px)] min-h-[500px]">
              <BookList 
                data={data} 
                isLoading={isLoading} 
                onPageChange={handlePageChange} 
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
