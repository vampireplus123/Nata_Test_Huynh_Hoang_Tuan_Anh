const express = require('express');
const router = express.Router();
const forestController = require('../controllers/forestController');
const { authenticateToken, isAdmin } = require('../middleware/auth'); 

router.get('/', forestController.getAllForests);
router.post('/', isAdmin, forestController.createForest);

module.exports = router;