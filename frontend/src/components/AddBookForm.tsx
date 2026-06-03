import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createBook } from '../services/api';
import { BookPlus, Loader2 } from 'lucide-react';

const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  isbn: z.string().regex(/^(?:\d{10}|\d{13})$/, "ISBN must be 10 or 13 digits"),
  pages: z.number().min(1, "Must be at least 1 page"),
  rating: z.number().min(1).max(5, "Rating must be between 1 and 5"),
});

type BookFormValues = z.infer<typeof bookSchema>;

interface AddBookFormProps {
  onSuccess: () => void;
}

const AddBookForm = ({ onSuccess }: AddBookFormProps) => {
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      rating: 5,
    }
  });

  const onSubmit = async (data: BookFormValues) => {
    setServerError('');
    try {
      await createBook(data);
      reset();
      onSuccess();
    } catch (err: any) {
      setServerError(err.response?.data?.detail || "Failed to add book");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <BookPlus className="text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Add New Book</h2>
      </div>
      
      {serverError && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            {...register("title")}
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${errors.title ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            placeholder="e.g. The Lord of the Rings"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
          <input
            {...register("author")}
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${errors.author ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            placeholder="e.g. J.R.R. Tolkien"
          />
          {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ISBN (10 or 13 digits)</label>
          <input
            {...register("isbn")}
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${errors.isbn ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            placeholder="e.g. 9780544003415"
          />
          {errors.isbn && <p className="text-red-500 text-xs mt-1">{errors.isbn.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pages</label>
            <input
              type="number"
              {...register("pages", { valueAsNumber: true })}
              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${errors.pages ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            />
            {errors.pages && <p className="text-red-500 text-xs mt-1">{errors.pages.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
            <input
              type="number"
              {...register("rating", { valueAsNumber: true })}
              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${errors.rating ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            />
            {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Add Book'}
        </button>
      </form>
    </div>
  );
};

export default AddBookForm;
