const renderCards = require("./renderCards");
const axios = require("axios"); // ① Importar axios

document.addEventListener("DOMContentLoaded", () => {
  // const URL = "https://students-api.up.railway.app/movies";
  const URL = "http://localhost:3000/movies";
  const contenedor = document.querySelector(".contenedor-peliculas");

  // ② Petición con axios usando promesas
  axios
    .get(URL)
    .then((response) => {
      console.log("response", response.data); // ③ Los datos vienen en response.data
      renderCards(response.data, contenedor);
    })
    .catch((error) => {
      console.error("Error al obtener las películas:", error);
    });
});
