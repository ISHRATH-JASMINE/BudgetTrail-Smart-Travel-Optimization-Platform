import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Middleware to protect routes by verifying JWT in the Authorization header.
 * Attaches the authenticated user object (excluding the password) to req.user.
 */
export const protect = async (req, res, next) => {
  let token;

  // 1. Check for Bearer token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract the token (split "Bearer <token>")
      token = req.headers.authorization.split(' ')[1];

      const jwtSecret = process.env.JWT_SECRET;
      if (!jwtSecret) {
        res.status(500);
        throw new Error('JWT Secret key configuration is missing on the server');
      }

      // 2. Verify token
      const decoded = jwt.verify(token, jwtSecret);

      // 3. Attach User database instance to the request, excluding password
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        res.status(401);
        throw new Error('Not authorized, user matching this token does not exist');
      }

      // 4. Authorized, proceed to the next handler
      return next();
    } catch (error) {
      console.error(`🔒 Auth middleware error: ${error.message}`);
      res.status(401);
      return next(new Error('Not authorized, token validation failed or expired'));
    }
  }

  // 5. If no token was found
  if (!token) {
    res.status(401);
    return next(new Error('Not authorized, no Authorization Bearer token provided'));
  }
};
