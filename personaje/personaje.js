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

  // Caras en alta calidad (personaje/caras/), con verde fluorescente y fucsia intenso. Los 15 stickers originales siguen en personaje/stickers/.
  dibujo: {
    imagenes: {
      normal: "personaje/caras/oreo-normal.png",           // sentado, feliz de frente
      feliz: "personaje/caras/oreo-feliz.png",             // salta de alegría (cuando lo toco)
      concentrada: "personaje/caras/oreo-concentrada.png", // tecleando con ceño fruncido (pomodoro)
      arrastrada: "personaje/caras/oreo-arrastrada.png",   // mirada cansada (cuando lo muevo)
      dormida: "personaje/caras/oreo-dormida.png",         // acostado durmiendo
    },
  },
};

// No borres esta línea: la usan las pruebas (node --test).
if (typeof module !== "undefined") module.exports = PERSONAJE;
