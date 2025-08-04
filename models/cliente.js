const moongose = require("mongoose");

const clienteSchema = new moongose.Schema({
  id_cliente: { type: Number, required: true, unique: true },
  apellido: { type: String, required: true },
  nombre: { type: String, required: true },
  direccion: { type: String, required: true },
  nro_documento: { type: String, required: true },
  profesion: { type: String, required: true },
  nro_licencia: { type: String, required: true },
});

module.exports = moongose.model("Cliente", clienteSchema, "Cliente");
