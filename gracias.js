const params = new URLSearchParams(location.search);
const from = decodeURIComponent(params.get("from") || "Alguien especial");
const to = decodeURIComponent(params.get("to") || "Mi San Valentín");
const message = decodeURIComponent(params.get("message") || "Gracias por estar en mi vida 💕");

document.getElementById("title").textContent = `Gracias por ser mi San Valentín, ${to}! 💖`;
document.getElementById("msg").textContent = message;
document.getElementById("sign").textContent = `Con cariño, ${from}`;
