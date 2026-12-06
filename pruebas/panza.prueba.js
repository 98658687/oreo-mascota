// Pruebas de funciones/panza.js: cuánto espera dormido antes de quedar panza arriba.

prueba("panza: se gira a los 5 minutos de dormir", () => {
  const r = reglasDe("panza");
  igual(r.msParaGirar(), 5 * 60 * 1000);
  igual(r.msParaGirar(null), 5 * 60 * 1000);
});

prueba("panza: ?panza=0.1 lo acorta para probar, y un valor raro no lo rompe", () => {
  const r = reglasDe("panza");
  igual(r.msParaGirar("0.1"), 6000);
  igual(r.msParaGirar("abc"), 5 * 60 * 1000);
  igual(r.msParaGirar("-3"), 5 * 60 * 1000);
});

prueba("panza: el giro es lento (varios segundos)", () => {
  const r = reglasDe("panza");
  verdadero(r.segundosGiro >= 2 && r.segundosGiro <= 8);
});
