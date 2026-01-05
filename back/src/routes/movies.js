const express = require("express");
const {
  getMoviesController,
  createMovieController,
} = require("../controllers/moviesController");

const router = express.Router();

// Endpoint para obtener todas las películas (GET)
router.get("/", getMoviesController);

// Endpoint para crear una nueva película (POST)
router.post("/", createMovieController);

module.exports = router;
