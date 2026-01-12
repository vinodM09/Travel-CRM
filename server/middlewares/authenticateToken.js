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

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userExists = await setUser(req, decoded);
    if (!userExists) {
      return res.status(401).json({ message: "User belonging to this token no longer exists" });
    }

    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
}

module.exports = authenticateToken
