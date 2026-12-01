import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { books } = useReadingList();
  const token = localStorage.getItem('token');

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-300">Catalog</Link>
        {token && (
          <>
            <Link to="/space-booking" className="hover:text-gray-300">Book Space</Link>
            <Link to="/admin" className="hover:text-gray-300 text-yellow-400">Admin</Link>
          </>
        )}
      </div>
      <div className="flex gap-4 items-center">
        <Link to="/reading-list" className="hover:text-gray-300">
          Reading List ({books.length})
        </Link>
        {token ? (
          <button 
            onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}
            className="text-sm bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="text-sm bg-blue-500 px-3 py-1 rounded hover:bg-blue-600">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;