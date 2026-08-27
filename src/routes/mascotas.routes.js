const { Routes, Router }= require("express");
const {obtenerMascota, obtenerMascotaPorId, crearMascota, actualizarMascota, eliminarMascota} = require("../controllers/mascotas.controller");
const router = Router();
//Peticiones enlazadas al controller
router.get("/mascotas",obtenerMascota);
router.get("/mascotas/:id", obtenerMascotaPorId);
router.post("/mascotas", crearMascota);
router.put("/mascotas/:id",actualizarMascota);
router.delete("/mascotas/:id",eliminarMascota);
module.exports = router;