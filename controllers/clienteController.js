const Cliente = require("../models/cliente");
const mongoose = require("mongoose");

exports.getClientes = async (req, res) => {
  try {
    const clientes = await Cliente.find();
    res.json(clientes);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener clientes", error: error.message });
  }
};

exports.getCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ msg: "No encontrado" });
    res.json(cliente);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener cliente", error: error.message });
  }
};

exports.createCliente = async (req, res) => {
  try {
    const nuevo = new Cliente(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al crear cliente", error: error.message });
  }
};

exports.updateCliente = async (req, res) => {
  try {
    const actualizado = await Cliente.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    res.json(actualizado);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al actualizar cliente", error: error.message });
  }
};

exports.deleteCliente = async (req, res) => {
  try {
    await Cliente.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al eliminar cliente", error: error.message });
  }
};
