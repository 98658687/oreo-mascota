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
 *   - dibujo.imagenes (Oreo usa stickers) o dibujo.svg: el dibujo. Para que se anime necesita partes con estas clases:
 *        class="ojo"     → cada ojo (parpadea, se cierra al dormir)      OBLIGATORIO
 *        class="boca"    → la boca (se mueve cuando habla)               OBLIGATORIO
 *        class="cuerpo"  → el cuerpo (respira)                           recomendado
 *        class="mueve"   → algo que se mece: hoja, antena, cola, oreja   opcional
 *   - Caras: estados feliz, dormida, concentrada y arrastrada. Las partes específicas
 *     usan si-<estado>; las partes normales que desaparecen usan no-<estado>.
 *
 * Este personaje es Oreo, el alebrije de mi perro.
 */
const PERSONAJE = {
  nombre: "Oreo",
  descripcion: "Un alebrije de mi perro, de todos los colores: alegre, gruñón y cariñoso. Me acompaña cuando trabajo en mi computador.",

  frases: {
    saludo: ["¡Hola, John! ¡Guau, llegaste!", "¡John! Te estaba esperando.", "¡Hola! ¿Qué vamos a lograr hoy?", "¡Guau! Listo para trabajar contigo."],
    toque: ["¡Qué rico! ¡Otra vez!", "Me encanta que me consientas.", "Eres mi humano favorito.", "¡Grrr… de cariño, eh!"],
    ocio: ["Grrr… ¿Y el agua? Toma un poco.", "¡Endereza esa espalda, humano!", "Grrr… llevas mucho rato quieto.", "Mira lejos un ratico, descansa los ojos.", "¿Me ignoras? Grrr… igual te quiero."],
    dormir: ["Zzzz…", "Me voy a echar un ratico… Zzz", "Zzzz… huesitos… Zzzz", "Despiértame si me necesitas… Zzz"],
    despertar: ["¡Guau! ¡Ya estoy despierto!", "¿Ya volviste? ¡Qué alegría!", "¡Uy, me dormí! ¿Seguimos?", "¡Listo, recargado y feliz!"],
    pomodoroInicio: ["¡A trabajar! Yo vigilo el mouse.", "25 minutos. ¡Yo te cuido!", "Vamos, tú puedes.", "Modo enfoque: activado. ¡Guau!"],
    pomodoroFin: ["¡Lo lograste! Merecemos una pausa.", "¡Bien hecho, John! Estírate un poco.", "Tiempo de descanso. ¿Agua?", "¡Tarea cumplida!"],
  },

  // Caras en alta calidad (personaje/caras/), con verde fluorescente y fucsia intenso.
  // Cada cara tiene su cuerpo (base-*.png) y su cola aparte (cola-*.png), que se mueve.
  // Los 15 stickers originales siguen en personaje/stickers/.
  dibujo: {
    svg: `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <!-- Bloom (resplandor): toma las partes más brillantes, las difumina y las suma
       encima con "screen", para que los colores se desborden en luz. -->
  <defs>
    <filter id="bloom" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" result="brillantes"
        values="1.5 0 0 0 -0.5  0 1.5 0 0 -0.5  0 0 1.5 0 -0.5  0 0 0 1 0"/>
      <feGaussianBlur in="brillantes" stdDeviation="2" result="cerca"/>
      <feGaussianBlur in="brillantes" stdDeviation="7" result="lejos"/>
      <feMerge result="luz0"><feMergeNode in="lejos"/><feMergeNode in="cerca"/></feMerge>
      <feColorMatrix in="luz0" type="matrix" result="luz" values="0.75 0 0 0 0  0 0.75 0 0 0  0 0 0.75 0 0  0 0 0 0.85 0"/>
      <feBlend in="SourceGraphic" in2="luz" mode="screen"/>
    </filter>
  </defs>
  <g filter="url(#bloom)">
  <!-- Cada cara es una imagen. La cola va aparte (class="mueve") y detrás del cuerpo,
       para que se mueva sola. -->
  <!-- normal -->
  <g class="cuerpo no-feliz no-concentrada no-dormida no-arrastrada">
    <image class="mueve" href="personaje/caras/cola-normal.png" x="44" y="117" width="28" height="64" style="transform-origin: 71.4% 95.3%"/>
    <!-- Orejas aparte: las agacha de vez en cuando (sólo despierto) -->
    <image class="oreja oreja-izq" href="personaje/caras/oreja-izq-normal.png" x="69" y="3" width="24" height="41" style="transform-origin: 70.8% 82.9%"/>
    <image class="oreja oreja-der" href="personaje/caras/oreja-der-normal.png" x="109" y="3" width="33" height="41" style="transform-origin: 18.2% 82.9%"/>
    <image href="personaje/caras/base-normal.png" x="0" y="0" width="200" height="200"/>
    <!-- Párpados: cierra los ojos un momento cada 10 segundos -->
    <g class="parpado"><ellipse cx="93" cy="47" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M87 47 Q93 51 99 47" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="117.5" cy="47" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M111.5 47 Q117.5 51 123.5 47" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/></g>
  </g>
  <!-- feliz -->
  <g class="cuerpo si-feliz">
    <image class="mueve" href="personaje/caras/cola-feliz.png" x="37" y="42" width="40" height="70" style="transform-origin: 57.5% 88.6%"/>
    <!-- Orejas aparte: las agacha de vez en cuando (sólo despierto) -->
    <image class="oreja oreja-izq" href="personaje/caras/oreja-izq-feliz.png" x="75" y="5" width="28" height="47" style="transform-origin: 67.9% 84.0%"/>
    <image class="oreja oreja-der" href="personaje/caras/oreja-der-feliz.png" x="129" y="10" width="32" height="42" style="transform-origin: 15.6% 82.1%"/>
    <image href="personaje/caras/base-feliz.png" x="0" y="0" width="200" height="200"/>
  </g>
  <!-- concentrada -->
  <g class="cuerpo si-concentrada">
    <image class="mueve" href="personaje/caras/cola-concentrada.png" x="41" y="94" width="35" height="59" style="transform-origin: 54.3% 88.1%"/>
    <!-- Orejas aparte: las agacha de vez en cuando (sólo despierto) -->
    <image class="oreja oreja-izq" href="personaje/caras/oreja-izq-concentrada.png" x="66" y="3" width="32" height="47" style="transform-origin: 78.1% 81.9%"/>
    <image class="oreja oreja-der" href="personaje/caras/oreja-der-concentrada.png" x="123" y="3" width="31" height="47" style="transform-origin: 22.6% 81.9%"/>
    <image href="personaje/caras/base-concentrada.png" x="0" y="0" width="200" height="200"/>
    <!-- Párpados: cierra los ojos un momento cada 10 segundos -->
    <g class="parpado"><ellipse cx="95" cy="57" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M89 57 Q95 61 101 57" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="123" cy="57" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M117 57 Q123 61 129 57" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/></g>
  </g>
  <!-- arrastrada -->
  <g class="cuerpo si-arrastrada">
    <image class="mueve" href="personaje/caras/cola-arrastrada.png" x="52" y="128" width="22" height="52" style="transform-origin: 63.6% 96.2%"/>
    <!-- Orejas aparte: las agacha de vez en cuando (sólo despierto) -->
    <image class="oreja oreja-izq" href="personaje/caras/oreja-izq-arrastrada.png" x="69" y="3" width="24" height="41" style="transform-origin: 72.9% 82.9%"/>
    <image class="oreja oreja-der" href="personaje/caras/oreja-der-arrastrada.png" x="109" y="3" width="33" height="41" style="transform-origin: 16.7% 82.9%"/>
    <image href="personaje/caras/base-arrastrada.png" x="0" y="0" width="200" height="200"/>
    <!-- Párpados: cierra los ojos un momento cada 10 segundos -->
    <g class="parpado"><ellipse cx="93" cy="48.5" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M87 48.5 Q93 52.5 99 48.5" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="117.5" cy="48.5" rx="8" ry="7" fill="#0a52b4" stroke="#14103a" stroke-width="1.2"/><path d="M111.5 48.5 Q117.5 52.5 123.5 48.5" fill="none" stroke="#14103a" stroke-width="1.8" stroke-linecap="round"/></g>
  </g>
  <!-- dormida -->
  <g class="cuerpo si-dormida">
    <image class="mueve" href="personaje/caras/cola-dormida.png" x="166" y="153" width="30" height="38" style="transform-origin: 3.3% 65.8%"/>
    <image href="personaje/caras/base-dormida.png" x="0" y="0" width="200" height="200"/>
  </g>
  </g>
  <!-- Ojo y boca invisibles: las caras ya están dibujadas en las imágenes, pero la
       mascota los necesita para funcionar. -->
  <rect class="ojo" x="0" y="0" width="1" height="1" fill="none"/>
  <rect class="boca" x="0" y="0" width="1" height="1" fill="none"/>
</svg>`,
  },
};

// No borres esta línea: la usan las pruebas (node --test).
if (typeof module !== "undefined") module.exports = PERSONAJE;
