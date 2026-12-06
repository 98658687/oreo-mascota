// Pruebas de funciones/ladrido.js: cuándo una frase es un recordatorio que merece ladrido.

prueba("ladrido: ladra con los recordatorios de agua, postura, pausa y ojos", () => {
  const r = reglasDe("ladrido");
  verdadero(r.esRecordatorio("Grrr… ¿Y el agua? Toma un poco."));
  verdadero(r.esRecordatorio("¡Endereza esa espalda, humano!"));
  verdadero(r.esRecordatorio("Mira lejos un ratico, descansa los ojos."));
  verdadero(r.esRecordatorio("¡Lo lograste! Merecemos una pausa."));
  verdadero(r.esRecordatorio("Uf, tengo sed… ¿tomamos agua?"));
});

prueba("ladrido: no ladra con saludos, cariños ni frases vacías", () => {
  const r = reglasDe("ladrido");
  igual(r.esRecordatorio("¡Hola, John! ¡Guau, llegaste!"), false);
  igual(r.esRecordatorio("Eres mi humano favorito."), false);
  igual(r.esRecordatorio(""), false);
  igual(r.esRecordatorio(null), false);
});

prueba("ladrido: son dos ladridos cortos que bajan de tono", () => {
  const r = reglasDe("ladrido");
  igual(r.ladridos.length, 2);
  verdadero(r.ladridos.every(([inicio, desde, hasta, dura]) => desde > hasta && dura > 0 && dura < 0.5));
});
