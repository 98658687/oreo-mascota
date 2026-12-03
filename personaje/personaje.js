/*
 * personaje.js — TU MASCOTA. Este es el archivo que más vas a cambiar.
 *
 * Brote es el EJEMPLO. En el taller lo reemplazas por un personaje inventado por ti:
 * tu dibujo, tu nombre y tus frases. (data-ejemplo marca el dibujo de Brote; el
 * diagnóstico la usa para saber si todavía es el de ejemplo.)
 *
 * Reglas para que todo funcione (las revisa diagnostico.html y `node --test`):
 *   - nombre: cómo se llama.
 *   - frases: una lista por cada momento. Al menos una frase en cada uno.
 *   - dibujo.svg: el dibujo. Para que se anime necesita partes con estas clases:
 *        class="ojo"     → cada ojo (parpadea, se cierra al dormir)      OBLIGATORIO
 *        class="boca"    → la boca (se mueve cuando habla)               OBLIGATORIO
 *        class="cuerpo"  → el cuerpo (respira)                           recomendado
 *        class="mueve"   → algo que se mece: hoja, antena, cola, oreja   opcional
 *   - Caras (opcional): una parte con class="si-feliz" sólo se ve cuando está
 *     feliz; con class="no-feliz" se esconde en ese momento. Los estados son
 *     feliz, dormida, concentrada (pomodoro) y arrastrada. Brote tiene tres:
 *     tócalo, arrástralo y empieza un pomodoro.
 *     ¿Prefieres imágenes? Cambia dibujo por:
 *        dibujo: { imagenes: { normal: "personaje/normal.png", dormida: "personaje/dormida.png" } }
 *
 * Este personaje de ejemplo es Brote. Reemplázalo por el tuyo.
 */
const PERSONAJE = {
  nombre: "Brote",
  descripcion: "Un brote tranquilo y curioso que crece cuando terminas lo que empiezas.",

  frases: {
    saludo: ["¡Hola! Aquí estoy.", "Buen día para crecer un poco.", "¿Empezamos?"],
    toque: ["¡Je! Eso hace cosquillas.", "Hola, hola.", "Sigo aquí.", "¿Me regaste? Ah, no. Igual gracias."],
    ocio: ["¿Y si tomas un poco de agua?", "Estira la espalda, yo te espero.", "Una cosa a la vez.", "Me gusta este sol."],
    dormir: ["Voy a cerrar los ojitos un rato...", "Zzz... avísame si me necesitas."],
    despertar: ["¡Ya desperté!", "Mmm... ¿qué me perdí?"],
    pomodoroInicio: ["25 minutos. Yo cuido que nadie te moleste.", "A concentrarse. Nos vemos al final."],
    pomodoroFin: ["¡Terminaste! Levántate y estira cinco minutos.", "¡Bien hecho! Crecí un poquito gracias a ti."],
  },

  dibujo: {
    svg: `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" data-ejemplo="brote">
  <ellipse cx="100" cy="186" rx="58" ry="8" fill="#000" opacity="0.12"/>
  <g class="mueve">
    <path d="M100 52 C100 40 99 30 97 22" stroke="#3f7d32" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M97 26 C84 8 62 10 62 26 C76 33 90 32 97 26 Z" fill="#5aa84a"/>
    <path d="M98 22 C110 4 134 6 134 22 C121 31 106 30 98 22 Z" fill="#6dbd5a"/>
  </g>
  <g class="cuerpo">
    <path d="M100 48 C150 48 174 88 174 128 C174 164 142 184 100 184 C58 184 26 164 26 128 C26 88 50 48 100 48 Z" fill="#79c46c"/>
    <ellipse cx="100" cy="146" rx="46" ry="30" fill="#a6dc94"/>
  </g>
  <g class="ojo no-feliz">
    <ellipse cx="78" cy="112" rx="9" ry="12" fill="#26322b"/>
    <circle cx="81" cy="107" r="3" fill="#fff"/>
  </g>
  <g class="ojo no-feliz">
    <ellipse cx="122" cy="112" rx="9" ry="12" fill="#26322b"/>
    <circle cx="125" cy="107" r="3" fill="#fff"/>
  </g>
  <g class="si-feliz" fill="none" stroke="#26322b" stroke-width="5" stroke-linecap="round">
    <path d="M68 116 Q78 102 88 116"/>
    <path d="M112 116 Q122 102 132 116"/>
  </g>
  <g class="si-concentrada" fill="none" stroke="#26322b" stroke-width="3">
    <circle cx="78" cy="112" r="16"/>
    <circle cx="122" cy="112" r="16"/>
    <path d="M94 110 Q100 105 106 110"/>
  </g>
  <ellipse cx="62" cy="132" rx="9" ry="5" fill="#f28b82" opacity="0.55"/>
  <ellipse cx="138" cy="132" rx="9" ry="5" fill="#f28b82" opacity="0.55"/>
  <path class="boca no-arrastrada" d="M89 132 Q100 146 111 132 Q100 137 89 132 Z" fill="#3b2a2a"/>
  <ellipse class="si-arrastrada" cx="100" cy="138" rx="7" ry="9" fill="#3b2a2a"/>
</svg>`,
  },
};

// No borres esta línea: la usan las pruebas (node --test).
if (typeof module !== "undefined") module.exports = PERSONAJE;
