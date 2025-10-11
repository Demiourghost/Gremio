const bcrypt = require('bcrypt');
const db = require('../config/db');

exports.listUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT userID, username, email FROM users');
    res.render('users', { users: rows });
  } catch (err) {
    console.error('Error al listar usuarios:', err);
    res.status(500).send('Error en el servidor');
  }
};


function generate10DigitId() {
  let id = '';
  for (let i = 0; i < 10; i++) {
    id += Math.floor(Math.random() * 10).toString();
  }
  return id;
}

exports.createUser = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).send('Faltan datos');
  }
  try {
    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);
    const userID = generate10DigitId();

    await db.query(
      'INSERT INTO users (userID, username, email, password) VALUES (?, ?, ?, ?)',
      [userID, username, email, hash]
    );
    res.redirect('/users');
  } catch (err) {
    console.error('Error al crear usuario:', err);
    res.status(500).send('Error en el servidor');
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).send('Faltan datos');
  }
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(400).send('Usuario no encontrado');
    }
    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).send('Contraseña incorrecta');
    }
    req.session.userId = user.userID;
    req.session.email = user.email;
    req.session.photo = user.photo;
    req.session.banner = user.banner;
    req.session.username = user.username;
    res.redirect('/');
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).send('Error en el servidor');
  }
};

