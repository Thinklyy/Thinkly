// =========================================
// Thinkly – Lógica principal de la app
// =========================================

let estadoActual = {
  rama: null,
  curso: null,
  tutor: null
};

// ─── MOSTRAR CURSOS ────────────────────────────────────────
function mostrarCursos(ramaId) {
  const rama = RAMAS[ramaId];
  if (!rama) return;

  // Biología / Medicina: próximamente
  if (!rama.cursos || rama.cursos.length === 0) {
    alert("¡Próximamente! Estamos trabajando para incorporar esta área.");
    return;
  }

  estadoActual.rama = ramaId;
  estadoActual.curso = null;
  estadoActual.tutor = null;

  document.getElementById("modal-cursos-titulo").textContent = rama.nombre;

  const lista = document.getElementById("lista-cursos");
  lista.innerHTML = "";

  rama.cursos.forEach(curso => {
    const item = document.createElement("div");
    item.className = "curso-item";
    item.innerHTML = `<span>${curso}</span><i class="fas fa-chevron-right"></i>`;
    item.addEventListener("click", () => mostrarTutores(curso));
    lista.appendChild(item);
  });

  abrirModal("modal-cursos");
}

// ─── MOSTRAR TUTORES ───────────────────────────────────────
function mostrarTutores(curso) {
  estadoActual.curso = curso;
  estadoActual.tutor = null;

  const tutores = TUTORES_POR_CURSO[curso] || [];
  document.getElementById("modal-tutores-titulo").textContent = curso;

  const grid = document.getElementById("lista-tutores");
  grid.innerHTML = "";

  if (tutores.length === 0) {
    grid.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:30px 0;">Estamos incorporando tutores para este curso próximamente.</p>`;
  } else {
    tutores.forEach(tutor => {
      const card = document.createElement("div");
      card.className = "tutor-card";
      card.innerHTML = `
        ${tutor.foto
          ? `<img src="${tutor.foto}" alt="${tutor.nombre}" class="tutor-foto"/>`
          : `<div class="tutor-foto-placeholder"><i class="fas fa-user"></i></div>`
        }
        <div class="tutor-nombre">${tutor.nombre}</div>
        <div class="tutor-especialidad">${tutor.titulo}</div>
        <div class="tutor-rating">${estrellas(tutor.calificacion)} ${tutor.calificacion}</div>
        <div class="tutor-precio">${tutor.precio}</div>
      `;
      card.addEventListener("click", () => mostrarPerfil(tutor));
      grid.appendChild(card);
    });
  }

  cerrarModal("modal-cursos");
  abrirModal("modal-tutores");
}

// ─── MOSTRAR PERFIL ────────────────────────────────────────
function mostrarPerfil(tutor) {
  estadoActual.tutor = tutor;

  const contenido = document.getElementById("perfil-contenido");
  contenido.innerHTML = `
    <div class="perfil-foto-wrap">
      ${tutor.foto
        ? `<img src="${tutor.foto}" alt="${tutor.nombre}" class="perfil-foto"/>`
        : `<div class="perfil-foto-placeholder"><i class="fas fa-user"></i></div>`
      }
      <div class="perfil-precio-grande">${tutor.precio}</div>
      <button class="btn btn-primary btn-solicitar" onclick="abrirFormulario()">
        <i class="fas fa-calendar-plus"></i> Solicitar tutoría
      </button>
    </div>
    <div class="perfil-info">
      <h2 class="perfil-nombre">${tutor.nombre}</h2>
      <p class="perfil-titulo">${tutor.titulo}</p>
      <div class="perfil-rating">${estrellas(tutor.calificacion)} <span style="color:var(--text);font-weight:600;">${tutor.calificacion}</span> <span style="color:var(--text-muted);font-size:.85rem;">(${tutor.sesiones} sesiones)</span></div>
      <p class="perfil-bio">${tutor.bio}</p>
      <div class="perfil-tags">
        ${tutor.tags.map(t => `<span class="perfil-tag">${t}</span>`).join("")}
      </div>
      <div class="perfil-info-grid">
        <div class="perfil-info-item">
          <label>Modalidad</label>
          <span><i class="fas fa-video" style="color:var(--teal);margin-right:6px;"></i>${tutor.modalidad}</span>
        </div>
        <div class="perfil-info-item">
          <label>Sesiones completadas</label>
          <span><i class="fas fa-check-circle" style="color:var(--teal);margin-right:6px;"></i>${tutor.sesiones}+</span>
        </div>
        <div class="perfil-info-item">
          <label>Calificación</label>
          <span>${estrellas(tutor.calificacion)} ${tutor.calificacion}/5.0</span>
        </div>
        <div class="perfil-info-item">
          <label>Curso</label>
          <span>${estadoActual.curso}</span>
        </div>
      </div>
    </div>
  `;

  cerrarModal("modal-tutores");
  abrirModal("modal-perfil");
}

// ─── ABRIR FORMULARIO ─────────────────────────────────────
function abrirFormulario() {
  // Limpiar formulario
  document.getElementById("f-nombre").value = "";
  document.getElementById("f-id").value = "";
  document.getElementById("f-tel").value = "";
  document.getElementById("f-email").value = "";
  document.getElementById("f-tema").value = "";
  document.getElementById("grupo-tema").style.display = "none";
  document.querySelectorAll("input[name='ayuda']").forEach(r => {
    r.checked = r.value === "todos";
  });

  // Iniciar calendario con disponibilidad del tutor
  iniciarCalendario(estadoActual.tutor.disponibilidad);

  cerrarModal("modal-perfil");
  abrirModal("modal-form");
}

// ─── TOGGLE TEMA ESPECÍFICO ────────────────────────────────
function toggleTemaTutoria(radio) {
  const grupo = document.getElementById("grupo-tema");
  grupo.style.display = (radio.value === "especifico") ? "block" : "none";
}

// ─── ENVIAR SOLICITUD ──────────────────────────────────────
function enviarSolicitud() {
  const nombre = document.getElementById("f-nombre").value.trim();
  const id     = document.getElementById("f-id").value.trim();
  const tel    = document.getElementById("f-tel").value.trim();
  const email  = document.getElementById("f-email").value.trim();
  const ayuda  = document.querySelector("input[name='ayuda']:checked")?.value;
  const tema   = document.getElementById("f-tema").value.trim();

  // Validaciones
  if (!nombre || !id || !tel || !email) {
    alert("Por favor completa todos los campos obligatorios.");
    return;
  }
  if (!validarEmail(email)) {
    alert("Por favor ingresa un correo electrónico válido.");
    return;
  }

  const { dia, hora } = getFechaHoraSeleccionada();
  if (!dia || !hora) {
    alert("Por favor selecciona un día y hora disponible en el calendario.");
    return;
  }

  const tutor = estadoActual.tutor;
  const curso = estadoActual.curso;
  const temaTexto = ayuda === "especifico" ? tema || "(No especificado)" : "Todos los temas del curso";

  // ── WhatsApp ──────────────────────────────────────────────
  const msgWA = encodeURIComponent(
    `*Nueva solicitud de tutoría – Thinkly*\n\n` +
    `👤 *Estudiante:* ${nombre}\n` +
    `🪪 *Cédula:* ${id}\n` +
    `📞 *Teléfono:* ${tel}\n` +
    `📧 *Correo:* ${email}\n` +
    `📚 *Curso:* ${curso}\n` +
    `📝 *Tema:* ${temaTexto}\n` +
    `📅 *Fecha solicitada:* ${formatearFechaLegible(dia)} a las ${hora}\n\n` +
    `Para *aceptar* responde: ✅ ACEPTO\n` +
    `Para *reagendar* responde: 🔄 REAGENDAR [nueva fecha y hora]\n\n` +
    `_Mensaje enviado desde Thinkly_`
  );
  const urlWA = `https://wa.me/${tutor.whatsapp}?text=${msgWA}`;

  // ── Correo (mailto) ───────────────────────────────────────
  const asunto = encodeURIComponent(`[Thinkly] Nueva solicitud de tutoría – ${curso}`);
  const cuerpo = encodeURIComponent(
    `Estimado/a ${tutor.nombre},\n\n` +
    `Ha recibido una nueva solicitud de tutoría a través de Thinkly.\n\n` +
    `DATOS DEL ESTUDIANTE:\n` +
    `  Nombre: ${nombre}\n` +
    `  Cédula: ${id}\n` +
    `  Teléfono: ${tel}\n` +
    `  Correo: ${email}\n\n` +
    `DETALLES DE LA SESIÓN:\n` +
    `  Curso: ${curso}\n` +
    `  Tema: ${temaTexto}\n` +
    `  Fecha solicitada: ${formatearFechaLegible(dia)} a las ${hora}\n\n` +
    `Si desea ACEPTAR esta tutoría, responda este correo con: ✅ ACEPTO\n` +
    `Si desea REAGENDAR, responda con: 🔄 REAGENDAR [proponga nueva fecha y hora]\n` +
    `Al reagendar, el sistema notificará al estudiante para que confirme o solicite otro cambio.\n\n` +
    `Saludos,\nEquipo Thinkly`
  );
  const urlEmail = `mailto:${tutor.email}?subject=${asunto}&body=${cuerpo}`;

  // ── Abrir WhatsApp y correo ───────────────────────────────
  window.open(urlWA, "_blank");
  setTimeout(() => { window.location.href = urlEmail; }, 800);

  // ── Confirmación ──────────────────────────────────────────
  document.getElementById("confirm-msg").innerHTML =
    `Tu solicitud para <strong>${tutor.nombre}</strong> el <strong>${formatearFechaLegible(dia)} a las ${hora}</strong> fue enviada.<br><br>` +
    `Se abrió WhatsApp y tu correo para notificar al tutor. Espera su confirmación. ¡Mucho éxito!`;

  cerrarModal("modal-form");
  abrirModal("modal-confirmacion");
}

// ─── NAVEGACIÓN: VOLVER ────────────────────────────────────
function volverACursos() {
  cerrarModal("modal-tutores");
  // Re-abrir cursos sin rebuild
  const rama = RAMAS[estadoActual.rama];
  document.getElementById("modal-cursos-titulo").textContent = rama.nombre;
  abrirModal("modal-cursos");
}

function volverATutores() {
  cerrarModal("modal-perfil");
  mostrarTutores(estadoActual.curso);
}

function volverAPerfil() {
  cerrarModal("modal-form");
  mostrarPerfil(estadoActual.tutor);
}

function cerrarTodo() {
  ["modal-cursos","modal-tutores","modal-perfil","modal-form","modal-confirmacion"]
    .forEach(id => cerrarModal(id));
  estadoActual = { rama: null, curso: null, tutor: null };
}

// ─── HELPERS MODALES ──────────────────────────────────────
function abrirModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarModal(id) {
  document.getElementById(id).classList.remove("active");
  // Solo restaurar scroll si no hay otro modal abierto
  const hayActivos = document.querySelectorAll(".modal-overlay.active").length > 0;
  if (!hayActivos) document.body.style.overflow = "";
}

function cerrarModalCursos(e) {
  if (e.target.id === "modal-cursos") cerrarModal("modal-cursos");
}
function cerrarModalTutores(e) {
  if (e.target.id === "modal-tutores") cerrarModal("modal-tutores");
}
function cerrarModalPerfil(e) {
  if (e.target.id === "modal-perfil") cerrarModal("modal-perfil");
}
function cerrarModalForm(e) {
  if (e.target.id === "modal-form") cerrarModal("modal-form");
}

// ─── UTILIDADES ───────────────────────────────────────────
function estrellas(calificacion) {
  const llenas = Math.floor(calificacion);
  const media  = calificacion % 1 >= 0.5 ? 1 : 0;
  const vacias = 5 - llenas - media;
  return (
    '<i class="fas fa-star"></i>'.repeat(llenas) +
    (media ? '<i class="fas fa-star-half-alt"></i>' : "") +
    '<i class="far fa-star"></i>'.repeat(vacias)
  );
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatearFechaLegible(fechaStr) {
  const MESES_ES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS_ES  = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  const fecha = new Date(fechaStr + "T00:00:00");
  return `${DIAS_ES[fecha.getDay()]} ${fecha.getDate()} de ${MESES_ES[fecha.getMonth()]}`;
}

// ─── TECLA ESCAPE ─────────────────────────────────────────
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const activos = [...document.querySelectorAll(".modal-overlay.active")];
  if (activos.length === 0) return;
  const ultimo = activos[activos.length - 1];
  cerrarModal(ultimo.id);
});
