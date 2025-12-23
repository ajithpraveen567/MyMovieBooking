const jwt = require("jsonwebtoken");
const { SECRET } = require("../config/jwt");

module.exports = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) return res.status(401).send("Token missing");

  try {
    const bearer = token.split(" ")[1]; // Support "Bearer <token>"
    const decoded = jwt.verify(bearer || token, SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).send("Invalid token");
  }
};
