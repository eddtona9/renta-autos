const mongoose = require("mongoose");

const alquilerSchema = new mongoose.Schema({
  id_alquiler: { type: Number, required: true, unique: true },
  id_cliente: { type: Number, required: true },
  id_vehiculo: { type: Number, required: true },
  fecha_renta: { type: Date, required: true },
  dias_renta: { type: Number, required: true },
  kilometraje_inicio: { type: Number, required: true },
  kilometraje_fin: { type: Number, required: true },
  tanque_lleno: { type: Boolean, required: true },
  estado_devolucion: { type: String, required: true },
});

module.exports = mongoose.model("Alquiler", alquilerSchema, "Alquiler");
