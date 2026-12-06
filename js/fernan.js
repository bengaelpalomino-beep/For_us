// =========================================================
// 1. BASE DE DATOS PERSONALIZABLE DE PAPÁ (FERNAN)
// =========================================================

const SOUNDTRACK_PAPA = [
  {
    titulo: "Track 01 · Tema de Héroe",
    subtitulo: "Sube tu .mp3 a assets/audio/papa1.mp3",
    archivo: "../assets/audio/papa1.mp3"
  },
  {
    titulo: "Track 02 · Banda Sonora",
    subtitulo: "Sube tu .mp3 a assets/audio/papa2.mp3",
    archivo: "../assets/audio/papa2.mp3"
  }
];

const EXPEDIENTES_FOTOS = [
  {
    codigo: "EXP-001",
    titulo: "Misión Familiar",
    desc: "Sube fotos a assets/img/ y coloca la ruta aquí.",
    imagen: "" // Ejemplo: "../assets/img/papa1.jpg"
  },
  {
    codigo: "EXP-002",
    titulo: "Momento Legendario",
    desc: "Archivo listo para agregar una foto juntos.",
    imagen: ""
  },
  {
    codigo: "EXP-003",
    titulo: "Día de Celebración",
    desc: "Archivo listo para otro recuerdo especial.",
    imagen: ""
  },
  {
    codigo: "EXP-004",
    titulo: "Equipo Completo",
    desc: "Archivo listo para foto familiar.",
    imagen: ""
  }
];

const MISIONES_DB = [
  {
    id: "M-01",
    anio: "ORIGEN",
    titulo: "El Arquitecto de la Familia",
    estado: "ACTIVA",
    detalle: "Desde siempre has sido el pilar que sostiene todo en pie, resolviendo problemas complejos con calma y trabajo duro."
  },
  {
    id: "M-02",
    anio: "CODIGO",
    titulo: "Inspiración Tecnológica",
    estado: "COMPLETADA",
    detalle: "Tu gusto por la programación y las bases de datos me enseñó a pensar con lógica, curiosidad y ganas de construir cosas propias."
  },
  {
    id: "M-03",
    anio: "CINE",
    titulo: "Maratón de Superhéroes",
    estado: "RECURRENTE",
    detalle: "Porque los mejores héroes no siempre llevan capa; a veces solo te enseñan a ser fuerte y compartir una buena película."
  },
  {
    id: "M-04",
    anio: "22-ENE",
    titulo: "Operación Cumpleaños",
    estado: "EN CURSO",
    detalle: "Celebración oficial programada en la base de datos. Próxima parada: un buen pollito a la brasa."
  }
];

const CARTAS_PAPA = [
  {
    remitente: "DE: BENJAMIN",
    titulo: "Gracias por ser mi ejemplo, Papá",
    texto: "Armé este sistema especialmente para ti mezclando dos cosas que te apasionan: las bases de datos y los superhéroes. Gracias por tu apoyo, tus enseñanzas y por impulsarme siempre a superarme. ¡Feliz cumpleaños por adelantado!"
  },
  {
    remitente: "DE: TU FAMILIA",
    titulo: "Registro Permanente en el Corazón",
    texto: "Si nuestra familia fuera una base de datos relacional, tú serías la llave primaria que mantiene todas las tablas unidas con integridad. Te queremos muchísimo, Papá."
  }
];

const CONSULTAS_SQL = {
  perfil: {
    sql: "SELECT nombre, rol, nivel_heroe FROM heroes WHERE id = 'FERNAN';",
    salida: `| nombre                  | rol   | nivel_heroe |\n|-------------------------|-------|-------------|\n| Fernan Antonio Palomino | PAPÁ  | OMEGA (100%)|`
  },
  stats: {
    sql: "SELECT habilidad, puntaje FROM atributos_papa ORDER BY puntaje DESC;",
    salida: `1. Liderazgo y ejemplo ...... [██████████] 100%\n2. Lógica y Bases de Datos .. [██████████] 100%\n3. Fan de Superhéroes ....... [█████████░]  99%`
  },
  recompensa: {
    sql: "SELECT premio, estado FROM recompensas WHERE fecha = '22-ENE';",
    salida: `> REGISTRO ENCONTRADO:\n> Premio: "Vamos a comer pollito a la brasa"\n> Estado: AUTORIZADO Y CONFIRMADO POR EL SISTEMA.`
  }
};

// =========================================================
// 2. CONSOLA SQL INTERACTIVA DEL HUD
// =========================================================
const sqlSalidaEl = document.getElementById("sqlSalida");

function ejecutarQuery(clave, btnEl) {
  document.querySelectorAll(".btn-query").forEach((b) => b.classList.remove("activa"));
  if (btnEl) btnEl.classList.add("activa");

  const q = CONSULTAS_SQL[clave];
  sqlSalidaEl.innerHTML = `<span class="cmd">sql&gt; ${q.sql}</span><pre style="margin:0; font-family:inherit; white-space:pre-wrap;">${q.salida}</pre>`;
}

ejecutarQuery("perfil", document.querySelector(".btn-query"));

// =========================================================
// 3. REPRODUCTOR DE AUDIO EN REGISTROS (STREAMING MP3)
// =========================================================
const audio = new Audio();
let idxTrack = 0;
let sonando = false;

const eqEl = document.getElementById("eqBars");
const audioTituloEl = document.getElementById("audioTitulo");
const audioEstadoEl = document.getElementById("audioEstado");
const btnPlayEl = document.getElementById("btnPlayHud");
const barraEl = document.getElementById("audioProgreso");
const barraFillEl = document.getElementById("audioProgresoFill");

const alturasEq = [35, 65, 90, 50, 100, 75, 45, 85, 60, 95, 40, 70];
eqEl.innerHTML = alturasEq
  .map((h, i) => `<span class="eq-bar" style="height:${h}%; animation-delay:${(i * 0.07).toFixed(2)}s"></span>`)
  .join("");

function cargarTrack(idx, autoPlay = false) {
  idxTrack = idx;
  const t = SOUNDTRACK_PAPA[idx];
  audio.src = t.archivo;
  audioTituloEl.textContent = t.titulo;
  audioEstadoEl.textContent = t.subtitulo;
  barraFillEl.style.width = "0%";
  if (autoPlay) playHud();
}

function playHud() {
  audio.play().then(() => {
    sonando = true;
    btnPlayEl.textContent = "❚❚";
    audioEstadoEl.textContent = "TRANSMITIENDO AUDIO...";
    eqEl.classList.add("activo");
  }).catch(() => {
    sonando = false;
    btnPlayEl.textContent = "▶";
    eqEl.classList.remove("activo");
    audioEstadoEl.textContent = "Sube el .mp3 a assets/audio/ para reproducir";
  });
}

function pauseHud() {
  audio.pause();
  sonando = false;
  btnPlayEl.textContent = "▶";
  audioEstadoEl.textContent = "EN PAUSA";
  eqEl.classList.remove("activo");
}

btnPlayEl.addEventListener("click", () => {
  if (!audio.src) cargarTrack(0, true);
  else sonando ? pauseHud() : playHud();
});

document.getElementById("btnPrevHud").addEventListener("click", () => {
  cargarTrack((idxTrack - 1 + SOUNDTRACK_PAPA.length) % SOUNDTRACK_PAPA.length, true);
});

document.getElementById("btnNextHud").addEventListener("click", () => {
  cargarTrack((idxTrack + 1) % SOUNDTRACK_PAPA.length, true);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  barraFillEl.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
});

audio.addEventListener("ended", () => {
  cargarTrack((idxTrack + 1) % SOUNDTRACK_PAPA.length, true);
});

barraEl.addEventListener("click", (e) => {
  if (!audio.duration) return;
  const rect = barraEl.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});

cargarTrack(0, false);

// =========================================================
// 4. MODALES DEL HUD (EXPEDIENTES, MISIONES, CARTAS, VALE)
// =========================================================
const modalOverlay = document.getElementById("modalOverlay");
const modalTitulo = document.getElementById("modalTitulo");
const modalSub = document.getElementById("modalSub");
const modalCuerpo = document.getElementById("modalCuerpo");

function abrirModal(titulo, sub, html) {
  modalTitulo.textContent = titulo;
  modalSub.textContent = sub;
  modalCuerpo.innerHTML = html;
  modalOverlay.classList.add("abierto");
}

function cerrarModal() {
  modalOverlay.classList.remove("abierto");
}

document.getElementById("modalCerrar").addEventListener("click", cerrarModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) cerrarModal();
});

function abrirExpedientes() {
  const cards = EXPEDIENTES_FOTOS.map((f) => `
    <div class="dossier-item">
      <div class="dossier-img">
        ${f.imagen ? `<img src="${f.imagen}" alt="${f.titulo}">` : `[${f.codigo}] Sin imagen aún`}
      </div>
      <strong style="font-family:var(--font-hud); font-size:0.78rem; color:var(--cyan); display:block;">${f.titulo}</strong>
      <span style="font-size:0.78rem; color:var(--muted);">${f.desc}</span>
    </div>
  `).join("");

  abrirModal(
    "EXPEDIENTES DE HÉROE // GALERÍA",
    "SELECT * FROM expedientes_fotos WHERE acceso = 'AUTORIZADO';",
    `<div class="dossier-grid">${cards}</div>`
  );
}

function abrirMisiones() {
  const items = MISIONES_DB.map((m) => `
    <div class="mision-card">
      <div class="tag-sql">[${m.id}] · ${m.anio} · STATUS: ${m.estado}</div>
      <h4>${m.titulo}</h4>
      <p>${m.detalle}</p>
    </div>
  `).join("");

  abrirModal(
    "DB DE MISIONES // HISTORIAL",
    "SELECT id, titulo, detalle FROM misiones_familia;",
    items
  );
}

function abrirCartas() {
  const items = CARTAS_PAPA.map((c) => `
    <div class="mision-card">
      <div class="tag-sql">${c.remitente}</div>
      <h4>${c.titulo}</h4>
      <p>${c.texto}</p>
    </div>
  `).join("");

  abrirModal(
    "TRANSMISIONES ENCRIPTADAS // CARTAS",
    "Mensajes recibidos para el Comandante Fernan",
    items
  );
}

function abrirProtocoloBrasa() {
  abrirModal(
    "PROTOCOLO ESPECIAL // RECOMPENSA",
    "EXEC sp_canjear_cena_cumpleanos @heroe = 'PAPA';",
    `
      <div class="vale-brasa">
        <h4>🍗 OPERACIÓN POLLITO A LA BRASA</h4>
        <p>Este certificado digital acredita una salida oficial a comer pollito a la brasa con papas y cremas para celebrar tu cumpleaños como corresponde.</p>
        <div class="vale-codigo">TOKEN: PAPA-22ENE-AUTORIZADO</div>
      </div>
    `
  );
}
