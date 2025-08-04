const mongoose = require("mongoose");

const reservaSchema = new mongoose.Schema({
  id_reserva: { type: Number, required: true, unique: true },
  id_cliente: { type: Number, required: true },
  id_vehiculo: { type: Number, required: true },
  fecha_reserva: { type: Date, required: true },
  dias_renta: { type: Number, required: true },
  estado_reserva: { type: String, required: true },
});

module.exports = mongoose.model("Reserva", reservaSchema, "Reserva");
