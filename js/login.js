document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  const usuariosValidos = [
    { correo: 'juan@udem.edu.co', clave: '1234', nombre: 'Juan', rol: 'estudiante' },
    { correo: 'gomez@udem.edu.co', clave: 'admin123', nombre: 'Profesor Gómez', rol: 'profesor' }
  ];

  const usuario = usuariosValidos.find(u => u.correo === email && u.clave === password);

  if (usuario) {
    localStorage.setItem('usuarioActivo', JSON.stringify(usuario));
    if (usuario.rol === 'profesor') {
       window.location.href = 'dashboard-profesor.html';
    } else {
      window.location.href = 'vista_general-Estudiante..html';
    }
  } else {
    alert('Correo o contraseña incorrectos');
  }
});