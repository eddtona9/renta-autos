const mongoose = require("mongoose");

const vehiculoSchema = new mongoose.Schema({
  id_vehiculo: { type: Number, required: true, unique: true },
  codigo: { type: String, required: true },
  descripcion: { type: String, required: true },
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  estado: { type: String, required: true },
});

module.exports = mongoose.model("Vehiculo", vehiculoSchema, "Vehiculo");
