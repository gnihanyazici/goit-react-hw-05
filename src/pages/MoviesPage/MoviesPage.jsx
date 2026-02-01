import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { searchMovies } from "../../services/api";
import MovieList from "../../components/MovieList/MovieList";
import styles from "./MoviesPage.module.css";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("query") ?? "";

  useEffect(() => {
    if (!searchQuery) return;
    
    // API isteği...
    const fetchMovies = async () => {
       // try-catch bloğu ve loading state'i eklemeyi unutma
       const results = await searchMovies(searchQuery);
       setMovies(results);
    };
    fetchMovies();
  }, [searchQuery]);

  const handleSubmit = (values, actions) => {
    if (!values.query.trim()) return;
    setSearchParams({ query: values.query });
    actions.resetForm();
  };

  return (
    <div className={styles.container}>
      <Formik initialValues={{ query: "" }} onSubmit={handleSubmit}>
        <Form className={styles.form}>
          <Field name="query" type="text" />
          <button type="submit">Search</button>
        </Form>
      </Formik>
      
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
}