export default function MovieCard({ movie, onClick }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR");
  };

  const vote = movie.vote_average.toFixed(1).replace(".", ",");

  return (
    <div className="movie-card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="vote-circle">{vote}</div>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <div className="movie-info">
        <div className="movie-title">{movie.title}</div>
        <div className="movie-date">{formatDate(movie.release_date)}</div>
      </div>
    </div>
  );
}
