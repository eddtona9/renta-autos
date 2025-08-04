const express = require("express");
const router = express.Router();
const reparacionController = require("../controllers/reparacionController");

router.get("/", reparacionController.getReparaciones);
router.get("/:id", reparacionController.getReparacion);
router.post("/", reparacionController.createReparacion);
router.put("/:id", reparacionController.updateReparacion);

module.exports = router;
