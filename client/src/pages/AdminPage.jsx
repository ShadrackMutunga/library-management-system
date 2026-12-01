import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPage() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reqRes, bookRes] = await Promise.all([
          axios.get(`${API_URL}/borrow-requests`, { headers }),
          axios.get(`${API_URL}/bookings`, { headers })
        ]);
        setRequests(reqRes.data);
        setBookings(bookRes.data);
      } catch (err) {
        setError('Failed to load admin data. (Are you logged in as a Librarian?)');
      }
    };
    fetchData();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API_URL}/borrow-requests/${id}`, { status }, { headers });
      setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Borrow Requests Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Borrow Requests</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Book</th>
                <th className="p-2 border">User</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Fine</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="text-center">
                  <td className="p-2 border">{req.id}</td>
                  <td className="p-2 border">{req.book.title}</td>
                  <td className="p-2 border">{req.user.email}</td>
                  <td className="p-2 border font-bold">{req.status}</td>
                  <td className="p-2 border">${req.fineAmount.toFixed(2)}</td>
                  <td className="p-2 border space-x-2">
                    {req.status === 'PENDING' && (
                      <>
                        <button onClick={() => updateStatus(req.id, 'APPROVED')} className="bg-green-500 text-white px-2 py-1 rounded text-sm">Approve</button>
                        <button onClick={() => updateStatus(req.id, 'REJECTED')} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Reject</button>
                      </>
                    )}
                    {req.status === 'APPROVED' && (
                      <button onClick={() => updateStatus(req.id, 'BORROWED')} className="bg-blue-500 text-white px-2 py-1 rounded text-sm">Mark Borrowed</button>
                    )}
                    {req.status === 'BORROWED' && (
                      <button onClick={() => updateStatus(req.id, 'RETURNED')} className="bg-yellow-500 text-white px-2 py-1 rounded text-sm">Mark Returned</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bookings Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Space Bookings</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Space</th>
                <th className="p-2 border">User</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Time</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((book) => (
                <tr key={book.id} className="text-center">
                  <td className="p-2 border">{book.id}</td>
                  <td className="p-2 border">{book.space.name}</td>
                  <td className="p-2 border">{book.user.email}</td>
                  <td className="p-2 border">{new Date(book.date).toLocaleDateString()}</td>
                  <td className="p-2 border">{new Date(book.startTime).toLocaleTimeString()} - {new Date(book.endTime).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminPage;