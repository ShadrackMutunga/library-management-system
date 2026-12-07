import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useReadingList } from '../context/ReadingListContext';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { books, dispatch } = useReadingList();

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');

  const token = localStorage.getItem('token');
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [bookRes, reviewsRes] = await Promise.all([
          axios.get(`${API_URL}/books/${id}`),
          axios.get(`${API_URL}/reviews/book/${id}`)
        ]);
        setBook(bookRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError("Failed to fetch book details.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewMsg('');
    try {
      const res = await axios.post(`${API_URL}/reviews`, { bookId: parseInt(id), rating, comment }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReviews([res.data, ...reviews]);
      setComment('');
      setReviewMsg('Review added successfully!');
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Failed to add review.');
    }
  };

  if (loading) return <p className="text-gray-500 p-4">Loading book details...</p>;
  if (error) return <p className="text-red-500 p-4">{error}</p>;
  if (!book) return <p className="p-4">Book not found.</p>;

  const isInList = books.some((b) => b.id === book.id);

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <Link 
  to="/" 
  style={{ 
    display: 'block', 
    marginBottom: '20px', 
    textAlign: 'center',
    color: '#2980b9',
    textDecoration: 'none',
    fontWeight: '600'
  }}
>
  ← Back to Catalog
</Link>
      
      <h1 className="text-3xl font-bold">{book.title}</h1>
      <p className="text-xl text-gray-600 mb-6">by {book.author}</p>
      
      <div className="bg-gray-100 p-6 rounded-lg space-y-3">
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
        <p><strong>Description:</strong> {book.description || 'No description available.'}</p>
        <p><strong>Available Copies:</strong> {book.availableCopies} / {book.totalCopies}</p>
      </div>

      <button
        onClick={() => 
          isInList 
            ? dispatch({ type: 'REMOVE_BOOK', payload: book }) 
            : dispatch({ type: 'ADD_BOOK', payload: book })
        }
        className={`mt-6 px-6 py-2 rounded text-white ${isInList ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'}`}
      >
        {isInList ? 'Remove from Reading List' : 'Add to Reading List'}
      </button>

      {/* Reviews Section */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-bold mb-4">Reviews</h2>
        
        {token && (
          <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-gray-50 rounded border">
            <h3 className="font-bold mb-2">Write a Review</h3>
            {reviewMsg && <p className={`mb-2 ${reviewMsg.includes('success') ? 'text-green-600' : 'text-red-500'}`}>{reviewMsg}</p>}
            <div className="mb-2">
              <label className="block text-sm font-medium">Rating:</label>
              <select value={rating} onChange={(e) => setRating(parseInt(e.target.value))} className="p-2 border rounded w-full">
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{'⭐'.repeat(n)} ({n}/5)</option>)}
              </select>
            </div>
            <div className="mb-2">
              <label className="block text-sm font-medium">Comment:</label>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="p-2 border rounded w-full" rows="3"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit Review</button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="p-4 border rounded bg-white">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold">{review.user?.email || 'Anonymous'}</span>
                  <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
                <p className="text-xs text-gray-400 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookDetail;