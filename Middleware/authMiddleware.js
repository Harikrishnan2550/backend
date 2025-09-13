import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import signupModel from '../Models/signupModel.js'
// Load environment variables
dotenv.config();

const protect = async (req, res, next) => {
  let token;

  // Check if token is provided in headers
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token with secret from .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

      // Get user from token and attach to request object
      req.user = await signupModel.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized, invalid token" });
    }
  } else {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

export default protect;
