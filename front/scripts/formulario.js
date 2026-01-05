// Esperamos a que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("peliculaForm");
  const btnLimpiar = document.getElementById("limpiar");

  // Función para limpiar inputs
  const limpiarFormulario = () => form.reset();

  // Función para validar y enviar formulario
  const enviarFormulario = async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const director = document.getElementById("director").value.trim();
    const anio = document.getElementById("anio").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const poster = document.getElementById("poster").value.trim();

    // Validación básica
    if (!titulo || !director || !anio || !genero) {
      alert("⚠️ Por favor, completa todos los campos antes de enviar.");
      return;
    }

    // Objeto con los datos que espera tu backend
    const nuevaPelicula = {
      title: titulo,
      director: director,
      year: Number(anio),
      genre: [genero], // el backend espera un array
      duration: "N/A",
      rate: 0,
      poster: poster ||
        "https://upload.wikimedia.org/wikipedia/commons/6/64/Poster_not_available.jpg",
    };

    try {
      const response = await axios.post("http://localhost:3000/movies", nuevaPelicula);
      console.log("✅ Película creada:", response.data);
      alert("🎬 Película creada exitosamente!");
      form.reset();
    } catch (error) {
      console.error(" Error al crear la película:", error);
      alert("Ocurrió un error al crear la película. Revisa la consola.");
    }
  };

  // Asignamos eventos
  btnLimpiar.addEventListener("click", limpiarFormulario);
  form.addEventListener("submit", enviarFormulario);
});

