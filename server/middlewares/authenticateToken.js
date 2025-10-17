const jwt = require('jsonwebtoken')
const User = require('../models/userModel')
require('dotenv').config({ quiet: true })

const setUser = async (req, user) => {
  try {
    const userDoc = await User.findById(user.id)
    if (!userDoc) return null
    req.user = userDoc
    return true
  } catch (error) {
    console.error('Error setting user:', error)
    return false
  }
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"

  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });

    req.user = decoded; // attach decoded payload
    next();
  });
}

module.exports = authenticateToken
