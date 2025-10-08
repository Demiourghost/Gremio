// controlador para la página de inicio
exports.index = (req, res) => {
  res.render('index', { title: 'Inicio', mensaje: 'Hola desde el controlador' });
};
