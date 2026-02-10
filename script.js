// Formulario
const form = document.getElementById("form");

form.addEventListener("submit", e => {
  e.preventDefault();

  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const message = document.getElementById("message").value;

  const link = `${location.origin}${location.pathname.replace("index.html","")}start.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&message=${encodeURIComponent(message)}`;

  const resultDiv = document.getElementById("result");
  const linkInput = document.getElementById("generatedLink");

  linkInput.value = link;
  resultDiv.style.display = "block";

  // Copiar automáticamente al portapapeles
  linkInput.select();
  document.execCommand('copy');
});

// Corazones animados
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = `${10 + Math.random()*20}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 500);

// Modal de donativo
const modal = document.getElementById("modal");
document.getElementById("donateBtn").onclick = () => modal.style.display = "flex";

function closeModal() { 
  modal.style.display = "none"; 
}


