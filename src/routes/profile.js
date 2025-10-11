const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const userController = require('../controllers/userController');

// ruta de inicio
router.get('/profile', homeController.profile);

module.exports = router;
