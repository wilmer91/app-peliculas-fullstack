// renderCards.js
function renderCards(response, contenedor) {
  response.forEach((pelicula) => {
    const card = document.createElement("div");
    card.classList.add("pelicula");

    card.innerHTML = `
      <h2>${pelicula.title}</h2>
      <img src="${pelicula.poster}" alt="Poster de ${pelicula.title}" />
      <p><strong>Año:</strong> ${pelicula.year}</p>
      <p><strong>Director:</strong> ${pelicula.director}</p>
      <p><strong>Duración:</strong> ${pelicula.duration}</p>
      <p><strong>Género:</strong> ${pelicula.genre.join(", ")}</p>
      <p><strong>Rating:</strong> ${pelicula.rate}</p>
    `;

    contenedor.appendChild(card);
  });
}

// Exportamos la función para que index.js la use
module.exports = renderCards;

