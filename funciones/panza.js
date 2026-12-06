/*
 * Panza arriba: cuando Oreo lleva 5 minutos dormido, se gira despacio y queda
 * con las patitas hacia arriba. Al despertarlo vuelve a su posición.
 *
 * - Prueba rápida sin esperar 5 minutos: abre index.html?panza=0.1 (6 segundos).
 */
Mascota.agregarFuncion({
  nombre: "panza",

  reglas: {
    minutos: 5,
    segundosGiro: 4,
    // Cuántos milisegundos espera dormido antes de girarse.
    msParaGirar(pedido) {
      const n = Number(pedido);
      return (n > 0 ? n : this.minutos) * 60 * 1000;
    },
  },

  iniciar(M, reglas) {
    const estilo = document.createElement("style");
    estilo.textContent = `
      .mascota.panza-arriba .si-dormida {
        transform-box: view-box;
        transform-origin: 100px 158px;
        animation: girar-panza ${reglas.segundosGiro}s ease-in-out forwards;
      }
      @keyframes girar-panza {
        0% { transform: scaleY(1); }
        50% { transform: scaleY(0.12) rotate(-5deg); }
        100% { transform: scaleY(-1); }
      }
      @media (prefers-reduced-motion: reduce) {
        .mascota.panza-arriba .si-dormida { animation: none !important; transform: scaleY(-1); }
      }
    `;
    document.head.append(estilo);

    const espera = reglas.msParaGirar(new URLSearchParams(location.search).get("panza"));
    let temporizador = null;

    function enderezar() {
      clearTimeout(temporizador);
      temporizador = null;
      M.elemento.classList.remove("panza-arriba");
    }
    function programar() {
      enderezar();
      temporizador = setTimeout(() => {
        if (M.estaDormida()) M.elemento.classList.add("panza-arriba");
      }, espera);
    }

    M.en("duerme", programar);
    M.en("despierta", enderezar);
    if (M.estaDormida()) programar();
  },
});
