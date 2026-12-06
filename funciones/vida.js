/*
 * Vida: movimientos de perro que Oreo hace solo, cuando está despierto y tranquilo.
 *
 * - Le da sed: saca la lengua jadeando y te pide agua.
 *
 * Las alas (cuando lo arrastras) y las vueltas (cuando está contento) van en
 * personaje.js y mascota.css: dependen del estado, no de esta función.
 */
Mascota.agregarFuncion({
  nombre: "vida",

  reglas: {
    cadaSegundos: 25,
    duracion: { sed: 4500 },
    frasesSed: [
      "Uf, tengo sed… ¿tomamos agua?",
      "Jadeo, jadeo… ¡agüita, porfa!",
      "Mi lengua pide agua. ¿Y la tuya?",
    ],
    // Qué hace en cada turno. azar va de 0 a 1 (Math.random()).
    elegir(azar, estado) {
      if (!estado || estado.dormida || estado.concentrada || estado.arrastrada || estado.feliz) return null;
      if (azar < 0.4) return "sed";
      return null;
    },
    clase(accion) {
      return accion === "sed" ? "tiene-sed" : null;
    },
  },

  iniciar(M, reglas) {
    const estilo = document.createElement("style");
    estilo.textContent = `
      .mascota .lengua { opacity: 0; }
      .mascota.tiene-sed .lengua {
        opacity: 1; transform-box: fill-box; transform-origin: 50% 0;
        animation: jadeo 0.28s ease-in-out infinite alternate;
      }
      @keyframes jadeo { from { transform: scaleY(1); } to { transform: scaleY(1.9); } }
    `;
    document.head.append(estilo);

    const tiene = (c) => M.elemento.classList.contains(c);
    let ocupada = false;

    function turno() {
      if (ocupada) return;
      const accion = reglas.elegir(Math.random(), {
        dormida: M.estaDormida(),
        concentrada: tiene("esta-concentrada"),
        arrastrada: tiene("esta-arrastrada"),
        feliz: tiene("esta-feliz"),
      });
      const clase = reglas.clase(accion);
      if (!clase) return;
      ocupada = true;
      M.elemento.classList.add(clase);
      if (accion === "sed") M.decir(reglas.frasesSed[Math.floor(Math.random() * reglas.frasesSed.length)]);
      setTimeout(() => {
        M.elemento.classList.remove(clase);
        ocupada = false;
      }, reglas.duracion[accion]);
    }

    setInterval(turno, reglas.cadaSegundos * 1000);
    M.en("duerme", () => {
      M.elemento.classList.remove("tiene-sed");
    });
  },
});
