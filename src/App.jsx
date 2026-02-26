import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";
import useDebounce from "./hooks/useDebounce";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [movies, setMovies] = useState({
    popular: [],
    topRated: [],
    upcoming: [],
    nowPlaying: []
  });

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [searchResults, setSearchResults] = useState([]);

  // Lưu favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Fetch phim ban đầu từ API 
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);

        const urls = [
          `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=vi`,
          `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=vi`,
          `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=vi`,
          `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=vi`
        ];

        const responses = await Promise.all(urls.map(url => fetch(url)));
        const data = await Promise.all(responses.map(res => res.json()));

        setMovies({
          popular: data[0].results,
          topRated: data[1].results,
          upcoming: data[2].results,
          nowPlaying: data[3].results
        });

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  // SEARCH
  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setSearchResults([]);
      return;
    }

    const controller = new AbortController();

    const fetchSearch = async () => {
      try {
        setSearchLoading(true);

        const res = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${debouncedSearch}&language=vi`,
          { signal: controller.signal }
        );

        const data = await res.json();
        setSearchResults(data.results || []);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setSearchLoading(false);
      }
    };

    fetchSearch();
    return () => controller.abort();
  }, [debouncedSearch]);

  const toggleFavorite = (movie) => {
    setFavorites(prev =>
      prev.find(m => m.id === movie.id)
        ? prev.filter(m => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  // HOME PAGE CONTENT 
  const HomePage = () => (
    <>
      <Banner />

      {debouncedSearch ? (
        <MovieList
          title={`Kết quả tìm kiếm: "${debouncedSearch}"`}
          data={searchResults}
          loading={searchLoading}
          onSelect={setSelectedMovie}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      ) : (
        <>
          <MovieList
            title="Popular"
            data={movies.popular}
            loading={loading}
            onSelect={setSelectedMovie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />

          <MovieList
            title="Top Rated"
            data={movies.topRated}
            loading={loading}
            onSelect={setSelectedMovie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />

          <MovieList
            title="Upcoming"
            data={movies.upcoming}
            loading={loading}
            onSelect={setSelectedMovie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />

          <MovieList
            title="Now Playing"
            data={movies.nowPlaying}
            loading={loading}
            onSelect={setSelectedMovie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </>
      )}
    </>
  );

  return (
    <BrowserRouter>
      <div className={
        darkMode
          ? "bg-black text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }>

        <Header
          darkMode={darkMode}
          toggleDark={() => setDarkMode(!darkMode)}
          search={search}
          setSearch={setSearch}
        />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}

        <Footer darkMode={darkMode} />
      </div>
    </BrowserRouter>
  );
}

export default App;