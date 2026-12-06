# Oreo

> La ficha de mi mascota.

## Quién es

Oreo es un alebrije de mi perro: un perro de todos los colores (azul, verde
fluorescente, fucsia intenso, rojo y morado) con orejas grandes y paradas. Es alegre, gruñón y cariñoso. Me acompaña
cuando trabajo en mi computador: me saluda, me recuerda tomar agua y estirarme, y me
cuida durante el pomodoro.

## Sus caras

Cada cara es una imagen en alta calidad (200 × 200 px, fondo transparente) en
`personaje/caras/`. Se eligen en `personaje/personaje.js`, en `dibujo.imagenes`.

| Momento | Estado | Imagen |
|---|---|---|
| Normal | `normal` | `oreo-normal.png`: sentado, feliz de frente |
| Cuando lo toco | `feliz` | `oreo-feliz.png`: salta de alegría (mira un poco a la derecha) |
| Durante el pomodoro | `concentrada` | `oreo-concentrada.png`: tecleando, ceño fruncido |
| Cuando lo muevo | `arrastrada` | `oreo-arrastrada.png`: mirada cansada, boca torcida |
| Cuando duerme | `dormida` | `oreo-dormida.png`: acostado de lado, dormido |

Los 15 stickers de la hoja siguen en `personaje/stickers/` (más pequeños).

### Hacia dónde mira cada sticker de la hoja

| Sticker | Mira hacia | ¿Hay que voltearlo? |
|---|---|---|
| 01, 02, 04, 06, 08, 09, 14 | De frente | No |
| 03, 10 (con portátil) | Derecha | Sólo si Oreo vive en el lado derecho de la pantalla |
| 07 (saltando) | Derecha | Igual que el anterior |
| 11, 12 (hablando, señalando) | Derecha | Igual que el anterior |
| 13 (tirado) y 15 (dormido en el teclado) | Cabeza a la derecha | Igual que el anterior |
| 05 (patica levantada) | Izquierda | Sólo si Oreo vive en el lado izquierdo |

Ningún sticker de los estados está volteado. Si pones a Oreo en el lado derecho de la
pantalla, la cara `feliz` (07) y la `arrastrada` (13) miran hacia afuera; voltéalas
en un editor de imágenes (espejo horizontal) para que miren hacia el centro.

## Lo que sabe hacer

| Función | Qué hace | Cómo compruebo que funciona |
|---|---|---|
| Pomodoro | 25 minutos de concentración, con la cuenta en el título de la pestaña. Oreo pone cara concentrada | `index.html?minutos=0.2`, pulso 🍅 y a los 12 segundos me avisa |
| Notas | Un panel para escribir notas rápidas que se guardan al recargar | Pulso 📝 Notas, escribo algo, recargo la página y sigue ahí |
| Vida | Cada 25 s, si está tranquilo, a veces le da sed (saca la lengua jadeando y pide agua) | Espero quieto unos minutos sin tocarlo; `pruebas.html` en verde |
| Ladrido | Ladra "¡guau, guau!" y da un saltito cuando me recuerda algo (agua, postura, pausa, ojos, fin del pomodoro). Respeta 🔔/🔕 | Doy un clic en la página, `index.html?minutos=0.2`, pulso 🍅 y al terminar ladra; `pruebas.html` en verde |
| Panza arriba | A los 5 minutos de dormir se gira despacio y queda con las patitas hacia arriba; al despertarlo vuelve | `index.html?panza=0.1`, pulso 🌙 y a los 6 segundos se gira |
| Chat con IA (Groq) | 💬 Chat: Oreo responde con su voz, pone cara de pensar y responde feliz. En ⚙️ Ajustes van la clave de Groq y el background (.txt) con lo que debe saber de mí | Pongo mi clave gsk_…, cargo un .txt y le pregunto algo de lo que dice el .txt; `pruebas.html` en verde |
| App de escritorio | `escritorio/`: Oreo.exe, ventana flotante sin marco, transparente y siempre encima; se arrastra desde la barra de arriba | Descargo "Oreo para Windows" de Releases, abro Oreo.exe y lo muevo sobre otras ventanas |
| Movimientos | Mueve la cola cada 5 s, agacha las orejas cada 8 s, parpadea cada 10 s, teclea suave con las dos patas en el pomodoro, da dos vueltas cuando lo toco y le salen alas cuando lo arrastro | Lo toco y lo arrastro |
| Flotar | Oreo flota encima de las otras ventanas (si el navegador lo permite) | Pulso 🪟 Flotar |

## Sus pruebas

`node --test` pasa (61 de 61). `pruebas.html`: todo verde.

## Lo que mi IA hizo mal

(Esta sección la escribo yo.)

## Cómo abrirla

Como app de escritorio (Windows): en GitHub, **Releases → Oreo para Windows**, descarga el .zip, descomprímelo y abre `Oreo.exe`.
Para armarla tú: `cd escritorio`, `npm install`, `npm start` (necesita Node).


Doble clic en `index.html`. Para ver las pruebas, doble clic en `pruebas.html`.
