const db = require('../models/db');

exports.getAllForests = (req, res) => {
    // JOIN bảng ForestAreas với LandOwners để lấy tên chủ đất theo ID 
    const sql = `
        SELECT f.*, l.Name as OwnerName 
        FROM ForestAreas f 
        JOIN LandOwners l ON f.Id = l.Id`; 
    
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Lỗi truy vấn dữ liệu" });
        res.json(results);
    });
};

exports.createForest = (req, res) => {
    const { Code, Name, Area, TreeType, Location, PlantYear, Status, LandOwnerId } = req.body;
    const sql = "INSERT INTO ForestAreas (Code, Name, Area, TreeType, Location, PlantYear, Status, LandOwnerId) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    
    db.query(sql, [Code, Name, Area, TreeType, Location, PlantYear, Status, LandOwnerId], (err, result) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Success", id: result.insertId });
    });
};