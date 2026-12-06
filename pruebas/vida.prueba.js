// Pruebas de funciones/vida.js: cuándo Oreo se rasca o le da sed.

prueba("vida: no se mueve solo si duerme, se concentra, lo arrastran o está feliz", () => {
  const r = reglasDe("vida");
  igual(r.elegir(0.1, { dormida: true }), null);
  igual(r.elegir(0.1, { concentrada: true }), null);
  igual(r.elegir(0.1, { arrastrada: true }), null);
  igual(r.elegir(0.1, { feliz: true }), null);
});

prueba("vida: con azar bajo se rasca, medio le da sed y alto descansa", () => {
  const r = reglasDe("vida");
  const tranquila = { dormida: false, concentrada: false, arrastrada: false, feliz: false };
  igual(r.elegir(0.1, tranquila), "rascarse");
  igual(r.elegir(0.5, tranquila), "sed");
  igual(r.elegir(0.9, tranquila), null);
});

prueba("vida: cada acción tiene su clase y su duración, y hay frases de sed", () => {
  const r = reglasDe("vida");
  igual(r.clase("rascarse"), "se-rasca");
  igual(r.clase("sed"), "tiene-sed");
  igual(r.clase(null), null);
  verdadero(r.duracion.rascarse > 0 && r.duracion.sed > 0);
  verdadero(r.frasesSed.length > 0 && r.frasesSed.every((f) => f.trim().length > 0));
});
