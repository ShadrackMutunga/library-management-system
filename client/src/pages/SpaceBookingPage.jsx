import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would POST to your API here.
    setMessage(`Booking confirmed for ${space} on ${date} from ${startTime} to ${endTime}.`);
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-4">Book a Study Space</h2>
      {message && <p className="text-green-600 mb-4">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select a space...</option>
          <option value="Room 101">Room 101</option>
          <option value="Room 102">Room 102</option>
          <option value="Study Hall A">Study Hall A</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <div className="flex gap-2">
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;