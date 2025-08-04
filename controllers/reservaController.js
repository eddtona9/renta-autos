const Reserva = require("../models/reserva");

exports.getReservas = async (req, res) => {
  try {
    const reservas = await Reserva.find();
    res.json(reservas);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener reservas", error: error.message });
  }
};

exports.getReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findById(req.params.id);
    if (!reserva) return res.status(404).json({ msg: "No encontrado" });
    res.json(reserva);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener reserva", error: error.message });
  }
};

exports.createReserva = async (req, res) => {
  try {
    const nuevo = new Reserva(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al crear reserva", error: error.message });
  }
};

exports.updateReserva = async (req, res) => {
  try {
    const actualizado = await Reserva.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(actualizado);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al actualizar reserva", error: error.message });
  }
};

exports.deleteReserva = async (req, res) => {
  try {
    await Reserva.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al eliminar reserva", error: error.message });
  }
};
