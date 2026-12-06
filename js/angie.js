// =========================================================
// 1. LISTA DE CANCIONES (Sube tus .mp3 a assets/audio/)
// =========================================================
const CANCIONES = [
  {
    titulo: "Canción 1 (Ejemplo)",
    subtitulo: "Cover / Dedicatoria",
    archivo: "../assets/audio/cancion1.mp3",
    icono: "♪"
  },
  {
    titulo: "Canción 2 (Ejemplo)",
    subtitulo: "Para escuchar tranquila",
    archivo: "../assets/audio/cancion2.mp3",
    icono: "♡"
  },
  {
    titulo: "Canción 3 (Ejemplo)",
    subtitulo: "Especial",
    archivo: "../assets/audio/cancion3.mp3",
    icono: "✦"
  }
];

// =========================================================
// 2. MOTOR DEL REPRODUCTOR (Streaming directo sin descargar)
// =========================================================
const audio = new Audio();
let indiceActual = 0;
let estaReproduciendo = false;

const listaEl = document.getElementById("listaCanciones");
const buscadorEl = document.getElementById("buscadorMusica");
const tituloActualEl = document.getElementById("ahoraTitulo");
const estadoActualEl = document.getElementById("ahoraEstado");
const btnPlayEl = document.getElementById("btnPlay");
const barraFillEl = document.getElementById("barraFill");
const barraEl = document.getElementById("barraProgreso");
const tiempoActualEl = document.getElementById("tiempoActual");
const tiempoTotalEl = document.getElementById("tiempoTotal");

function formatoTiempo(seg) {
  if (isNaN(seg)) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function renderizarCanciones(filtro = "") {
  const texto = filtro.trim().toLowerCase();
  listaEl.innerHTML = "";

  CANCIONES.forEach((c, idx) => {
    if (texto && !c.titulo.toLowerCase().includes(texto) && !c.subtitulo.toLowerCase().includes(texto)) {
      return;
    }

    const li = document.createElement("li");
    li.className = "cancion-item" + (idx === indiceActual ? " activa" : "");
    li.innerHTML = `
      <div class="cancion-cover">${c.icono || "♪"}</div>
      <div class="cancion-info">
        <div class="cancion-titulo">${c.titulo}</div>
        <div class="cancion-sub">${c.subtitulo}</div>
      </div>
    `;
    li.addEventListener("click", () => seleccionarCancion(idx, true));
    listaEl.appendChild(li);
  });
}

function seleccionarCancion(idx, reproducirAhora = false) {
  indiceActual = idx;
  const c = CANCIONES[idx];
  audio.src = c.archivo;
  tituloActualEl.textContent = c.titulo;
  estadoActualEl.textContent = c.subtitulo;
  barraFillEl.style.width = "0%";
  tiempoActualEl.textContent = "0:00";
  renderizarCanciones(buscadorEl.value);

  if (reproducirAhora) {
    reproducir();
  }
}

function reproducir() {
  audio.play().then(() => {
    estaReproduciendo = true;
    btnPlayEl.textContent = "❚❚";
    estadoActualEl.textContent = "Reproduciendo...";
  }).catch(() => {
    estaReproduciendo = false;
    btnPlayEl.textContent = "▶";
    estadoActualEl.textContent = "Sube este .mp3 a assets/audio/ para escucharlo";
  });
}

function pausar() {
  audio.pause();
  estaReproduciendo = false;
  btnPlayEl.textContent = "▶";
  estadoActualEl.textContent = "En pausa";
}

btnPlayEl.addEventListener("click", () => {
  if (!audio.src) {
    seleccionarCancion(0, true);
    return;
  }
  estaReproduciendo ? pausar() : reproducir();
});

document.getElementById("btnPrev").addEventListener("click", () => {
  const nuevo = (indiceActual - 1 + CANCIONES.length) % CANCIONES.length;
  seleccionarCancion(nuevo, true);
});

document.getElementById("btnNext").addEventListener("click", () => {
  const nuevo = (indiceActual + 1) % CANCIONES.length;
  seleccionarCancion(nuevo, true);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  barraFillEl.style.width = `${pct}%`;
  tiempoActualEl.textContent = formatoTiempo(audio.currentTime);
  tiempoTotalEl.textContent = formatoTiempo(audio.duration);
});

audio.addEventListener("ended", () => {
  const siguiente = (indiceActual + 1) % CANCIONES.length;
  seleccionarCancion(siguiente, true);
});

barraEl.addEventListener("click", (e) => {
  if (!audio.duration) return;
  const rect = barraEl.getBoundingClientRect();
  const proporcion = (e.clientX - rect.left) / rect.width;
  audio.currentTime = proporcion * audio.duration;
});

buscadorEl.addEventListener("input", (e) => renderizarCanciones(e.target.value));

renderizarCanciones();
seleccionarCancion(0, false);

// =========================================================
// 3. SISTEMA DE MODALES (4 SLOTS + PANEL DE APOYO)
// =========================================================
const modalOverlay = document.getElementById("modalOverlay");
const modalTitulo = document.getElementById("modalTitulo");
const modalSub = document.getElementById("modalSub");
const modalCuerpo = document.getElementById("modalCuerpo");

let intervaloActivo = null;

function limpiarIntervalos() {
  if (intervaloActivo) {
    clearInterval(intervaloActivo);
    intervaloActivo = null;
  }
}

function abrirModal(titulo, sub, html) {
  limpiarIntervalos();
  modalTitulo.textContent = titulo;
  modalSub.textContent = sub;
  modalCuerpo.innerHTML = html;
  modalOverlay.classList.add("abierto");
}

function cerrarModal() {
  limpiarIntervalos();
  modalOverlay.classList.remove("abierto");
}

document.getElementById("modalCerrar").addEventListener("click", cerrarModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) cerrarModal();
});

// ---- LOS 4 SLOTS CENTRALES ----
function abrirSlot(tipo) {
  if (tipo === "fotos") {
    abrirModal(
      "Fotos",
      "Momentos guardados sin prisa.",
      `<div class="lista-items">
        <div class="item-caja">Aquí iremos agregando las fotos que subas a la carpeta <code>assets/img/</code>.</div>
      </div>`
    );
  } else if (tipo === "recordatorios") {
    abrirModal(
      "Recordatorios",
      "Cosas pequeñas que a veces se olvidan en días pesados.",
      `<div class="lista-items">
        <div class="item-caja">• Toma agua y descansa la vista unos minutos si llevas mucho tiempo estudiando.</div>
        <div class="item-caja">• Avanzar lento sigue siendo avanzar.</div>
        <div class="item-caja">• No tienes que resolverlo todo hoy.</div>
      </div>`
    );
  } else if (tipo === "videos") {
    abrirModal(
      "Videos",
      "Clips cortos para cuando quieras ver algo distinto.",
      `<div class="lista-items">
        <div class="item-caja">Espacio listo para incrustar videos cortos o enlaces privados.</div>
      </div>`
    );
  } else if (tipo === "slot4") {
    abrirModal(
      "Espacio reservado",
      "Cuarto bloque listo para lo que decidas poner aquí.",
      `<div class="item-caja">Puede ser un rincón de cartas, postres favoritos, metas del año o un archivo de frases.</div>`
    );
  }
}

// ---- PANEL DERECHO: COSAS PARA AYUDARTE ----
const MENSAJES_APOYO = [
  "No tienes que estar bien todo el tiempo ni fingir que nada pesa. Tómate tu espacio y ve a tu ritmo.",
  "Un día pesado no borra todo el esfuerzo que vienes haciendo. Solo significa que hoy necesitas un respiro.",
  "No hace falta cargar con todo en silencio. Si algún día quieres hablar, distraerte o simplemente no pensar en nada, aquí estoy.",
  "Bajar la velocidad un rato no es rendirse; es cuidarte para poder seguir."
];
let idxMensaje = 0;

function abrirAyuda(modo) {
  if (modo === "triste") {
    abrirModal(
      "Cuando el día pese un poco",
      "Sin presión, solo unas palabras para respirar.",
      `
        <div class="tarjeta-frase" id="fraseApoyo">${MENSAJES_APOYO[idxMensaje]}</div>
        <button class="btn-secundario" id="btnOtraFrase">Leer otro mensaje</button>
      `
    );
    document.getElementById("btnOtraFrase").addEventListener("click", () => {
      idxMensaje = (idxMensaje + 1) % MENSAJES_APOYO.length;
      document.getElementById("fraseApoyo").textContent = MENSAJES_APOYO[idxMensaje];
    });
  }

  else if (modo === "estres") {
    abrirModal(
      "Pausa para respirar (4 - 4 - 4)",
      "Sigue el ritmo del círculo durante un minuto para soltar tensión.",
      `
        <div class="respira-wrap">
          <div class="respira-circulo" id="circuloRespira">Listo</div>
          <p id="textoRespira" style="color: var(--muted); font-size: 0.84rem;">Pulsa iniciar cuando quieras.</p>
          <button class="btn-primario" id="btnRespira">Iniciar respiración</button>
        </div>
      `
    );

    const circulo = document.getElementById("circuloRespira");
    const texto = document.getElementById("textoRespira");
    const btn = document.getElementById("btnRespira");
    const fases = [
      { label: "Inhala", desc: "Toma aire despacio por la nariz (4s)", crecer: true },
      { label: "Sostén", desc: "Mantén el aire con calma (4s)", crecer: true },
      { label: "Exhala", desc: "Suelta el aire suavemente (4s)", crecer: false }
    ];

    btn.addEventListener("click", () => {
      if (intervaloActivo) {
        limpiarIntervalos();
        circulo.classList.remove("inhalar");
        circulo.textContent = "Pausado";
        btn.textContent = "Reanudar";
        return;
      }

      let paso = 0;
      function ejecutarPaso() {
        const f = fases[paso];
        circulo.textContent = f.label;
        texto.textContent = f.desc;
        circulo.classList.toggle("inhalar", f.crecer);
        paso = (paso + 1) % fases.length;
      }

      btn.textContent = "Detener";
      ejecutarPaso();
      intervaloActivo = setInterval(ejecutarPaso, 4000);
    });
  }

  else if (modo === "feliz") {
    abrirModal(
      "Un rato para despejar la mente",
      "Encuentra los 6 pares para celebrar el buen ánimo.",
      `
        <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--muted);">
          <span id="memIntentos">Intentos: 0</span>
          <span id="memEstado">En juego</span>
        </div>
        <div class="memoria-grid" id="memoriaGrid"></div>
        <button class="btn-secundario" id="btnReiniciarMem">Reiniciar juego</button>
      `
    );
    iniciarJuegoMemoria();
    document.getElementById("btnReiniciarMem").addEventListener("click", iniciarJuegoMemoria);
  }

  else if (modo === "pausa") {
    abrirModal(
      "Descanso corto de 5 minutos",
      "Aléjate un momento de la pantalla o cierra los ojos unos instantes.",
      `
        <div style="text-align:center; padding: 1rem 0;">
          <div id="timerPausa" style="font-family: var(--font-serif); font-size: 2.8rem; font-weight: 600; font-variant-numeric: tabular-nums; margin-bottom: 0.6rem; color: var(--pink-deep);">05:00</div>
          <p id="timerMsg" style="font-size: 0.82rem; color: var(--muted); margin-bottom: 1rem;">Cuando termine, vuelve con calma.</p>
          <button class="btn-primario" id="btnIniciarPausa">Empezar 5 min</button>
        </div>
      `
    );

    let segundosRestantes = 300;
    const display = document.getElementById("timerPausa");
    const btn = document.getElementById("btnIniciarPausa");

    btn.addEventListener("click", () => {
      if (intervaloActivo) {
        limpiarIntervalos();
        btn.textContent = "Continuar";
        return;
      }
      btn.textContent = "Pausar";
      intervaloActivo = setInterval(() => {
        segundosRestantes--;
        const m = Math.floor(segundosRestantes / 60);
        const s = segundosRestantes % 60;
        display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
        if (segundosRestantes <= 0) {
          limpiarIntervalos();
          document.getElementById("timerMsg").textContent = "Pausa terminada. Espero que te sientas más ligera.";
          btn.textContent = "Reiniciar";
          segundosRestantes = 300;
        }
      }, 1000);
    });
  }
}

// Minijuego de Memoria (iconos suaves acordes al tema)
function iniciarJuegoMemoria() {
  const simbolos = ["🌸", "☕", "🎀", "🌷", "☁️", "✨"];
  const mazo = [...simbolos, ...simbolos].sort(() => Math.random() - 0.5);
  const grid = document.getElementById("memoriaGrid");
  const intentosEl = document.getElementById("memIntentos");
  const estadoEl = document.getElementById("memEstado");

  let seleccionadas = [];
  let bloqueado = false;
  let intentos = 0;
  let aciertos = 0;

  grid.innerHTML = "";
  intentosEl.textContent = "Intentos: 0";
  estadoEl.textContent = "En juego";

  mazo.forEach((icono) => {
    const btn = document.createElement("button");
    btn.className = "carta-mem";
    btn.dataset.icono = icono;
    btn.textContent = "";

    btn.addEventListener("click", () => {
      if (bloqueado || btn.classList.contains("volteada") || btn.classList.contains("resuelta")) return;

      btn.classList.add("volteada");
      btn.textContent = icono;
      seleccionadas.push(btn);

      if (seleccionadas.length === 2) {
        intentos++;
        intentosEl.textContent = `Intentos: ${intentos}`;
        const [a, b] = seleccionadas;

        if (a.dataset.icono === b.dataset.icono) {
          a.classList.add("resuelta");
          b.classList.add("resuelta");
          seleccionadas = [];
          aciertos++;
          if (aciertos === simbolos.length) {
            estadoEl.textContent = "¡Completado!";
          }
        } else {
          bloqueado = true;
          setTimeout(() => {
            a.classList.remove("volteada");
            b.classList.remove("volteada");
            a.textContent = "";
            b.textContent = "";
            seleccionadas = [];
            bloqueado = false;
          }, 650);
        }
      }
    });

    grid.appendChild(btn);
  });
}
