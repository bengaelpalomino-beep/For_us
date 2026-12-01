function iniciarCuentaRegresiva(mes, dia) {
  const esperaEl = document.getElementById("bloque-espera");
  const sorpresaEl = document.getElementById("bloque-sorpresa");
  const diasEl = document.getElementById("dias");
  const horasEl = document.getElementById("horas");
  const minutosEl = document.getElementById("minutos");
  const segundosEl = document.getElementById("segundos");

  const params = new URLSearchParams(window.location.search);
  const modoPrueba = params.get("test") === "1";

  function desbloquearSorpresa() {
    if (esperaEl) esperaEl.style.display = "none";
    if (sorpresaEl) sorpresaEl.style.display = "block";
  }

  function actualizar() {
    const ahora = new Date();
    const esHoy = (ahora.getMonth() === mes - 1) && (ahora.getDate() === dia);

    if (esHoy || modoPrueba) {
      desbloquearSorpresa();
      return;
    }

    if (esperaEl) esperaEl.style.display = "block";
    if (sorpresaEl) sorpresaEl.style.display = "none";

    const anioActual = ahora.getFullYear();
    let proximoCumple = new Date(anioActual, mes - 1, dia, 0, 0, 0);

    if (ahora > proximoCumple) {
      proximoCumple = new Date(anioActual + 1, mes - 1, dia, 0, 0, 0);
    }

    const diff = proximoCumple - ahora;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    if (diasEl) diasEl.textContent = String(dias).padStart(2, "0");
    if (horasEl) horasEl.textContent = String(horas).padStart(2, "0");
    if (minutosEl) minutosEl.textContent = String(minutos).padStart(2, "0");
    if (segundosEl) segundosEl.textContent = String(segundos).padStart(2, "0");
  }

  actualizar();
  setInterval(actualizar, 1000);
}
