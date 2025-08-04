const Alquiler = require("../models/alquiler");
const mongoose = require("mongoose");

// ... (las funciones getAlquileres, getAlquiler, createAlquiler, etc., permanecen igual)
exports.getAlquileres = async (req, res) => {
  try {
    const alquileres = await Alquiler.find();
    res.json(alquileres);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener alquileres", error: error.message });
  }
};

exports.getAlquiler = async (req, res) => {
  try {
    const alquiler = await Alquiler.findById(req.params.id);
    if (!alquiler) return res.status(404).json({ msg: "No encontrado" });
    res.json(alquiler);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al obtener alquiler", error: error.message });
  }
};

exports.createAlquiler = async (req, res) => {
  try {
    const nuevo = new Alquiler(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al crear alquiler", error: error.message });
  }
};

exports.updateAlquiler = async (req, res) => {
  try {
    const actualizado = await Alquiler.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(actualizado);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al actualizar alquiler", error: error.message });
  }
};

exports.deleteAlquiler = async (req, res) => {
  try {
    await Alquiler.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al eliminar alquiler", error: error.message });
  }
};

// RF06: Nueva función para el reporte de autos más rentados.
exports.getReporteMasRentados = async (req, res) => {
  try {
    const dosMesesAtras = new Date();
    dosMesesAtras.setMonth(dosMesesAtras.getMonth() - 2);

    const reporte = await Alquiler.aggregate([
      // 1. Filtrar alquileres de los últimos dos meses
      {
        $match: {
          fecha_renta: { $gte: dosMesesAtras },
        },
      },
      // 2. Agrupar por id_vehiculo y contar las rentas
      {
        $group: {
          _id: "$id_vehiculo",
          total_rentas: { $sum: 1 },
        },
      },
      // 3. Ordenar de mayor a menor número de rentas
      {
        $sort: { total_rentas: -1 },
      },
      // 4. Unir con la colección de vehículos para obtener detalles
      {
        $lookup: {
          from: "vehiculos", // Asegúrate que el nombre de la colección sea correcto
          localField: "_id",
          foreignField: "id_vehiculo",
          as: "detalles_vehiculo",
        },
      },
      // 5. "Descomprimir" el array de detalles_vehiculo
      {
        $unwind: "$detalles_vehiculo",
      },
      // 6. Proyectar los campos finales que queremos mostrar
      {
        $project: {
          _id: 0,
          id_vehiculo: "$_id",
          total_rentas: 1,
          marca: "$detalles_vehiculo.marca",
          modelo: "$detalles_vehiculo.modelo",
          descripcion: "$detalles_vehiculo.descripcion",
        },
      },
    ]);

    res.json(reporte);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error al generar el reporte", error: error.message });
  }
};
