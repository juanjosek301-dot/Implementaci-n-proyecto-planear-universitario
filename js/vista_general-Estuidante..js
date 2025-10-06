// Verificar sesión activa y rol
const usuario = JSON.parse(localStorage.getItem('usuarioActivo'));
if (!usuario || usuario.rol !== 'estudiante') {
  window.location.href = 'index.html'; // Redirige si no hay sesión o si no es estudiante
}

// Mostrar bienvenida personalizada
const bienvenida = document.createElement('div');
bienvenida.classList.add('bienvenida');
bienvenida.textContent = `¡Bienvenido, ${usuario.nombre}!`;
document.body.prepend(bienvenida);

// Cierre de sesión
const btnCerrarSesion = document.createElement('button');
btnCerrarSesion.textContent = 'Cerrar sesión';
btnCerrarSesion.id = 'cerrar-sesion';
btnCerrarSesion.style.margin = '10px';
btnCerrarSesion.onclick = () => {
  localStorage.removeItem('usuarioActivo');
  window.location.href = 'index.html';
};
document.body.prepend(btnCerrarSesion);

// Lógica de agregar/eliminar cursos
const form = document.getElementById('form-agregar-curso');
const input = document.getElementById('nuevo-curso');
const lista = document.getElementById('lista-cursos');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nombreCurso = input.value.trim();
  if (nombreCurso === '') return;

  const li = document.createElement('li');
  li.classList.add('curso-item');

  const span = document.createElement('span');
  span.textContent = nombreCurso;

  const btn = document.createElement('button');
  btn.textContent = 'Eliminar';
  btn.classList.add('btn-eliminar');
  btn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(btn);
  lista.appendChild(li);
  input.value = '';
});
