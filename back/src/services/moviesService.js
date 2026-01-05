// src/services/moviesService.js
const Movie = require("../models/movieModel");

// Obtener todas las películas
const getAllMovies = async () => {
  const movies = await Movie.find();
  return movies;
};

// Crear una nueva película
const createMovie = async (movieData) => {
  const newMovie = await Movie.create(movieData);
  return newMovie;
};

module.exports = {
  getAllMovies,
  createMovie,
};

