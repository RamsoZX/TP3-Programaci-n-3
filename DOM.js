// Ejercicio DOM
// Ejercicio 9 - Cambiar texto del título
function cambiarTexto() {
  document.getElementById("titulo").innerText = "Hola Mundo con Javascript";
}

// Ejercicio 10 - Cambiar color y centrar título
function cambiarEstilo() {
  const titulo = document.getElementById("titulo");
  titulo.style.color = "red";
  titulo.style.textAlign = "center";
}

// Ejercicio 11 - Crear div dinámico
function creaDiv() {
  const nuevoDiv = document.createElement("div");
  nuevoDiv.innerText = "Javascript permite crear páginas dinámicas.";
  nuevoDiv.style.backgroundColor = "red";
  nuevoDiv.style.color = "white";
  nuevoDiv.style.textAlign = "center";
  nuevoDiv.style.padding = "10px";
  nuevoDiv.style.marginTop = "10px";
  document.body.appendChild(nuevoDiv);
}
