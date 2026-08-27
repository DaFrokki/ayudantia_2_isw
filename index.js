const express = require("express");
const mascotasRoutes = require("./src/routes/mascotas.routes");
const PORT = 3000;
const app = express();
//Middleware para procesar json en el cuerpo de la peticion
app.use(express.json());
app.use("/api",mascotasRoutes);
app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});