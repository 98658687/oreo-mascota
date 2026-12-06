// Pruebas de funciones/escritorio.js: los tamaños de la ventana de escritorio.

prueba("escritorio: el botón ⤢ alterna entre los tamaños y vuelve al primero", () => {
  const r = reglasDe("escritorio");
  igual(r.siguienteTamano(0), 1);
  igual(r.siguienteTamano(r.tamanos.length - 1), 0);
  igual(r.siguienteTamano(undefined), 1);
  igual(r.siguienteTamano(-4), 1);
});

prueba("escritorio: los tamaños caben en una pantalla normal", () => {
  const r = reglasDe("escritorio");
  verdadero(r.tamanos.every(([w, h]) => w >= 300 && w <= 900 && h >= 420 && h <= 1000));
});
