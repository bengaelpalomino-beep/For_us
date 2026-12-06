// =========================================================
// 1. CONTENIDO PERSONALIZABLE PARA MAMÁ (DAISY)
// =========================================================

const CANCIONES_MAMA = [
  {
    titulo: "Canción 1 para Mamá",
    archivo: "../assets/audio/mama1.mp3"
  },
  {
    titulo: "Canción 2 para Mamá",
    archivo: "../assets/audio/mama2.mp3"
  }
];

const CARTAS_MAMA = [
  {
    titulo: "Gracias por todo, Mamá",
    texto: "Hicimos este espacio para recordarte lo valiosa que eres para nosotros. Gracias por tu paciencia, por tus consejos y por estar siempre ahí. Como dice tu clave, le debes tus dones al mundo, pero nosotros somos los más afortunados de tenerte cerca.",
    firma: "Con todo nuestro cariño"
  },
  {
    titulo: "Lo que más admiramos de ti",
    texto: "Tu fuerza para salir adelante, tu manera de cuidar a la familia y cómo haces que cualquier día difícil se sienta más ligero con solo escucharnos.",
    firma: "Tu familia"
  }
];

const FOTOS_MAMA = [
  {
    titulo: "Nuestro momento favorito",
    desc: "Sube tus fotos a assets/img/ y pon la ruta aquí.",
    imagen: "" // Ejemplo: "../assets/img/mama1.jpg"
  },
  {
    titulo: "Un día inolvidable",
    desc: "Espacio listo para otro recuerdo especial.",
    imagen: ""
  },
  {
    titulo: "Sonrisas en familia",
    desc: "Espacio listo para una foto juntos.",
    imagen: ""
  },
  {
    titulo: "Para recordar siempre",
    desc: "Espacio listo para agregar más momentos.",
    imagen: ""
  }
];

const RECUERDOS_MAMA = [
  {
    anio: "2000",
    titulo: "El comienzo de nuestra historia",
    texto: "Aquí puedes escribir un recuerdo especial de esta etapa o de los inicios de la familia."
  },
  {
    anio: "2012",
    titulo: "Años de aprendizajes",
    texto: "Espacio para contar una anécdota graciosa o un momento clave que compartieron."
  },
  {
    anio: "2018",
    titulo: "Creciendo juntos",
    texto: "Un logro familiar, un viaje o una memoria que siempre sacan a relucir en la mesa."
  },
  {
    anio: "2026",
    titulo: "Hoy y lo que viene",
    texto: "Celebrando quién eres hoy y todo lo bonito que todavía nos falta vivir juntos."
  }
];

// =========================================================
// 2. REPRODUCTOR DE PLAYLIST CON ONDA SONORA
// =========================================================
const audio = new Audio();
let idxCancion = 0;
let reproduciendo = false;

const btnPlay = document.getElementById("btnPlayMama");
const btnPrev = document.getElementById("btnPrevMama");
const btnNext = document.getElementById("btnNextMama");
const tituloCancionEl = document.getElementById("tituloCancionMama");
const barraTrack = document.getElementById("barraTrackMama");
const barraFill = document.getElementById("barraFillMama");
const tiempoEl = document.getElementById("tiempoAudioMama");
const waveformEl = document.getElementById("waveformMama");

// Genera las barras visuales de la onda
const alturasOnda = [20, 35, 55, 30, 75, 45, 90, 60, 100, 70, 40, 85, 95, 50, 75, 35, 65, 40, 25, 45, 30, 20];
waveformEl.innerHTML = alturasOnda
  .map((h, i) => `<span class="onda-barra" style="height:${h}%; animation-delay:${(i * 0.06).toFixed(2)}s"></span>`)
  .join("");

function formatoTiempo(seg) {
  if (isNaN(seg)) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function cargarCancion(idx, autoPlay = false) {
  idxCancion = idx;
  const c = CANCIONES_MAMA[idx];
  audio.src = c.archivo;
  tituloCancionEl.textContent = c.titulo;
  barraFill.style.width = "0%";
  tiempoEl.textContent = "0:00";
  if (autoPlay) reproducirAudio();
}

function reproducirAudio() {
  audio.play().then(() => {
    reproduciendo = true;
    btnPlay.textContent = "❚❚";
    waveformEl.classList.add("sonando");
  }).catch(() => {
    reproduciendo = false;
    btnPlay.textContent = "▶";
    waveformEl.classList.remove("sonando");
    tituloCancionEl.textContent = "Sube el .mp3 a assets/audio/ para reproducir";
  });
}

function pausarAudio() {
  audio.pause();
  reproduciendo = false;
  btnPlay.textContent = "▶";
  waveformEl.classList.remove("sonando");
}

btnPlay.addEventListener("click", () => {
  if (!audio.src) cargarCancion(0, true);
  else reproduciendo ? pausarAudio() : reproducirAudio();
});

btnPrev.addEventListener("click", () => {
  cargarCancion((idxCancion - 1 + CANCIONES_MAMA.length) % CANCIONES_MAMA.length, true);
});

btnNext.addEventListener("click", () => {
  cargarCancion((idxCancion + 1) % CANCIONES_MAMA.length, true);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  barraFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  tiempoEl.textContent = formatoTiempo(audio.currentTime);
});

audio.addEventListener("ended", () => {
  cargarCancion((idxCancion + 1) % CANCIONES_MAMA.length, true);
});

barraTrack.addEventListener("click", (e) => {
  if (!audio.duration) return;
  const rect = barraTrack.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});

cargarCancion(0, false);

// =========================================================
// 3. LÍNEA DE TIEMPO INTERACTIVA
// =========================================================
const timelineEl = document.getElementById("timelineMama");
RECUERDOS_MAMA.forEach((hito, i) => {
  const btn = document.createElement("button");
  btn.className = `hito-btn ${i % 2 === 0 ? "hito-izq" : "hito-der"}`;
  btn.innerHTML = `<span class="anio">${hito.anio}</span><span class="punto"></span>`;
  btn.addEventListener("click", () => abrirRecuerdo(i));
  timelineEl.appendChild(btn);
});

// =========================================================
// 4. SISTEMA DE MODALES (GALERÍA, CARTAS, RECUERDOS, SOBRE ELLA)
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

function abrirGaleria() {
  const tarjetas = FOTOS_MAMA.map((f) => `
    <div class="foto-card-modal">
      <div class="img-slot">
        ${f.imagen ? `<img src="${f.imagen}" alt="${f.titulo}">` : "📷 Foto por agregar"}
      </div>
      <strong>${f.titulo}</strong>
      <span>${f.desc}</span>
    </div>
  `).join("");

  abrirModal("Galería de Fotos", "Nuestros instantes favoritos contigo.", `<div class="galeria-modal-grid">${tarjetas}</div>`);
}

let idxCarta = 0;
function abrirCartas(indice = 0) {
  idxCarta = indice;
  const c = CARTAS_MAMA[idxCarta];
  abrirModal(
    c.titulo,
    `Carta ${idxCarta + 1} de ${CARTAS_MAMA.length}`,
    `
      <div class="carta-papel">
        <p>${c.texto}</p>
        <div class="carta-firma">${c.firma}</div>
      </div>
      <div class="modal-nav-fila">
        <button class="btn-modal" onclick="cambiarCarta(-1)">← Anterior</button>
        <button class="btn-modal" onclick="cambiarCarta(1)">Siguiente →</button>
      </div>
    `
  );
}

function cambiarCarta(delta) {
  const nuevo = (idxCarta + delta + CARTAS_MAMA.length) % CARTAS_MAMA.length;
  abrirCartas(nuevo);
}

function abrirRecuerdo(indice) {
  const r = RECUERDOS_MAMA[indice];
  abrirModal(
    `${r.anio} · ${r.titulo}`,
    "Nuestros Recuerdos",
    `<div class="carta-papel"><p>${r.texto}</p></div>`
  );
}

function abrirSobreElla() {
  abrirModal(
    "Sobre Daisy",
    "Pequeñas verdades que queremos que nunca olvides.",
    `
      <div class="carta-papel">
        <p style="margin-bottom:0.75rem;">• Tienes un don especial para sostener y alegrar a los que quieres.</p>
        <p style="margin-bottom:0.75rem;">• Tu esfuerzo diario no pasa desapercibido, aunque a veces no lo digamos lo suficiente.</p>
        <p>• Este rincón es solo tuyo para volver cada vez que necesites una sonrisa.</p>
      </div>
    `
  );
}
