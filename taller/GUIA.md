# Taller · Tu mascota con IA

**Duración:** 2 horas · **Trae:** tu computador con lo de [INSTALACION.md](INSTALACION.md)
listo · **Sabes:** usar tu asistente de IA; no hace falta saber programar mucho.

Vas a salir con una mascota **tuya**: un personaje inventado por ti, con su voz, y dos
funciones útiles que elegiste. Tu IA construye; **tú diriges y compruebas**. Esa es la habilidad que se entrena
hoy: pedirle bien a una IA, revisar lo que hizo y saber volver atrás cuando se equivoca.

---

## La regla de oro: punto de rescate antes de pedir

Antes de cada pedido a tu IA:

```bash
git add -A
git commit -m "funciona: <lo que ya tienes>"
```

Si la IA rompe algo: `git restore .` y vuelves al último punto en un segundo (los archivos
nuevos que haya creado los borras a mano). Sin git: copia la carpeta antes.

---

## 0 · Arranque (10 min)

1. Abre el proyecto en tu editor y `index.html` con doble clic. Aparece **Brote**, el personaje de ejemplo:
   en el bloque 1 lo reemplazas por el tuyo.
2. Juega un minuto: tócala, arrástrala, muévela con las flechas, prueba **🌙 Dormir** y
   **💬 Charla**.
3. Prueba el pomodoro sin esperar 25 minutos: agrega `?minutos=0.2` al final de la
   dirección en el navegador (`.../index.html?minutos=0.2`) y pulsa **🍅**. Mira el título
   de la pestaña.
4. Abre `diagnostico.html` y anota lo que salga ⚠️ o ❌.
5. Mira por encima `personaje/personaje.js` y `funciones/pomodoro.js`: son los dos
   archivos que más se parecen a lo que vas a hacer.

## 1 · Tu personaje (25 min)

**a. Decide (3 min).** Escribe en una nota:

- qué es (un animal, un objeto, una planta, un ser inventado),
- su nombre,
- su personalidad en tres palabras,
- para qué te acompaña (estudiar, programar, dibujar...).

**Tiene que ser tuyo:** inventado por ti, aunque te inspire algo que te gusta. Nada de
personajes de series, juegos, películas, marcas o mascotas de instituciones: tienen dueño,
y tu mascota se puede publicar. Si tu IA te dibuja uno de esos, pídele otro.

**b. El dibujo.** Pídeselo a tu IA con este texto, completando lo que va entre `[ ]`:

```text
Necesito el dibujo de mi mascota como SVG para una página web.
Mi mascota es [qué es, colores, rasgos]. Estilo: simple y tierno, formas redondeadas,
colores planos.
Reglas técnicas (son importantes):
- Un solo <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">, sin width ni height.
- De frente, ocupando casi todo el cuadro, con la base cerca de abajo (y ≈ 185).
- Cada ojo dentro de su propio <g class="ojo"> (dos grupos).
- La boca en una forma rellena con class="boca".
- El cuerpo dentro de <g class="cuerpo">. Si tiene algo que se pueda mecer (cola,
  antena, oreja, hoja), ponlo en <g class="mueve">.
- Sin <script>, sin texto, sin imágenes incrustadas y sin <style>: el color va en el
  fill de cada forma.
Devuélveme sólo el código SVG.
```

**c. Las frases.**

```text
Mi mascota se llama [nombre]. Es [qué es] y su personalidad es [tres palabras].
Me acompaña mientras [lo que haces].
Escribe sus frases en español, cortas (máximo 80 letras), con su voz.
Devuélvelas como este objeto de JavaScript, con 3 a 5 frases por categoría:
frases: {
  saludo: [],          // cuando abro la página
  toque: [],           // cuando la toco
  ocio: [],            // comentarios espontáneos y útiles (agua, postura, pausas)
  dormir: [],          // cuando se duerme
  despertar: [],       // cuando la despierto
  pomodoroInicio: [],  // al empezar 25 minutos de concentración
  pomodoroFin: [],     // al terminarlos
}
```

**d. Júntalo** en `personaje/personaje.js`:

- Si tu IA trabaja en tu editor: *"Pon este SVG y estas frases en personaje/personaje.js.
  Mantén la estructura del archivo y su última línea."*
- Si usas un chat: reemplaza a mano el `nombre`, la `descripcion`, el bloque `frases` y
  el SVG que va entre las comillas invertidas `` ` ``.

**e. Comprueba.** Recarga `index.html` y `diagnostico.html`:

- [ ] "Tu personaje" sale ✅ en el diagnóstico (si sale ❌, la lista dice qué falta).
- [ ] "¿Es tu personaje?" sale ✅: ya no es Brote.
- [ ] Parpadea, y cuando habla se le mueve la boca.
- [ ] Con **🌙 Dormir** cierra los ojos.

Si algo falla, pégale a tu IA el mensaje del diagnóstico. **Punto de rescate.**

**¿El dibujo no sale después de dos intentos?** Simplifica: pide la misma mascota hecha
sólo con círculos, elipses y dos colores. Casi nunca falla, y sigue siendo tuya.

> ¿Prefieres una imagen hecha con IA? Pide un PNG **con fondo transparente** y usa
> `dibujo: { imagenes: { normal: "personaje/normal.png" } }`. Funciona, pero parpadear y
> hablar sólo salen con el SVG.

## 2 · Dos funciones útiles (45 min)

Elige **dos**. Cada receta trae qué pedirle a tu IA y cómo comprobar que funciona.

| Receta | Qué hace | Dificultad | Navegadores |
|---|---|---|---|
| [1 · Notas](recetas/01-notas.md) | anotas cosas y no se pierden al recargar | fácil | todos |
| [2 · Tareas](recetas/02-tareas.md) | lista de pendientes; celebra cuando terminas una | fácil | todos |
| [3 · Pausas](recetas/03-pausas.md) | te recuerda tomar agua y estirarte, sin insistir | fácil | todos |
| [4 · Voz](recetas/04-voz.md) | dice en voz alta lo que escribe en la burbuja | fácil | todos |
| [5 · Clima](recetas/05-clima.md) | te cuenta el clima de tu ciudad y qué llevar | media | todos, con internet |
| [6 · ¿Cómo quedaste?](recetas/06-energia.md) | al terminar un pomodoro te pregunta tu energía y lleva la racha del día | media | todos |

Para cada una:

1. Punto de rescate.
2. Copia el texto de **"Pídeselo a tu IA"**.
3. Revisa la lista **"Cómo sabes que funciona"**, punto por punto. No vale "parece que sí".
4. Punto de rescate.

**Si tu IA da dos vueltas y no funciona:** `git restore .`, borra los archivos nuevos y
usa la solución de `taller/soluciones/`. Después compara: ¿qué hizo distinto tu IA?
Entender por qué falló vale más que la función.

## 3 · Sácala de la pestaña (15 min)

- En Chrome, Edge o Firefox reciente: pulsa **🪟 Flotar**. Tu mascota queda en una
  ventanita encima de todo. Ponla en una esquina y sigue trabajando.
- En Safari no existe: déjala en su pestaña. El título de la pestaña igual te muestra el
  pomodoro.
- ¿Quieres compartirla? Publícala con GitHub Pages ([INSTALACION.md](INSTALACION.md),
  última sección). Ojo: puede tardar hasta 10 minutos en aparecer.

## 4 · Muestra y cierre (15 min)

Muéstrale tu mascota a dos personas y responde en una frase cada pregunta:

1. ¿Qué hizo bien tu IA a la primera?
2. ¿Qué rompió o inventó?
3. ¿Cómo te diste cuenta? ¿Qué te hizo dudar de lo que te dijo?

---

## Para seguir en casa

- Las otras recetas y la sección **"Para ir más allá"** de cada una.
- Inventa una función tuya: escribe primero la lista "cómo sé que funciona" y después
  pídesela a tu IA.
- Si tienes Node.js: `node --test`. Pídele a tu IA una prueba nueva en
  `tests/nucleo.test.js` para una regla tuya (por ejemplo, que no hable de noche).
