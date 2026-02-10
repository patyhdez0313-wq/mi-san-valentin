const params = location.search;

// Botón No con movimiento más suave
document.getElementById("no").onmouseover = e => {
  const card = document.querySelector(".card");
  const maxX = card.offsetWidth - e.target.offsetWidth;
  const maxY = card.offsetHeight - e.target.offsetHeight;
  const x = Math.random() * maxX - maxX/2;
  const y = Math.random() * maxY - maxY/2;
  e.target.style.transform = `translate(${x}px,${y}px)`;
};

// Botón Sí redirige a gracias.html con parámetros
function yes() {
  location.href = "gracias.html" + params;
}
