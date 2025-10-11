const express = require('express');
const path = require('path');
const routes = require('./src/routes/routes');  // ruta combinada
const config = require('./src/config/config');
const session = require('express-session');

const app = express();

// sesiones
app.use(session({
  secret: process.env.SESSION_SECRET || 'unaClaveSecreta',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

// middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const profile = require("./src/routes/profile");

// usar rutas combinadas
app.use('/', routes);
app.use("/", profile);

// 404
app.use((req, res) => {
  res.status(404).render('error', { message: 'Página no encontrada' });
});

// iniciar servidor
const port = config.port;
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
