const express = require("express");
const router = express.Router();
const alquilerController = require("../controllers/alquilerController");

router.get("/", alquilerController.getAlquileres);
router.get("/:id", alquilerController.getAlquiler);
router.post("/", alquilerController.createAlquiler);
router.put("/:id", alquilerController.updateAlquiler);
router.delete("/:id", alquilerController.deleteAlquiler);

module.exports = router;
