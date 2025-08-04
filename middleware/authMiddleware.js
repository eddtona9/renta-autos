// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const checkAuth = (allowedRoles) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization.split(" ")[1];
      if (!token) {
        return res
          .status(401)
          .json({ msg: "No hay token, autorización denegada." });
      }

      const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

      if (!allowedRoles.includes(decodedToken.role)) {
        return res
          .status(403)
          .json({ msg: "No tienes permiso para realizar esta acción." });
      }

      req.userData = { userId: decodedToken.userId, role: decodedToken.role };
      next();
    } catch (error) {
      res
        .status(401)
        .json({ msg: "El token no es válido, autorización denegada." });
    }
  };
};

module.exports = checkAuth;
