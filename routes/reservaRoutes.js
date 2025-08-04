const express = require("express");
const router = express.Router();
const reservaController = require("../controllers/reservaController");

router.get("/", reservaController.getReservas);
router.get("/:id", reservaController.getReserva);
router.post("/", reservaController.createReserva);
router.put("/:id", reservaController.updateReserva);
router.delete("/:id", reservaController.deleteReserva);

module.exports = router;
