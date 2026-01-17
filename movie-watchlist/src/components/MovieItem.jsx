function MovieItem({ movie, onToggle, onDelete }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <strong>{movie.title}</strong> ({movie.genre}) —{" "}
      {movie.watched ? "Watched ✅" : "Unwatched ❌"}
      <br />
      <button onClick={() => onToggle(movie.id)}>Toggle Watched</button>
      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </div>
  );
}

export default MovieItem;
