const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const userController = require('../controllers/userController');

// ruta de inicio
router.get('/', homeController.index);

// login
router.get('/login', (req, res) => {
  res.render('login');
});
router.post('/login', userController.login);

// registro / usuarios
router.get('/users', userController.listUsers);
router.post('/users/add', userController.createUser);

module.exports = router;
