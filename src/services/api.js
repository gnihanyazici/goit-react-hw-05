import axios from "axios";

const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0M2JkNGM1N2VkZGVmMDkyNzE5YmE5NjY1OTY1MDJlYyIsIm5iZiI6MTc2OTkyMzI1OS4xMTM5OTk4LCJzdWIiOiI2OTdlZTJiYjdiNDJkMDA5NTQ4NGNiZGQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.3ehXLoW7lvtEOrpNGaHCkp7arsCSwp53GkW9JihNFLE"; 
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
});

export const getTrendingMovies = async () => {
  const { data } = await api.get("/trending/movie/day");
  return data.results;
};

export const searchMovies = async (query) => {
  const { data } = await api.get("/search/movie", {
    params: { query, include_adult: false },
  });
  return data.results;
};

export const getMovieDetails = async (movieId) => {
  const { data } = await api.get(`/movie/${movieId}`);
  return data;
};

export const getMovieCast = async (movieId) => {
  const { data } = await api.get(`/movie/${movieId}/credits`);
  return data.cast;
};

export const getMovieReviews = async (movieId) => {
  const { data } = await api.get(`/movie/${movieId}/reviews`);
  return data.results;
};

// Resim URL'si oluşturucu helper
export const getImageUrl = (path) => {
  return path 
    ? `https://image.tmdb.org/t/p/w500${path}` 
    : "https://via.placeholder.com/500x750?text=No+Image";
};