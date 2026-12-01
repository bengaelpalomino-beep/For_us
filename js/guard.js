function verificarAcceso(usuarioEsperado) {
  const autorizado = sessionStorage.getItem("for_us_usuario");
  if (autorizado !== usuarioEsperado) {
    window.location.replace("../index.html");
  }
}

function cerrarSesion() {
  sessionStorage.removeItem("for_us_usuario");
  window.location.href = "../index.html";
}
