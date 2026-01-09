import { useEffect, useState } from "react"
import Search from "./components/Search"
import Spinner from "./components/Spinner"
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import { getTrendingMovies, updateSearchCount } from "./config/appwrite";
const API_BASE_URL: string = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const API = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [errorMessage, setErrorMessage] = useState<string>("");

  const [movieList, setMovieList] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]); //prevent making too many request

  const fetchData = async (query = '') => {//fetch api

    setIsLoading(true);
    setErrorMessage('');

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`//accept space and unique charactor
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API);

      if (!response.ok) {
        throw new Error('failed to fetch movies!');
      }

      const data = await response.json();

      if (!data.results) {
        setErrorMessage(data.Error || 'Failed to fetch movies!');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
      if (query && data.results.length > 0) {
        updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error(`Cannot Find Your Mom! ${error}`);
      setErrorMessage("Can not fetch data");
    } finally {
      setIsLoading(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const listTrendingMovies = await getTrendingMovies();
      console.log(listTrendingMovies);
      setTrendingMovies(listTrendingMovies);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchData(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, [])

  return (
    <>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero-img.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle
          </h1>
        </header>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>
            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt="" />

                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2 className="mt-10">All Movies</h2>
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map(movies => (
                <MovieCard key={movies.id} movie={movies} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </>

  )
}

export default App
