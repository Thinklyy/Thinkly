// =========================================
// Thinkly – Lógica del Calendario
// =========================================

let calMesActual = new Date();
let calDiaSeleccionado = null;
let calHoraSeleccionada = null;
let calDisponibilidad = {};

const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const DIAS_LABEL = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];

function iniciarCalendario(disponibilidad) {
  calDisponibilidad = disponibilidad || {};
  calDiaSeleccionado = null;
  calHoraSeleccionada = null;
  calMesActual = new Date();

  // Intentar ir al mes donde hay disponibilidad
  const fechas = Object.keys(calDisponibilidad).sort();
  if (fechas.length > 0) {
    const primera = new Date(fechas[0] + "T00:00:00");
    calMesActual = new Date(primera.getFullYear(), primera.getMonth(), 1);
  }

  renderCalendario();
}

function renderCalendario() {
  const label = document.getElementById("cal-mes-label");
  const grid  = document.getElementById("cal-grid");
  if (!label || !grid) return;

  label.textContent = `${MESES[calMesActual.getMonth()]} ${calMesActual.getFullYear()}`;
  grid.innerHTML = "";

  // Encabezado días
  DIAS_LABEL.forEach(d => {
    const el = document.createElement("div");
    el.className = "cal-day cal-day-label";
    el.textContent = d;
    grid.appendChild(el);
  });

  const primerDia = new Date(calMesActual.getFullYear(), calMesActual.getMonth(), 1);
  const ultimoDia = new Date(calMesActual.getFullYear(), calMesActual.getMonth() + 1, 0);
  const hoy = new Date(); hoy.setHours(0,0,0,0);

  // Celdas vacías iniciales
  for (let i = 0; i < primerDia.getDay(); i++) {
    const el = document.createElement("div");
    el.className = "cal-day empty";
    grid.appendChild(el);
  }

  for (let d = 1; d <= ultimoDia.getDate(); d++) {
    const fecha = new Date(calMesActual.getFullYear(), calMesActual.getMonth(), d);
    const fechaStr = formatFecha(fecha);
    const el = document.createElement("div");
    el.textContent = d;

    if (fecha < hoy) {
      el.className = "cal-day pasado";
    } else if (calDisponibilidad[fechaStr] && calDisponibilidad[fechaStr].length > 0) {
      el.className = "cal-day disponible";
      if (fechaStr === calDiaSeleccionado) el.classList.add("seleccionado");
      el.addEventListener("click", () => seleccionarDia(fechaStr, el));
    } else {
      el.className = "cal-day no-disponible";
    }

    grid.appendChild(el);
  }

  // Actualizar horarios si hay día seleccionado
  if (calDiaSeleccionado) {
    mostrarHorarios(calDiaSeleccionado);
  } else {
    document.getElementById("horarios-wrap").style.display = "none";
    document.getElementById("seleccion-resumen").style.display = "none";
  }
}

function seleccionarDia(fechaStr, el) {
  // Quitar selección previa
  document.querySelectorAll(".cal-day.seleccionado").forEach(e => {
    e.classList.remove("seleccionado");
  });
  el.classList.add("seleccionado");
  calDiaSeleccionado = fechaStr;
  calHoraSeleccionada = null;
  mostrarHorarios(fechaStr);
  document.getElementById("seleccion-resumen").style.display = "none";
}

function mostrarHorarios(fechaStr) {
  const wrap   = document.getElementById("horarios-wrap");
  const titulo = document.getElementById("horarios-titulo");
  const lista  = document.getElementById("lista-horarios");
  if (!wrap) return;

  const horas = calDisponibilidad[fechaStr] || [];
  if (horas.length === 0) { wrap.style.display = "none"; return; }

  const fecha = new Date(fechaStr + "T00:00:00");
  titulo.textContent = `Horarios disponibles – ${DIAS_LABEL[fecha.getDay()]} ${fecha.getDate()} de ${MESES[fecha.getMonth()]}`;
  lista.innerHTML = "";

  horas.forEach(hora => {
    const btn = document.createElement("button");
    btn.className = "horario-btn";
    btn.textContent = hora;
    if (hora === calHoraSeleccionada) btn.classList.add("selected");
    btn.addEventListener("click", () => {
      document.querySelectorAll(".horario-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      calHoraSeleccionada = hora;
      actualizarResumen(fechaStr, hora);
    });
    lista.appendChild(btn);
  });

  wrap.style.display = "block";
}

function actualizarResumen(fechaStr, hora) {
  const resumen = document.getElementById("seleccion-resumen");
  const fecha = new Date(fechaStr + "T00:00:00");
  resumen.innerHTML = `<i class="fas fa-calendar-check"></i> Seleccionado: <strong>${DIAS_LABEL[fecha.getDay()]} ${fecha.getDate()} de ${MESES[fecha.getMonth()]} – ${hora}</strong>`;
  resumen.style.display = "block";
}

function cambiarMes(delta) {
  calMesActual = new Date(calMesActual.getFullYear(), calMesActual.getMonth() + delta, 1);
  renderCalendario();
}

function formatFecha(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getFechaHoraSeleccionada() {
  return { dia: calDiaSeleccionado, hora: calHoraSeleccionada };
}
