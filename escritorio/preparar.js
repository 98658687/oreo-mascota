// Copia la página de la mascota (la misma que abres con doble clic) dentro de app/,
// que es lo que carga la app de escritorio. Se corre antes de abrir o empaquetar.
const fs = require("fs");
const path = require("path");

const raiz = path.join(__dirname, "..");
const destino = path.join(__dirname, "app");
const piezas = ["index.html", "personaje", "mascota", "funciones"];

fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino, { recursive: true });
for (const p of piezas) fs.cpSync(path.join(raiz, p), path.join(destino, p), { recursive: true });
console.log("Listo: página copiada en escritorio/app/");
