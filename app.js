const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.use("/api/clientes", require("./routes/clienteRoutes"));
app.use("/api/alquileres", require("./routes/alquilerRoutes"));
app.use("/api/reparaciones", require("./routes/reparacionRoutes"));
app.use("/api/reservas", require("./routes/reservaRoutes"));
app.use("/api/vehiculos", require("./routes/vehiculoRoutes"));
app.post(
  "/api/auth/register",
  require("./controllers/authController").register
);
app.post("/api/auth/login", require("./controllers/authController").login);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
