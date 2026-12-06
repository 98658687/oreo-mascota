// Pruebas de funciones/vida.js: cuándo a Oreo le da sed.

prueba("vida: no se mueve solo si duerme, se concentra, lo arrastran o está feliz", () => {
  const r = reglasDe("vida");
  igual(r.elegir(0.1, { dormida: true }), null);
  igual(r.elegir(0.1, { concentrada: true }), null);
  igual(r.elegir(0.1, { arrastrada: true }), null);
  igual(r.elegir(0.1, { feliz: true }), null);
});

prueba("vida: con azar bajo le da sed y con azar alto descansa; ya no se rasca", () => {
  const r = reglasDe("vida");
  const tranquila = { dormida: false, concentrada: false, arrastrada: false, feliz: false };
  igual(r.elegir(0.1, tranquila), "sed");
  igual(r.elegir(0.39, tranquila), "sed");
  igual(r.elegir(0.9, tranquila), null);
  verdadero([0, 0.2, 0.5, 0.8, 0.99].every((a) => r.elegir(a, tranquila) !== "rascarse"));
});

prueba("vida: la sed tiene su clase y su duración, y hay frases de sed", () => {
  const r = reglasDe("vida");
  igual(r.clase("sed"), "tiene-sed");
  igual(r.clase(null), null);
  verdadero(r.duracion.sed > 0);
  verdadero(r.frasesSed.length > 0 && r.frasesSed.every((f) => f.trim().length > 0));
});
