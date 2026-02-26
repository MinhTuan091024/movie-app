import MovieCard from "./MovieCard";
import Skeleton from "./Skeleton";

function MovieList({ title, data = [], loading, onSelect, favorites, toggleFavorite }) {
  return (
    <div className="px-6 mb-10">
      <h2 className="text-xl mb-4">{title}</h2>

      <div className="flex space-x-4 overflow-x-auto">
        {loading
          ? Array(6).fill().map((_, i) => <Skeleton key={i} />)
          : data.slice(0, 10).map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => onSelect(movie)}
                onFavorite={toggleFavorite}
                isFavorite={favorites.some(f => f.id === movie.id)}
              />
            ))
        }
      </div>
    </div>
  );
}

export default MovieList;