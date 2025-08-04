const mongoose = require("mongoose");

const reparacionSchema = new mongoose.Schema({
  id_reparacion: { type: Number, required: true, unique: true },
  id_vehiculo: { type: Number, required: true },
  fecha: { type: Date, required: true },
  motivo: { type: String, required: true },
  costo: { type: Number, required: true },
  dias_fuera_servicio: { type: Number, required: true },
});

module.exports = mongoose.model("Reparacion", reparacionSchema, "Reparacion");
