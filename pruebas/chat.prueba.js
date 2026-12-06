// Pruebas de funciones/chat.js: cómo se arma la conversación con Groq.

prueba("chat: sólo acepta claves de Groq (gsk_...)", () => {
  const r = reglasDe("chat");
  verdadero(r.claveValida("gsk_" + "a".repeat(30)));
  igual(r.claveValida("sk-" + "a".repeat(30)), false);
  igual(r.claveValida("gsk_corta"), false);
  igual(r.claveValida(""), false);
  igual(r.claveValida(null), false);
});

prueba("chat: el background se limpia y se recorta si es muy largo", () => {
  const r = reglasDe("chat");
  igual(r.limpiarBackground("  hola\r\nmundo  ").texto, "hola\nmundo");
  igual(r.limpiarBackground("hola").recortado, false);
  const largo = r.limpiarBackground("x".repeat(r.maxBackground + 50));
  igual(largo.texto.length, r.maxBackground);
  igual(largo.recortado, true);
  igual(r.limpiarBackground(null).texto, "");
});

prueba("chat: el mensaje de sistema lleva el nombre y el background", () => {
  const r = reglasDe("chat");
  const s = r.sistema({ nombre: "Oreo", descripcion: "Un alebrije." }, "Trabajo en SAP.");
  verdadero(s.includes("Eres Oreo"));
  verdadero(s.includes("Trabajo en SAP."));
  igual(r.sistema({ nombre: "Oreo" }, "").includes("Contexto"), false);
});

prueba("chat: la conversación lleva sistema, historial recortado y la pregunta al final", () => {
  const r = reglasDe("chat");
  const hist = [];
  for (let i = 0; i < 30; i++) hist.push({ role: i % 2 ? "assistant" : "user", content: "m" + i });
  hist.push({ role: "system", content: "colado" });
  const ms = r.mensajes({ nombre: "Oreo" }, "", hist, "  ¿cómo estás?  ");
  igual(ms[0].role, "system");
  igual(ms[ms.length - 1].content, "¿cómo estás?");
  igual(ms.length, 1 + r.maxHistorial + 1);
  igual(ms.filter((m) => m.content === "colado").length, 0);
});

prueba("chat: lee la respuesta de Groq y la acorta para la burbuja", () => {
  const r = reglasDe("chat");
  igual(r.leerRespuesta({ choices: [{ message: { content: " ¡Guau! " } }] }), "¡Guau!");
  igual(r.leerRespuesta({}), null);
  igual(r.leerRespuesta(null), null);
  const b = r.paraBurbuja("a ".repeat(200));
  verdadero(b.length <= r.maxBurbuja && b.endsWith("…"));
  igual(r.paraBurbuja("hola"), "hola");
});

prueba("chat: explica los errores en palabras de Oreo", () => {
  const r = reglasDe("chat");
  verdadero(r.explicarError(401).includes("clave"));
  verdadero(r.explicarError(429).includes("esperar"));
  verdadero(r.explicarError(0).includes("internet"));
  verdadero(r.explicarError(500).includes("500"));
  igual(r.explicarError(0, true).includes("navegador"), false);
});
