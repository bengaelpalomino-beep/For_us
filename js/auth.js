function normalizar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function validarClave(claveNormalizada, codigos) {
  if (!codigos || codigos.length === 0) return false;
  if (claveNormalizada.length !== codigos.length) return false;
  for (let i = 0; i < codigos.length; i++) {
    if (claveNormalizada.charCodeAt(i) !== codigos[i]) return false;
  }
  return true;
}

const USUARIOS = {
  fernan: {
    codigos: [118, 97, 109, 111, 115, 32, 97, 32, 99, 111, 109, 101, 114, 32, 112, 111, 108, 108, 105, 116, 111, 32, 97, 32, 108, 97, 32, 98, 114, 97, 115, 97],
    ruta: "perfiles/fernan.html"
  },
  daisy: {
    codigos: [108, 101, 32, 100, 101, 98, 101, 115, 32, 116, 117, 115, 32, 100, 111, 110, 101, 115, 32, 97, 108, 32, 109, 117, 110, 100, 111],
    ruta: "perfiles/daisy.html"
  },
  lucia: {
    codigos: [],
    ruta: "perfiles/lucia.html"
  },
  gael: {
    codigos: [],
    ruta: "perfiles/gael.html"
  },
  angie: {
    codigos: [51, 49, 49, 54, 48, 49],
    ruta: "perfiles/angie.html"
  }
};

const form = document.getElementById("loginForm");
const errorEl = document.getElementById("mensajeError");
const cardEl = document.getElementById("loginCard");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const usuario = normalizar(document.getElementById("nombre").value);
  const clave = normalizar(document.getElementById("clave").value);
  const registro = USUARIOS[usuario];

  if (!registro) {
    mostrarError("No encontré ese nombre en la lista.");
    return;
  }

  if (registro.codigos.length === 0) {
    mostrarError("Esta página aún está en preparación. Vuelve pronto.");
    return;
  }

  if (validarClave(clave, registro.codigos)) {
    sessionStorage.setItem("for_us_usuario", usuario);
    window.location.href = registro.ruta;
  } else {
    mostrarError("Contraseña incorrecta. Intenta de nuevo.");
  }
});

function mostrarError(msg) {
  errorEl.textContent = msg;
  cardEl.classList.remove("shake");
  void cardEl.offsetWidth;
  cardEl.classList.add("shake");
}
