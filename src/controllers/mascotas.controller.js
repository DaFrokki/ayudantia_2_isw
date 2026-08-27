let mascotas = [
    {id:1,nombre:"Chocolito", especie:"Perro", edad:3,adoptado:false},
    {id:2,nombre:"Larry", especie:"Gato", edad:2,adoptado:false}
];
const obtenerMascota = (req,res) => {
    res.json(mascotas);
};
const obtenerMascotaPorId = (req,res) => {
    const id = parseInt(req.params.id);
    const mascota = mascotas.find((b) => b.id === id);
    if(!mascota){
        return res.status(404).json({mensaje:"Mascota no encontrada"})
    }
    res.status(201).json(mascota);
};
const crearMascota = (req,res) => {
    const {nombre,especie,edad,adoptado} = req.body;
    if(!nombre || !especie){
        return res.status(400).json({mensaje:"Nombre y especie son obligatorios"});
    }
    const nuevaMascota = {
        id: mascotas.length > 0 ? mascotas[mascotas.length-1].id + 1 : 1,
        nombre,
        especie,
        edad,
        adoptado
    };
    mascotas.push(nuevaMascota);
    res.status(201).json(nuevaMascota);
};
const actualizarMascota = (req,res) => {
    const id = parseInt(req.params.id);
    const{nombre,especie,edad,adoptado} = req.body;
    const index = mascotas.findIndex((b) => b.id === id);
    if (index === -1){return res.status(404).json({mensaje:"Mascota no encontrada"})};
    mascotas[index] = {
        ...mascotas[index],
        nombre:nombre || mascotas[index].nombre,
        especie:especie || mascotas[index].especie,
        edad:edad || mascotas[index].edad,
        adoptado:adoptado || mascotas[index].adoptado
    };
    res.json(mascotas[index]);
};
const eliminarMascota = (req,res)=>{
    const id=parseInt(req.params.id);
    const index = mascotas.findIndex((b) => b.id === id);
    if (index === -1){return res.status(404).json({mensaje:"Mascota no encontrada"})};
    mascotas = mascotas.filter((b) => b.id !== id);
    res.json({mensaje:"Mascota eliminada correctamente"});
};
module.exports = {obtenerMascota,obtenerMascotaPorId,crearMascota,actualizarMascota,eliminarMascota};