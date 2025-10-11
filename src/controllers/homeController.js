exports.index = (req, res) => {
  const username = req.session.username || 'Invitado';
  res.render('index', { title: 'Inicio', mensaje: `Hola, ${username}! Bienvenido a nuestra página.` });
};

exports.profile = (req, res) => {
  try {
    const { userId, username, email, photo, banner } = req.session;
    if (!userId) {
      return res.redirect('/login');
    }
    res.render('index', { title: 'Perfil', mensaje: `Hola, ${username}! Bienvenido a tu Perfil.` });
  } catch (err) {
    console.error('Error en el login:', err);
    res.status(500).send('Error en el servidor');
  }
}