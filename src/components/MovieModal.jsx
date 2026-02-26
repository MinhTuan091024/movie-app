import { useEffect, useState } from "react";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_API_KEY;

function MovieModal({ movie, onClose }) {
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    const fetchTrailer = async () => {
      const res = await fetch(
        `${BASE_URL}/movie/${movie.id}/videos?api_key=${API_KEY}`
      );
      const data = await res.json();

      const yt = data.results.find(
        v => v.type === "Trailer" && v.site === "YouTube"
      );

      setTrailer(yt);
    };

    fetchTrailer();
  }, [movie]);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 p-6 rounded-lg w-full max-w-3xl relative">

        <button onClick={onClose} className="absolute top-3 right-4 text-xl">✖</button>

        <h2 className="text-2xl mb-4">{movie.title}</h2>

        {trailer && (
          <iframe
            className="w-full aspect-video rounded-lg"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}

export default MovieModal;