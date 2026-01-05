const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const server = express();

// Middlewares
server.use(morgan("dev"));
server.use(cors());
server.use(express.json());

// Rutas
const moviesRouter = require("./routes/movies");
server.use("/movies", moviesRouter);

module.exports = server;


