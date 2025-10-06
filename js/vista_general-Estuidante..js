// Verificar sesión activa y rol
const usuario = JSON.parse(localStorage.getItem('usuarioActivo'));
if (!usuario || usuario.rol !== 'estudiante') {
  window.location.href = 'index.html'; // Redirige si no hay sesión o si no es estudiante
}

// 👋 Mostrar bienvenida personalizada
function mostrarBienvenida() {
  const bienvenida = document.createElement('div');
  bienvenida.classList.add('bienvenida');
  bienvenida.textContent = `¡Bienvenido, ${usuario.nombre}!`;
  document.body.prepend(bienvenida);
}

// calendario interactivo 

document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendario');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'es',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: ''
    },
    events: [
      { title: 'Clase: Derivadas', start: '2025-10-07' },
      { title: 'Examen Matemáticas I', start: '2025-10-10' },
      { title: 'Taller de debugging', start: '2025-10-12' },
      { title: 'Proyecto Final', start: '2025-10-15' }
    ]
  });

  calendar.render();
});

// Mostrar bienvenida personalizada
document.getElementById('bienvenida').textContent = `Bienvenido, ${usuario.nombre}`;

// cierre sesion 
document.getElementById('cerrar-sesion').addEventListener('click', () => {
  localStorage.removeItem('usuarioActivo');
  window.location.href = 'index.html';
});

// Lógica de agregar/eliminar cursos

const form = document.getElementById('form-agregar-curso');
const input = document.getElementById('nuevo-curso');
const listaCursos = document.getElementById('lista-cursos');
const listaActividades = document.getElementById('lista-actividades');
  
// Simulación de actividades por curso

const actividadesPorCurso = {
  "Matemáticas I": [
    { titulo: "Tarea 1", fecha: "2025-10-08" },
    { titulo: "Examen parcial", fecha: "2025-10-15" }
  ],
  "Programacion": [
    { titulo: "Proyecto Final", fecha: "2025-10-20" }
  ]
};

//normalizar texto
function normalizarTexto(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function mostrarActividades(curso) {
  console.log("Mostrando actividades para:", curso); 

  listaActividades.innerHTML = '';

  const claveCurso = Object.keys(actividadesPorCurso).find(
    key => normalizarTexto(key) === normalizarTexto(curso)
  );
  const actividades = actividadesPorCurso[claveCurso] || [];

  if (actividades.length === 0) {
    listaActividades.innerHTML = '<li>No hay actividades registradas para este curso.</li>';
    return;
  }

  actividades.forEach(act => {
    const li = document.createElement('li');
    li.textContent = `${act.titulo} - Entrega: ${act.fecha}`;
    listaActividades.appendChild(li);
  });
}

// Función para renderizar curso
function renderCurso(nombreCurso) {
  const li = document.createElement('li');
  li.classList.add('curso-item');

  li.innerHTML = `
    <div class="curso-info">
      <h3>${nombreCurso}</h3>
      <p>Profesor: Simulado</p>
      <button class="ver-actividades">Ver actividades</button>
      <button class="btn-eliminar">Eliminar</button>
    </div>
  `;

  li.querySelector('.ver-actividades').onclick = () => mostrarActividades(nombreCurso);
  li.querySelector('.btn-eliminar').onclick = () => li.remove();

  listaCursos.appendChild(li);
}

// Evento para agregar curso
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nombreCurso = input.value.trim();
  if (nombreCurso === '') return;

  const li = document.createElement('li');
  li.classList.add('curso-item');

  const span = document.createElement('span');
  span.textContent = nombreCurso;

  // Botón para ver actividades
  const btnVer = document.createElement('button');
  btnVer.textContent = 'Ver actividades';
  btnVer.classList.add('btn-ver');
  btnVer.onclick = () => mostrarActividades(nombreCurso);

  li.appendChild(span);
  li.appendChild(btnVer);
  li.appendChild(btn);
  lista.appendChild(li);
  input.value = '';


  li.appendChild(span);
  li.appendChild(btnVer);
  li.appendChild(btn);
  lista.appendChild(li);
  input.value = '';
});

// 🚀 Inicializar funciones
//mostrarBienvenida();
//configurarCierreSesion();
//configurarGestorCursos();
