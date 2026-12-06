/*
 * Ladrido: Oreo ladra ("¡guau, guau!") cuando te recuerda algo
 * (tomar agua, estirarte, descansar los ojos, hacer una pausa…).
 *
 * - El ladrido es sintetizado: no hay archivos de audio.
 * - Respeta el botón 🔔/🔕 de la barra: si está en silencio, no ladra.
 * - El navegador sólo deja sonar después de tu primer clic o tecla en la página.
 */
Mascota.agregarFuncion({
  nombre: "ladrido",

  reglas: {
    // Palabras que convierten una frase en un recordatorio.
    palabras: ["agua", "espalda", "estír", "estir", "descans", "pausa", "quieto", "ojos", "lograste", "cumplida"],
    esRecordatorio(texto) {
      if (typeof texto !== "string" || !texto.trim()) return false;
      const t = texto.toLowerCase();
      return this.palabras.some((p) => t.includes(p));
    },
    // Dos ladridos: cada uno es [segundo de inicio, tono inicial, tono final, duración].
    ladridos: [
      [0, 620, 260, 0.16],
      [0.24, 680, 280, 0.18],
    ],
  },

  iniciar(M, reglas) {
    const estilo = document.createElement("style");
    estilo.textContent = `
      .mascota.ladra .dibujo svg { animation: ladrar 0.24s ease-out 2; }
      @keyframes ladrar { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-6%) scale(1.03); } }
    `;
    document.head.append(estilo);

    const Contexto = window.AudioContext || window.webkitAudioContext;
    let audio = null;
    function preparar() {
      if (!Contexto) return;
      if (!audio) audio = new Contexto();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    }
    document.addEventListener("pointerdown", preparar);
    document.addEventListener("keydown", preparar);

    function guau() {
      if (M.silenciada() || !audio || audio.state !== "running") return;
      const t0 = audio.currentTime + 0.02;
      for (const [inicio, desde, hasta, dura] of reglas.ladridos) {
        const t = t0 + inicio;
        const osc = audio.createOscillator();
        const filtro = audio.createBiquadFilter();
        const vol = audio.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(desde, t);
        osc.frequency.exponentialRampToValueAtTime(hasta, t + dura);
        filtro.type = "bandpass";
        filtro.frequency.value = 900;
        filtro.Q.value = 1.2;
        vol.gain.setValueAtTime(0.0001, t);
        vol.gain.exponentialRampToValueAtTime(0.35, t + 0.015);
        vol.gain.exponentialRampToValueAtTime(0.0001, t + dura);
        osc.connect(filtro).connect(vol).connect(audio.destination);
        osc.start(t);
        osc.stop(t + dura + 0.02);
      }
    }

    M.en("dice", (texto) => {
      if (!reglas.esRecordatorio(texto)) return;
      guau();
      M.elemento.classList.remove("ladra");
      void M.elemento.offsetWidth; // reinicia la animación
      M.elemento.classList.add("ladra");
      setTimeout(() => M.elemento.classList.remove("ladra"), 600);
    });

    if (!Contexto) M.decir("Tu navegador no deja que ladre, pero igual te recuerdo las cosas.");
  },
});
