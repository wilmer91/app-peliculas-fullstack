// src/controllers/moviesController.js
const { getAllMovies, createMovie } = require("../services/moviesService");

// Obtener todas las películas
const getMoviesController = async (req, res) => {
  try {
    const movies = await getAllMovies();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener las películas" });
  }
};

// Crear una nueva película
const createMovieController = async (req, res) => {
  try {
    const { title, year, director, duration, genre, rate, poster } = req.body;

    const newMovie = await createMovie({
      title,
      year,
      director,
      duration,
      genre,
      rate,
      poster,
    });

    res.status(201).json({
      message: "Película creada correctamente",
      data: newMovie,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al crear la película",
      error: error.message,
    });
  }
};

module.exports = {
  getMoviesController,
  createMovieController,
};


