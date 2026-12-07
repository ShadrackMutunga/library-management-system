import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  // Fetch genres for the dropdown filter
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/genres`)
      .then(res => setGenres(res.data))
      .catch(err => console.error("Failed to load genres", err));
  }, []);

    return (
    <div>
      <h1>Library Catalog</h1>

      <div className="search-container">
        <SearchBar onSearch={setSearch} />
        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
      </div>

      <BookGrid search={search} genreId={genreId} />
    </div>
  );
}

export default HomePage;