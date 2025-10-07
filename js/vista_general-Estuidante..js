// 1. Verificar sesión activa y rol
const usuario = JSON.parse(localStorage.getItem('usuarioActivo'));
if (!usuario || usuario.rol !== 'estudiante') {
  window.location.href = 'index.html';
}

// 2. Mostrar bienvenida personalizada
document.addEventListener('DOMContentLoaded', function() {
  const bienvenida = document.getElementById('bienvenida');
  if (bienvenida) {
    bienvenida.textContent = `Bienvenido, ${usuario.nombre}`;
  }
});

// 3. Calendario interactivo
document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendario');
  if (calendarEl) {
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
  }
});

// 4. Cierre de sesión
document.addEventListener('DOMContentLoaded', function() {
  const cerrarSesion = document.getElementById('cerrar-sesion');
  if (cerrarSesion) {
    cerrarSesion.addEventListener('click', () => {
      localStorage.removeItem('usuarioActivo');
      window.location.href = 'index.html';
    });
  }
});

// 5. Lógica de cursos y actividades
document.addEventListener('DOMContentLoaded', function() {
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

  function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function mostrarActividades(curso) {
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
  if (form && input && listaCursos) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nombreCurso = input.value.trim();
      if (nombreCurso === '') return;
      renderCurso(nombreCurso);
      input.value = '';
    });
  }

  // Cursos predefinidos para pruebas
  renderCurso("Matemáticas I");
  renderCurso("Programacion");
});