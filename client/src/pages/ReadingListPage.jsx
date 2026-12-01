import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';
import BookCard from '../components/BookCard';

function ReadingListPage() {
  const { books, dispatch } = useReadingList();

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Reading List</h1>
        {books.length > 0 && (
          <button
            onClick={() => dispatch({ type: 'CLEAR_LIST' })}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear List
          </button>
        )}
      </div>

      {books.length === 0 ? (
        <p className="text-gray-500">Your reading list is empty. <Link to="/" className="text-blue-600 hover:underline">Browse the catalog</Link>.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ReadingListPage;