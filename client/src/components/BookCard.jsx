import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { dispatch } = useReadingList();

  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white">
      <Link to={`/books/${book.id}`} className="text-blue-600 hover:underline">
        <h3 className="text-xl font-bold">{book.title}</h3>
      </Link>
      <p className="text-gray-600">by {book.author}</p>
      <p className="text-sm text-gray-500 mt-2">Genre: {book.genre?.name || 'Unknown'}</p>
      
      <button
        onClick={() => dispatch({ type: 'ADD_BOOK', payload: book })}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 text-sm"
      >
        Add to Reading List
      </button>
    </div>
  );
}

export default BookCard;