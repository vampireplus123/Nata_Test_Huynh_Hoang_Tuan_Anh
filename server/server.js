const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken'); 
const db = require('./models/db'); 
const forestRoutes = require('./routes/forestRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// server.js
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const sql = "SELECT * FROM Users WHERE UserName = ?";
    db.query(sql, [username], (err, results) => {
        if (err) return res.status(500).json({ message: "Lỗi kết nối DB" });
        
        if (results.length > 0) {
            const user = results[0];
            if (password === user.Password) { 
                return res.json({
                    role: user.Role, // 'Admin' hoặc 'User'
                    fullName: user.FullName
                });
            }
        }
        res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu!" });
    });
});
app.use('/api/forests', forestRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));