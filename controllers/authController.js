const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/usuario");

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const existingUser = await Usuario.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ msg: "El nombre de usuario ya existe." });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new Usuario({ username, password: hashedPassword, role });
    await newUser.save();
    res.status(201).json({ msg: "Usuario registrado exitosamente." });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error en el servidor.", error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Usuario.findOne({ username });
    if (!user) {
      return res.status(401).json({ msg: "Credenciales inválidas." });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Credenciales inválidas." });
    }
    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ token, role: user.role, username: user.username });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error en el servidor.", error: error.message });
  }
};
