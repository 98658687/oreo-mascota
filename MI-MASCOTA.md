# Oreo

> La ficha de mi mascota.

## Quién es

Oreo es un alebrije de mi perro: un perro de todos los colores (azul, amarillo, rojo,
fucsia y morado) con orejas grandes y paradas. Es alegre, gruñón y cariñoso. Me acompaña
cuando trabajo en mi computador: me saluda, me recuerda tomar agua y estirarme, y me
cuida durante el pomodoro.

## Sus caras

Cada cara es un sticker recortado de la hoja de stickers de Oreo (`personaje/stickers/`).
Se eligen en `personaje/personaje.js`, en `dibujo.imagenes`.

| Momento | Estado | Sticker |
|---|---|---|
| Normal | `normal` | `oreo-01.png`: sentado, feliz de frente |
| Cuando lo toco | `feliz` | `oreo-07.png`: salta de alegría |
| Durante el pomodoro | `concentrada` | `oreo-04.png`: tecleando |
| Cuando lo muevo | `arrastrada` | `oreo-13.png`: tirado, cansado |
| Cuando duerme | `dormida` | `oreo-14.png`: enroscado, dormido |

### Hacia dónde mira cada sticker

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
| Flotar | Oreo flota encima de las otras ventanas (si el navegador lo permite) | Pulso 🪟 Flotar |

## Sus pruebas

`node --test` pasa (61 de 61). `pruebas.html`: todo verde.

## Lo que mi IA hizo mal

(Esta sección la escribo yo.)

## Pendiente

- Los stickers vienen de una vista previa pequeña de la hoja y se ven algo borrosos.
  Para mejorarlos: descargo la hoja en tamaño completo desde Canva, recorto los 15 y
  reemplazo los archivos de `personaje/stickers/` con los mismos nombres.

## Cómo abrirla

Doble clic en `index.html`. Para ver las pruebas, doble clic en `pruebas.html`.
