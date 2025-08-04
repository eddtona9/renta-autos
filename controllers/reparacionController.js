const Reparacion = require("../models/reparacion");

exports.getReparaciones = async (req, res) => {
  try {
    // RF04: Lógica para filtrar por rango de fechas y monto.
    const { fechaInicio, fechaFin, monto } = req.query;
    const filter = {};

    if (fechaInicio && fechaFin) {
      filter.fecha = { $gte: new Date(fechaInicio), $lte: new Date(fechaFin) };
    }
    if (monto) {
      filter.costo = { $gte: parseFloat(monto) };
    }

    const reparaciones = await Reparacion.find(filter);
    res.json(reparaciones);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener reparaciones", error: error.message });
  }
};

exports.getReparacion = async (req, res) => {
  try {
    const reparacion = await Reparacion.findById(req.params.id);
    if (!reparacion) return res.status(404).json({ msg: "No encontrado" });
    res.json(reparacion);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener reparacion", error: error.message });
  }
};

exports.createReparacion = async (req, res) => {
  try {
    const nuevo = new Reparacion(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al crear reparacion", error: error.message });
  }
};

exports.updateReparacion = async (req, res) => {
  try {
    const actualizado = await Reparacion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(actualizado);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al actualizar reparacion", error: error.message });
  }
};

// RF03: El controlador ya no incluye la función deleteReparacion, lo cual es correcto.
