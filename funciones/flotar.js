/*
 * Flotar: saca a tu mascota a una ventanita que queda ENCIMA de todas las demás
 * (Document Picture-in-Picture). Así te acompaña mientras trabajas en otra cosa.
 *
 * Funciona en Chrome y Edge 116+ y en Firefox 151+. En Safari no existe: ahí el
 * botón no aparece y la mascota se queda en su pestaña.
 */
Mascota.agregarFuncion({
  nombre: "flotar",
  iniciar(M) {
    if (!("documentPictureInPicture" in window)) return; // este navegador no puede: sin botón

    let ventana = null;
    const lugar = document.createComment("aquí vive la mascota cuando está en la página");
    const boton = M.boton({
      etiqueta: "🪟 Flotar",
      titulo: "Ventanita encima de todo",
      alPulsar: () => (ventana ? ventana.close() : flotar()),
    });

    async function flotar() {
      try {
        // Tiene que llamarse justo después del clic: el navegador lo exige.
        ventana = await documentPictureInPicture.requestWindow({ width: 260, height: 300 });
      } catch (e) {
        M.decir(`No pude flotar: ${e.message}`);
        return;
      }
      copiarEstilos(ventana.document);
      ventana.document.title = M.nombre;
      ventana.document.body.classList.add("ventana-flotante");
      M.elemento.before(lugar);
      ventana.document.body.append(M.elemento);
      M.flotando(true);
      M.vigilarActividad(ventana.document);
      boton.textContent = "↩️ Traer de vuelta";

      // Al cerrar la ventanita (con su X o con el botón), la mascota vuelve.
      ventana.addEventListener("pagehide", () => {
        lugar.replaceWith(M.elemento);
        M.flotando(false);
        ventana = null;
        boton.textContent = "🪟 Flotar";
      });
    }

    // La ventanita nace sin estilos: se copian los de esta página.
    function copiarEstilos(doc) {
      for (const hoja of document.styleSheets) {
        try {
          const estilo = doc.createElement("style");
          estilo.textContent = [...hoja.cssRules].map((r) => r.cssText).join("\n");
          doc.head.append(estilo);
        } catch (e) {
          // Algunos navegadores no dejan leer las reglas de un archivo local:
          // entonces se enlaza el mismo archivo.
          if (hoja.href) {
            const enlace = doc.createElement("link");
            enlace.rel = "stylesheet";
            enlace.href = hoja.href;
            doc.head.append(enlace);
          }
        }
      }
    }
  },
});
