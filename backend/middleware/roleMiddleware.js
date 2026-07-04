/**
 * Role-Based Access Control (RBAC) middleware for restricting routes to Admin profiles.
 * Executes after authentication middleware (which populates req.user).
 */
export const isAdmin = (req, res, next) => {
  // Check if user is authenticated and possesses the 'admin' role
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    // Return strict 403 Forbidden response on unauthorized role access
    res.status(403).json({
      success: false,
      message: 'Access denied. Admin resources only.',
    });
  }
};
