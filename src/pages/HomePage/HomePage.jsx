import { useEffect, useState } from "react";
import MovieList from "../../components/MovieList/MovieList";
import { getTrendingMovies } from "../../services/api";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setIsLoading(true);
        // API servisinden trend filmleri çekiyoruz
        const data = await getTrendingMovies();
        setMovies(data);
      } catch (err) {
        setError("Filmler yüklenirken bir hata oluştu.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  return (
    <div className={styles.container}>
      <h1>Trending Today</h1>
      
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      
      {/* Filmler geldiyse MovieList bileşenine gönderiyoruz */}
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
}