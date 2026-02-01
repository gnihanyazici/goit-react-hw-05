import { useEffect, useState, useRef, Suspense } from "react";
import { useParams, useLocation, Link, Outlet } from "react-router-dom";
import { getMovieDetails, getImageUrl } from "../../services/api";
import styles from "./MovieDetailsPage.module.css";

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const location = useLocation();
  
  // Konum bilgisini hafızada tutuyoruz. Eğer state yoksa '/movies' varsayılan olur.
  const backLinkRef = useRef(location.state?.from ?? "/movies");

  useEffect(() => {
    // API isteği ile film detaylarını çek...
    const fetchDetails = async () => {
        try {
            const data = await getMovieDetails(movieId);
            setMovie(data);
        } catch (error) {
            console.log(error);
        }
    };
    fetchDetails();
  }, [movieId]);

  if (!movie) return <div>Loading details...</div>;

  return (
    <div className={styles.container}>
      {/* useRef'teki değeri kullanarak geri dönme linki */}
      <Link to={backLinkRef.current} className={styles.btnBack}>Go back</Link>
      
      <div className={styles.movieInfo}>
        <img src={getImageUrl(movie.poster_path)} alt={movie.title} />
        <div>
           <h1>{movie.title} ({movie.release_date.split('-')[0]})</h1>
           <p>User Score: {Math.round(movie.vote_average * 10)}%</p>
           <h3>Overview</h3>
           <p>{movie.overview}</p>
           <h3>Genres</h3>
           <p>{movie.genres.map(g => g.name).join(" ")}</p>
        </div>
      </div>

      <div className={styles.additional}>
        <h3>Additional information</h3>
        <ul>
          <li><Link to="cast">Cast</Link></li>
          <li><Link to="reviews">Reviews</Link></li>
        </ul>
      </div>

      <Suspense fallback={<div>Loading sub-component...</div>}>
        <Outlet />
      </Suspense>
    </div>
  );
}