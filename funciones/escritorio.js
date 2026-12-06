/*
 * Escritorio: sólo actúa cuando Oreo corre como app de escritorio (carpeta escritorio/).
 * En el navegador no hace nada.
 *
 * - Fondo transparente: sólo se ve Oreo y sus botones, encima de tus ventanas.
 * - Barra de arriba para mover la ventana (y cualquier espacio vacío también la mueve).
 * - Botones: 📌 siempre encima sí/no, ⤢ tamaño, — minimizar, ✕ cerrar.
 */
Mascota.agregarFuncion({
  nombre: "escritorio",

  reglas: {
    tamanos: [
      [380, 580],
      [460, 760],
    ],
    siguienteTamano(indice) {
      const i = Number.isInteger(indice) && indice >= 0 ? indice : 0;
      return (i + 1) % this.tamanos.length;
    },
  },

  iniciar(M, reglas) {
    const app = window.oreoEscritorio;
    if (!app || !app.esEscritorio) return; // en el navegador, nada

    document.documentElement.classList.add("modo-escritorio");
    const estilo = document.createElement("style");
    estilo.textContent = `
      html.modo-escritorio, html.modo-escritorio body { background: transparent !important; }
      html.modo-escritorio body { -webkit-app-region: drag; }
      html.modo-escritorio .mascota, html.modo-escritorio #barra, html.modo-escritorio #paneles,
      html.modo-escritorio #aviso, html.modo-escritorio .escritorio-barra button { -webkit-app-region: no-drag; }
      html.modo-escritorio #paneles { top: 46px; max-height: calc(100vh - 104px); }
      html.modo-escritorio #barra {
        flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; scrollbar-width: thin;
        left: 6px; right: 6px; bottom: 6px; transform: none; max-width: none; padding: 4px; gap: 5px;
        border-radius: 14px; background: rgba(22, 16, 60, 0.55);
      }
      html.modo-escritorio #barra button { flex: 0 0 auto; white-space: nowrap; font-size: 0.8rem; padding: 0.35em 0.7em; }
      html.modo-escritorio #aviso { top: 46px; }
      .escritorio-barra {
        position: fixed; top: 6px; left: 6px; right: 6px; height: 34px; z-index: 30;
        display: flex; align-items: center; gap: 4px; padding: 0 6px 0 12px;
        border-radius: 12px; background: rgba(22, 16, 60, 0.78); color: #fff;
        font-size: 0.9rem; font-weight: 700; -webkit-app-region: drag; user-select: none;
        opacity: 0.35; transition: opacity 0.2s;
      }
      html.modo-escritorio body:hover .escritorio-barra { opacity: 1; }
      .escritorio-barra span { flex: 1; }
      .escritorio-barra button {
        width: 30px; height: 26px; border: 0; border-radius: 8px; cursor: pointer;
        background: transparent; color: #fff; font: inherit;
      }
      .escritorio-barra button:hover { background: rgba(255, 255, 255, 0.18); }
      .escritorio-barra button[aria-pressed="false"] { opacity: 0.5; }
      .escritorio-barra .cerrar-app:hover { background: #c42b1c; }
    `;
    document.head.append(estilo);

    const barra = document.createElement("div");
    barra.className = "escritorio-barra";
    const titulo = document.createElement("span");
    titulo.textContent = "🐾 " + (M.nombre || "Oreo");

    const crearBoton = (texto, ayuda, alPulsar, clase) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = texto;
      b.title = ayuda;
      b.setAttribute("aria-label", ayuda);
      if (clase) b.className = clase;
      b.addEventListener("click", alPulsar);
      return b;
    };

    let encima = M.leer("escritorio-encima", true);
    let tam = M.leer("escritorio-tamano", 0);
    const fijar = crearBoton("📌", "Siempre encima de las demás ventanas", async () => {
      encima = await app.fijar(!encima);
      M.guardar("escritorio-encima", encima);
      fijar.setAttribute("aria-pressed", String(encima));
      M.decir(encima ? "Me quedo encima de tus ventanas." : "Ahora me puedo esconder detrás.");
    });
    fijar.setAttribute("aria-pressed", String(encima));
    const tamano = crearBoton("⤢", "Cambiar tamaño", () => {
      tam = reglas.siguienteTamano(tam);
      M.guardar("escritorio-tamano", tam);
      app.tamano(...reglas.tamanos[tam]);
    });
    const minimizar = crearBoton("—", "Minimizar", () => app.minimizar());
    const cerrar = crearBoton("✕", "Cerrar a Oreo", () => app.cerrar(), "cerrar-app");

    barra.append(titulo, fijar, tamano, minimizar, cerrar);
    document.body.append(barra);

    // En la app ya está siempre encima: el botón 🪟 Flotar del navegador sobra.
    for (const b of document.querySelectorAll("#barra button")) {
      if (b.textContent.includes("Flotar")) b.hidden = true;
    }
    if (encima === false) app.fijar(false);
  },
});
