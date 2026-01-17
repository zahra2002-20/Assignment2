import { useState } from "react";
import MovieItem from "./components/MovieItem";

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [filter, setFilter] = useState("All");

  // Add movie
  const addMovie = () => {
    if (!title.trim()) return;

    const newMovie = {
      id: crypto.randomUUID(),
      title,
      genre,
      watched: false,
    };

    setMovies([...movies, newMovie]);
    setTitle("");
  };

  // Toggle watched
  const toggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  };

  // Delete movie
  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  // Derived state
  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = totalMovies - watchedCount;

  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>🎬 Movie Watchlist</h2>

      {/* Add Movie Form */}
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
        <option>Sci-Fi</option>
      </select>

      <button onClick={addMovie}>Add Movie</button>

      <hr />

      {/* Filters */}
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Watched")}>Watched</button>
      <button onClick={() => setFilter("Unwatched")}>Unwatched</button>

      <hr />

      {/* Movies List */}
      {filteredMovies.length === 0 ? (
        <p>No movies found. Add one!</p>
      ) : (
        filteredMovies.map((movie) => (
          <MovieItem
            key={movie.id}
            movie={movie}
            onToggle={toggleWatched}
            onDelete={deleteMovie}
          />
        ))
      )}

      {/* Summary */}
      <hr />
      <p>Total: {totalMovies}</p>
      <p>Watched: {watchedCount}</p>
      <p>Unwatched: {unwatchedCount}</p>

      {totalMovies > 0 && watchedCount === totalMovies && (
        <p>🎉 You watched everything!</p>
      )}
    </div>
  );
}

export default App;
