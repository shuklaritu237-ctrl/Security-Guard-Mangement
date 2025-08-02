import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  
  if (!authHeader?.startsWith('Bearer ')) {
    console.error('Invalid auth header:', authHeader);
    return res.status(401).json({ success: false, msg: 'Invalid authorization header' });
  }

  const token = authHeader.split(' ')[1].trim();
  
  if (!token) {
    console.error('Empty token received');
    return res.status(401).json({ success: false, msg: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token verified for:', decoded.role);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('JWT Error:', err.name);
    let msg = 'Invalid token';
    if (err.name === 'TokenExpiredError') msg = 'Token expired';
    if (err.name === 'JsonWebTokenError') msg = 'Malformed token';
    return res.status(401).json({ success: false, msg });
  }
};

export const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Access denied" });
    }
    next();
  };
};
