const server = require("./src/server");
const dbCon = require("./src/config/dbCon");

dbCon()
  .then(() => {
    const PORT = 3000;
    server.listen(PORT, () => {
      console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error al conectar la base de datos:", err.message);
  });

