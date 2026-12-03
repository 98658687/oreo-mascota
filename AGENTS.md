# Reglas del proyecto para asistentes de IA

Este archivo lo leen los asistentes de programación (Claude Code, Codex, Copilot,
Cursor, Gemini CLI y otros). Si trabajas en un chat, la persona te lo pega al empezar.
Cada regla existe porque su ausencia produce un error conocido.

## Qué es este proyecto

Una mascota que vive en una página web: HTML, CSS y JavaScript sin frameworks, sin
instalar nada y sin paso de compilación. Se abre con doble clic en `index.html`.

```
index.html              la página: carga personaje → núcleo → mascota → funciones
personaje/personaje.js  el personaje de la persona (nombre, frases, dibujo SVG)
mascota/nucleo.js       lógica pura con pruebas (tests/nucleo.test.js)
mascota/mascota.js      dibujo, arrastre, burbuja, sueño y la API window.Mascota
mascota/mascota.css     aspecto y animaciones
funciones/*.js          una función por archivo (pomodoro.js es el ejemplo)
diagnostico.html        revisa el personaje y lo que puede el navegador
taller/recetas/         ideas de funciones para el taller
taller/soluciones/      respuestas de referencia del taller (mira la regla 11)
```

## Reglas que no se negocian

1. **Sin frameworks, sin npm, sin CDN.** Todo en archivos locales del proyecto.
2. **Tiene que funcionar con doble clic** (`file://`). Por eso:
   - nada de `<script type="module">`, `import` ni `export`;
   - nada de `fetch` a archivos locales: los datos van en archivos `.js`, no `.json`;
   - `fetch` sólo a APIs públicas por `https` que no pidan clave.
3. **Una función nueva = un archivo nuevo** en `funciones/<nombre>.js`, registrado con
   `Mascota.agregarFuncion({ nombre, iniciar(M) { ... } })`, y su línea
   `<script src="funciones/<nombre>.js"></script>` en `index.html`, después de las demás
   funciones. Sigue el ejemplo de `funciones/pomodoro.js`.
4. **No toques `mascota/` ni `personaje/`** salvo que la persona lo pida. Si crees que
   hace falta, explica por qué antes de hacerlo.
5. **Usa la API de la mascota** en vez de manipular su DOM:

   | Para... | Usa |
   |---|---|
   | que diga algo | `M.decir(texto)` o `M.hablar("categoria")` (frases de personaje.js) |
   | una reacción breve | `M.reaccionar("feliz", ms)` |
   | un botón en la barra | `M.boton({ etiqueta, alPulsar })` |
   | un panel lateral | `const p = M.panel("Título")` → `p.cuerpo`, `p.alternar()` |
   | recordar datos al recargar | `M.guardar(clave, valor)` / `M.leer(clave, porDefecto)` |
   | un sonido corto | `M.sonar("toque" \| "aviso" \| "fin")` (ya respeta el silencio) |
   | saber si duerme o dormirla | `M.estaDormida()`, `M.dormir()`, `M.despertar()` |
   | escuchar o avisar eventos | `M.en("evento", fn)`, `M.emitir("evento", dato)` |

   Eventos que ya existen: `dice` (texto), `toque`, `duerme`, `despierta`,
   `pomodoro:inicio`, `pomodoro:fin` (`{ minutos }`).
6. **Lo que escribe la persona se muestra con `textContent`, nunca con `innerHTML`.**
7. **Sin claves ni secretos en el código.** Esta página se puede publicar.
8. **Respeta a quien la usa:** nada de sonidos, ventanas ni pedidos de permiso sin un
   clic suyo; los avisos van en la burbuja; la charla y el silencio ya los controla la
   persona.
9. **Comprueba antes de usar lo que depende del navegador** (voz, ventana flotante,
   avisos del sistema, micrófono). Si no existe, dilo con `M.decir(...)` en vez de fallar.
10. **Los estilos de una función** van en un `<style>` que crea la misma función con
    `document.createElement("style")`, salvo que la persona pida tocar `mascota.css`.
11. **No leas ni copies `taller/soluciones/`** salvo que la persona te lo pida. Son las
    respuestas del taller: el ejercicio es que lo construyas tú y que ella compruebe tu
    trabajo. Si te lo pide, dile qué archivo copiaste.

## El personaje (`personaje/personaje.js`)

- **El personaje lo inventa la persona.** No dibujes ni copies personajes con dueño (de
  series, juegos, películas, marcas o mascotas de instituciones), aunque te los pidan con
  otro nombre: explica por qué y propón uno original inspirado en lo que le gusta.
- Brote es el ejemplo: su dibujo lleva `data-ejemplo`. El dibujo nuevo no lo lleva.
- Un objeto `PERSONAJE` con `nombre`, `descripcion`, `frases` y `dibujo`.
- `frases` tiene estas categorías, cada una con al menos una frase corta:
  `saludo`, `toque`, `ocio`, `dormir`, `despertar`, `pomodoroInicio`, `pomodoroFin`.
- `dibujo.svg` es un SVG con `viewBox="0 0 200 200"`, sin `width`/`height`, sin
  `<script>` ni texto. Partes con clase:
  `class="ojo"` en cada ojo (obligatorio), `class="boca"` (obligatorio),
  `class="cuerpo"` (respira), `class="mueve"` (algo que se mece: cola, antena, hoja).
- La última línea se queda: `if (typeof module !== "undefined") module.exports = PERSONAJE;`

## Antes de decir "listo"

- Si hay Node instalado: `node --test` y que pasen todas.
- Pide abrir `diagnostico.html`: el personaje debe salir ✅.
- Di qué archivos cambiaste y **exactamente qué probar** (qué botón, qué debe pasar).
- Si algo no lo pudiste probar, dilo. "Debería funcionar" no es una prueba.

## Cómo trabajar

- Una función a la vez, con cambios chicos.
- Recuerda a la persona guardar un punto de rescate antes y después:
  `git add -A` y después `git commit -m "..."`, en dos comandos (en la terminal de
  Windows, PowerShell 5, `&&` no funciona).
- La persona dirige: si una decisión cambia el rumbo, pregunta.
