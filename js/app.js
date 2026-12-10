document.getElementById("boton").addEventListener("click", () => {
  const ahora = new Date().toLocaleString("es-ES");
  document.getElementById("fecha").textContent = "Fecha y hora: " + ahora;
});