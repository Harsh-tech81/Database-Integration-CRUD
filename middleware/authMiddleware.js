const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token and authenticate user
 * This middleware decrypts/verifies the JWT token and extracts user information
 */
const authenticateToken = (req, res, next) => {
  try {
    
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          message: 'Invalid or expired token.',
          error: err.message
        });
      }

      
      req.user = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error authenticating token',
      error: error.message
    });
  }
};

module.exports = authenticateToken;
