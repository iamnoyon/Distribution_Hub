const { verifyToken } = require("../../utils/token.util");

const checkAuth = (req, res, next) => {
  try {
    const header = req.headers["authorization"];
    const token = req.cookies?.token || header?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        status_code: 401,
        message: "401 Unauthorized: No token provided",
      });
    }
    // verify the token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        status_code: 401,
        message: "401 Unauthorized: Invalid token",
      });
    }
    // attach the decoded user information to the request object
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error checking authentication",
      error: error.message,
    });
  }
};

const authorization = (roles) => {
  return (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          status_code: 403,
          message:
            "403 Forbidden: You do not have permission to access this resource",
        });
      } else {
        next();
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        status_code: 500,
        message: "Error checking authorization",
        error: error.message,
      });
    }
  };
};

// export the middleware
module.exports = {
  checkAuth,
  authorization,
};
