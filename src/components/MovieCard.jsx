function MovieCard({ movie, onClick, onFavorite, isFavorite }) {
  return (
    <div className="relative w-[140px] sm:w-[160px] md:w-[180px] flex-shrink-0">
      <img
        onClick={onClick}
        src={`${import.meta.env.VITE_IMG_URL}${movie.poster_path}`}
        className="rounded-lg cursor-pointer hover:scale-105 transition"
      />

      <button
        onClick={() => onFavorite(movie)}
        className="absolute top-2 right-2 text-lg"
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <p className="mt-2 text-sm">{movie.title}</p>
      <p className="text-yellow-400 text-sm">⭐ {movie.vote_average.toFixed(1)}</p>
    </div>
  );
}

export default MovieCard;