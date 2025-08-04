const Vehiculo = require("../models/vehiculo");

exports.getVehiculos = async (req, res) => {
  try {
    // RF07: Lógica para filtrar por estado (ej. "disponible").
    const { estado } = req.query;
    const filter = {};

    if (estado) {
      // Usamos una expresión regular para hacer la búsqueda insensible a mayúsculas/minúsculas
      filter.estado = new RegExp(estado, "i");
    }

    const vehiculos = await Vehiculo.find(filter);
    res.json(vehiculos);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener vehículos", error: error.message });
  }
};

exports.getVehiculo = async (req, res) => {
  try {
    const vehiculo = await Vehiculo.findById(req.params.id);
    if (!vehiculo) return res.status(404).json({ msg: "No encontrado" });
    res.json(vehiculo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener vehículo", error: error.message });
  }
};

exports.createVehiculo = async (req, res) => {
  try {
    const nuevo = new Vehiculo(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al crear vehículo", error: error.message });
  }
};

exports.updateVehiculo = async (req, res) => {
  try {
    const actualizado = await Vehiculo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(actualizado);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al actualizar vehículo", error: error.message });
  }
};

exports.deleteVehiculo = async (req, res) => {
  try {
    await Vehiculo.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al eliminar vehículo", error: error.message });
  }
};
