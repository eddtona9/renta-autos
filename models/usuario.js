const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    required: true,
    enum: ["empleado", "encargado", "dueño"],
  },
});

module.exports = mongoose.model("Usuario", usuarioSchema);
