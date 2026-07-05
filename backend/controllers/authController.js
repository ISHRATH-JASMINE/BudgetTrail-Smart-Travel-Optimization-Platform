import User from '../models/User.js';
import jwt from 'jsonwebtoken';

/**
 * Utility helper to generate a signed JSON Web Token (JWT)
 * @param {string} id - The database user ID to embed as payload
 * @returns {string} - The signed JWT token
 */
const generateToken = (id) => {
  const jwtSecret = process.env.JWT_SECRET;
  
  if (!jwtSecret) {
    throw new Error('JWT_SECRET is not configured in backend environment variables');
  }

  // Token expires in 30 days
  return jwt.sign({ id }, jwtSecret, {
    expiresIn: '30d',
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/signup
 * @access  Public
 */
export const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    // 1. Validate fields presence
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please fill in all fields (name, email, password)');
    }

    // 2. Check if user already exists in the database
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists with this email address');
    }

    // 3. Create the user
    // The password will be hashed automatically by the pre-save hook in models/User.js (using bcryptjs with 10 salt rounds)
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      // 4. Respond with success status 201 (Created) and details along with JWT token
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data provided');
    }
  } catch (error) {
    // Forward the error to our global error handling middleware
    next(error);
  }
};

/**
 * @desc    Authenticate user & get token (Login)
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    // 1. Validate input fields presence
    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide both email and password');
    }

    // 2. Find user by email
    const user = await User.findOne({ email });
    
    // 3. Verify user exists and check password match using Schema method matchPassword
    if (user && (await user.matchPassword(password))) {
      // Check if user is suspended
      if (user.status === 'Suspended') {
        res.status(403);
        throw new Error('Access denied. This account has been suspended.');
      }

      res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token: generateToken(user._id),
      });
    } else {
      // 4. Return 401 Unauthorized for bad credentials
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};
