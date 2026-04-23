import axios from "axios";

const API_KEY = "6b7d993e";

export const fetchMoviesAPI = (query = "batman") => {
  return axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );
};

export const fetchMovieDetailsAPI = (id) => {
  return axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );
};