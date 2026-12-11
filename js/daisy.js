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

// ---- COLLAGE "SOBRE ELLA" (4 fotos izquierda + texto centro + 4 fotos derecha) ----
const COLLAGE_SOBRE_ELLA = {
  tituloScript: "Para ti, Mamá",
  parrafoInicialMayus: "HOY TENGO UNA Y MIL RAZONES PARA AGRADECERTE POR TODO LO QUE ERES, POR TU PACIENCIA, TU FUERZA Y EL AMOR CON EL QUE CUIDAS A NUESTRA FAMILIA.",
  parrafoSuave1: "Porque incluso en los días difíciles siempre encuentras la manera de levantarnos, aconsejarnos y recordarnos lo que realmente importa.",
  fraseDestacada1: "¡GRACIAS POR ESTAR SIEMPRE!",
  citaCursiva: "Eres sin duda el corazón de nuestra casa y el ejemplo que siempre llevo conmigo.",
  parrafoMayus2: "POR TI APRENDÍ A NO RENDIRME, A TRABAJAR CON GANAS Y A VALORAR CADA LOGRO. LE DEBES TUS DONES AL MUNDO, PERO NOSOTROS SOMOS LOS MÁS AFORTUNADOS DE TENERTE.",
  fraseDestacada2: "TE QUIERO CON TODO MI CORAZÓN",
  parrafoCierre: "Hemos pasado momentos de todo tipo, risas, aprendizajes y retos, pero siempre salimos adelante gracias a tu cariño y entrega. Este pequeño espacio es solo una muestra de cuánto te valoro.",
  tituloFinalScript: "Feliz Cumpleaños",
  subFinal: "QUE DIOS BENDIGA SIEMPRE TU VIDA Y CADA PASO QUE DES",
  fechaFinal: "26 · 04 · DAISY MAGALY",

  // Sube tus fotos a assets/img/ y coloca aquí su ruta (ej. "../assets/img/mama_1.jpg")
  fotosIzquierda: [
    { pie: "Foto 1", imagen: "" },
    { pie: "Foto 2", imagen: "" },
    { pie: "Foto 3", imagen: "" },
    { pie: "Foto 4", imagen: "" }
  ],
  fotosDerecha: [
    { pie: "Foto 5", imagen: "" },
    { pie: "Foto 6", imagen: "" },
    { pie: "Foto 7", imagen: "" },
    { pie: "Foto 8", imagen: "" }
  ]
};

// ---- CARTAS POR CUMPLEAÑOS DESDE 2027 (Solo visibles el 26 de abril de cada año) ----
const CARTAS_ANUALES = [
  {
    anio: 2027,
    titulo: "Carta de tu cumpleaños 2027",
    texto: "Querida mamá,\n\nSi estás leyendo esto es porque hoy es 26 de abril de 2027. Escribí esta carta pensando en este nuevo año que estamos viviendo y en lo agradecido que estoy por cada sacrificio que hiciste para que yo pudiera seguir creciendo.\n\n(Aquí puedes reemplazar este texto con tu carta completa para el 2027).",
    firma: "Con todo mi cariño, Benjamín"
  },
  {
    anio: 2028,
    titulo: "Carta de tu cumpleaños 2028",
    texto: "Querida mamá,\n\n¡Feliz 26 de abril de 2028! Un año más juntos y un nuevo capítulo para celebrar tu vida. (Aquí escribirás tu carta para el 2028).",
    firma: "Con todo mi cariño, Benjamín"
  },
  {
    anio: 2029,
    titulo: "Carta de tu cumpleaños 2029",
    texto: "Querida mamá,\n\n¡Feliz cumpleaños 2029! Gracias por seguir iluminando cada etapa de nuestras vidas. (Aquí escribirás tu carta para el 2029).",
    firma: "Con todo mi cariño, Benjamín"
  },
  {
    anio: 2030,
    titulo: "Carta de tu cumpleaños 2030",
    texto: "Querida mamá,\n\nLlegamos al 2030 celebrándote como mereces. (Aquí escribirás tu carta para el 2030).",
    firma: "Con todo mi cariño, Benjamín"
  }
];

const FOTOS_MAMA = [
  { titulo: "Nuestro momento favorito", desc: "Sube tus fotos a assets/img/ y pon la ruta aquí.", imagen: "" },
  { titulo: "Un día inolvidable", desc: "Espacio listo para otro recuerdo especial.", imagen: "" },
  { titulo: "Sonrisas en familia", desc: "Espacio listo para una foto juntos.", imagen: "" },
  { titulo: "Para recordar siempre", desc: "Espacio listo para agregar más momentos.", imagen: "" }
];

const RECUERDOS_MAMA = [
  { anio: "2000", titulo: "El comienzo de nuestra historia", texto: "Aquí puedes escribir un recuerdo especial de esta etapa o de los inicios de la familia." },
  { anio: "2012", titulo: "Años de aprendizajes", texto: "Espacio para contar una anécdota graciosa o un momento clave que compartieron." },
  { anio: "2018", titulo: "Creciendo juntos", texto: "Un logro familiar, un viaje o una memoria que siempre sacan a relucir en la mesa." },
  { anio: "2026", titulo: "Hoy y lo que viene", texto: "Celebrando quién eres hoy y todo lo bonito que todavía nos falta vivir juntos." }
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
// 4. MODALES CON ANIMACIÓN DE DESLIZAMIENTO HACIA ARRIBA
// =========================================================
const modalOverlay = document.getElementById("modalOverlay");
const modalCaja = document.getElementById("modalCaja");
const modalTitulo = document.getElementById("modalTitulo");
const modalSub = document.getElementById("modalSub");
const modalCuerpo = document.getElementById("modalCuerpo");

function abrirModal(titulo, sub, html, esAncha = false) {
  modalCaja.classList.toggle("modal-ancha", esAncha);
  modalTitulo.textContent = titulo;
  modalSub.textContent = sub;
  modalCuerpo.innerHTML = html;

  // Reinicia la animación de deslizamiento hacia arriba cada vez que se abre
  modalOverlay.classList.remove("abierto");
  void modalOverlay.offsetWidth;
  modalOverlay.classList.add("abierto");
}

function cerrarModal() {
  modalOverlay.classList.remove("abierto");
}

document.getElementById("modalCerrar").addEventListener("click", cerrarModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) cerrarModal();
});

// ---- GALERÍA Y RECUERDOS ----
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

  abrirModal("Galería de Fotos", "Nuestros instantes favoritos contigo.", `<div class="galeria-modal-grid">${tarjetas}</div>`, false);
}

function abrirRecuerdo(indice) {
  const r = RECUERDOS_MAMA[indice];
  abrirModal(
    `${r.anio} · ${r.titulo}`,
    "Nuestros Recuerdos",
    `<div class="carta-papel"><p>${r.texto}</p></div>`,
    false
  );
}

// ---- INTERFAZ "SOBRE ELLA" (MODELO COLLAGE DE 8 FOTOS) ----
function renderColumnaFotos(lista) {
  return lista.map((f, idx) => `
    <div class="collage-foto-slot">
      <div class="collage-foto-marco">
        ${f.imagen ? `<img src="${f.imagen}" alt="${f.pie}">` : `📷 ${f.pie}`}
      </div>
      <div class="collage-foto-pie">${f.pie}</div>
    </div>
  `).join("");
}

function abrirSobreElla() {
  const d = COLLAGE_SOBRE_ELLA;
  const html = `
    <div class="collage-marco">
      <div class="collage-col-fotos">
        ${renderColumnaFotos(d.fotosIzquierda)}
      </div>

      <div class="collage-centro">
        <div>
          <div class="collage-corazones">♥ ♡ ♥</div>
          <div class="collage-script-top">${d.tituloScript}</div>
        </div>

        <p class="collage-bloque-mayus">${d.parrafoInicialMayus}</p>
        <p class="collage-bloque-texto">${d.parrafoSuave1}</p>

        <div class="collage-destacado">${d.fraseDestacada1}</div>

        <p class="collage-cursiva-cita">${d.citaCursiva}</p>
        <p class="collage-bloque-mayus">${d.parrafoMayus2}</p>

        <div class="collage-destacado">♥ ${d.fraseDestacada2} ♥</div>

        <p class="collage-bloque-texto">${d.parrafoCierre}</p>

        <div class="collage-footer">
          <div class="collage-footer-script">${d.tituloFinalScript}</div>
          <p class="collage-bloque-mayus" style="margin-top:0.45rem;">${d.subFinal}</p>
          <div class="collage-footer-fecha">${d.fechaFinal}</div>
        </div>
      </div>

      <div class="collage-col-fotos">
        ${renderColumnaFotos(d.fotosDerecha)}
      </div>
    </div>
  `;

  abrirModal("Sobre Ella", "Un cuadro especial con nuestros recuerdos y palabras para ti.", html, true);
}

// ---- INTERFAZ "CARTAS" (2027 EN ADELANTE — SOLO VISIBLES ESE DÍA) ----
function esDiaDeCarta(anio) {
  const params = new URLSearchParams(window.location.search);
  const testParam = params.get("test");

  // Modo prueba para ti: ?test=2027 (desbloquea ese año) o ?test=1 (desbloquea 2027)
  if (testParam === String(anio)) return true;
  if (testParam === "1" && anio === 2027) return true;

  const hoy = new Date();
  // Abril es el mes 3 en JavaScript (0 = enero, 3 = abril)
  return hoy.getFullYear() === anio && hoy.getMonth() === 3 && hoy.getDate() === 26;
}

function estadoFechaCarta(anio) {
  const hoy = new Date();
  const fechaCartaInicio = new Date(anio, 3, 26, 0, 0, 0);
  const fechaCartaFin = new Date(anio, 3, 26, 23, 59, 59);

  if (esDiaDeCarta(anio)) return "HOY";
  if (hoy < fechaCartaInicio) return "FUTURA";
  if (hoy > fechaCartaFin) return "PASADA";
  return "FUTURA";
}

function renderContenidoCartas(anioSeleccionado) {
  const carta = CARTAS_ANUALES.find((c) => c.anio === anioSeleccionado) || CARTAS_ANUALES[0];
  const estado = estadoFechaCarta(carta.anio);

  const tabsHtml = CARTAS_ANUALES.map((c) => {
    const abierta = esDiaDeCarta(c.anio);
    const activa = c.anio === carta.anio ? "activo" : "";
    return `
      <button class="carta-anio-btn ${activa}" onclick="actualizarVistaCartas(${c.anio})">
        <span>${abierta ? "🔓" : "🔒"}</span>
        <span>${c.anio}</span>
      </button>
    `;
  }).join("");

  let cuerpoCartaHtml = "";

  if (estado === "HOY") {
    cuerpoCartaHtml = `
      <div class="carta-recuadro">
        <div class="carta-encabezado">
          <h4>${carta.titulo}</h4>
          <span class="carta-etiqueta-fecha">26 de abril de ${carta.anio}</span>
        </div>
        <div class="carta-cuerpo-texto">${carta.texto}</div>
        <div class="carta-firma">${carta.firma}</div>
      </div>
    `;
  } else if (estado === "FUTURA") {
    cuerpoCartaHtml = `
      <div class="carta-sellada">
        <div class="icono-sello">✉️🔒</div>
        <h4>Carta sellada para tu cumpleaños ${carta.anio}</h4>
        <p>Esta carta fue escrita especialmente para ti y solo se abrirá durante el día exacto de tu cumpleaños.</p>
        <div class="fecha-desbloqueo">Visible únicamente el 26 de abril de ${carta.anio}</div>
      </div>
    `;
  } else {
    cuerpoCartaHtml = `
      <div class="carta-sellada">
        <div class="icono-sello">🕰️✉️</div>
        <h4>Cápsula del cumpleaños ${carta.anio}</h4>
        <p>Esta carta estuvo abierta únicamente durante el 26 de abril de ${carta.anio} y ahora descansa guardada en el recuerdo.</p>
        <div class="fecha-desbloqueo">26 de abril de ${carta.anio}</div>
      </div>
    `;
  }

  return `
    <div class="cartas-panel">
      <div class="cartas-tabs">${tabsHtml}</div>
      <div id="cartaActivaContenedor">${cuerpoCartaHtml}</div>
    </div>
  `;
}

function abrirCartas(anioInicial = 2027) {
  abrirModal(
    "Cartas de Cumpleaños",
    "Una carta escrita para ti en cada cumpleaños desde 2027, visible únicamente en tu día.",
    renderContenidoCartas(anioInicial),
    true
  );
}

function actualizarVistaCartas(anio) {
  modalCuerpo.innerHTML = renderContenidoCartas(anio);
}
