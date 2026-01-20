import axios from "axios";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZjI2YTcyNWE3NjU3ZTBmNDNlY2Y4NjczNzliNzgxNCIsIm5iZiI6MTc2ODkzNDg5Ny42MzkwMDAyLCJzdWIiOiI2OTZmY2RmMTNjNzMxNTJjNDljYWYwOWUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._Sk6FUqfrp21Nof3cX51xmKHks9BgOyzyhVDkLQNYJA";

axios.defaults.baseURL = "https://api.themoviedb.org/3";
axios.defaults.headers.common["Authorization"] = `Bearer ${ACCESS_TOKEN}`;

export const fetchTrendingMovies = async () => {
  const { data } = await axios.get("/trending/movie/day");
  return data.results;
};

export const searchMovies = async (query) => {
  const { data } = await axios.get(`/search/movie?query=${query}`);
  return data.results;
};

export const fetchMovieDetails = async (movieId) => {
  const { data } = await axios.get(`/movie/${movieId}`);
  return data;
};

export const fetchMovieCast = async (movieId) => {
  const { data } = await axios.get(`/movie/${movieId}/credits`);
  return data.cast;
};

export const fetchMovieReviews = async (movieId) => {
  const { data } = await axios.get(`/movie/${movieId}/reviews`);
  return data.results;
};

export const buildImgUrl = (path) => {
  if (path) {
    return `https://image.tmdb.org/t/p/w500/${path}`;
  }
  return "https://dummyimage.com/400x600/cdcdcd/000000.jpg&text=No+Photo";
};
