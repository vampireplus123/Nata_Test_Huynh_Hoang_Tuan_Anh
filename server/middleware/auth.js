const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  const token = authHeader && authHeader.split(' ')[0] === 'Bearer' ? authHeader.split(' ')[1] : authHeader;
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
}

// middleware/auth.js
function isAdmin(req, res, next) {
    // Frontend sẽ gửi role qua header hoặc query để backend check tạm thời
    const userRole = req.headers['x-user-role']; 
    if (userRole === 'Admin') {
        next();
    } else {
        res.status(403).json({ message: "Chỉ Admin mới có quyền" });
    }
}
module.exports = { isAdmin };

module.exports = { authenticateToken, isAdmin };
