/*
 * Chat con Oreo usando la IA de Groq.
 *
 * - Oreo responde con su voz y cambia de cara: piensa (concentrado) y responde feliz.
 * - "Background": un archivo .txt con lo que Oreo debe saber de ti o de tu trabajo.
 *   Lo cargas en ⚙️ Ajustes y se usa en cada conversación.
 * - La clave de Groq (empieza con gsk_) la escribes tú en ⚙️ Ajustes. Se guarda sólo
 *   en este equipo; nunca va en el código (esta página se puede publicar).
 * - En la app de escritorio la pregunta sale desde la app (sin bloqueos del navegador).
 *   En el navegador se intenta directo; si el navegador la bloquea, Oreo te lo dice.
 * - Excepción a la regla de "APIs sin clave": la pidió la persona, y la clave no se publica.
 */
Mascota.agregarFuncion({
  nombre: "chat",

  reglas: {
    url: "https://api.groq.com/openai/v1/chat/completions",
    modelos: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-120b", "openai/gpt-oss-20b"],
    maxBackground: 12000,
    maxHistorial: 12,
    maxBurbuja: 140,

    claveValida(clave) {
      return typeof clave === "string" && /^gsk_[A-Za-z0-9]{20,}$/.test(clave.trim());
    },

    limpiarBackground(texto) {
      const limpio = String(texto == null ? "" : texto).replace(/\r\n?/g, "\n").replace(/\u0000/g, "").trim();
      const recortado = limpio.length > this.maxBackground;
      return { texto: recortado ? limpio.slice(0, this.maxBackground) : limpio, recortado };
    },

    sistema(personaje, background) {
      const p = personaje || {};
      const nombre = p.nombre || "tu mascota";
      let texto =
        `Eres ${nombre}. ${p.descripcion || ""}`.trim() +
        "\nHablas siempre en español, con frases cortas y cálidas, con voz de perrito: " +
        "alegre, a veces gruñón y muy cariñoso. Puedes decir «¡guau!» de vez en cuando. " +
        "Ayudas a tu humano mientras trabaja en el computador. Responde en 1 a 4 frases, " +
        "salvo que te pidan más detalle.";
      const b = this.limpiarBackground(background).texto;
      if (b) texto += "\n\nContexto que te dio tu humano (úsalo para responder):\n<<<\n" + b + "\n>>>";
      return texto;
    },

    mensajes(personaje, background, historial, pregunta) {
      const previos = (Array.isArray(historial) ? historial : [])
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-this.maxHistorial);
      return [
        { role: "system", content: this.sistema(personaje, background) },
        ...previos,
        { role: "user", content: String(pregunta).trim() },
      ];
    },

    paraBurbuja(texto) {
      const t = String(texto || "").replace(/\s+/g, " ").trim();
      return t.length > this.maxBurbuja ? t.slice(0, this.maxBurbuja - 1).trimEnd() + "…" : t;
    },

    leerRespuesta(datos) {
      const t = datos && datos.choices && datos.choices[0] && datos.choices[0].message && datos.choices[0].message.content;
      return typeof t === "string" && t.trim() ? t.trim() : null;
    },

    explicarError(estado, enEscritorio) {
      if (estado === 401) return "Grrr… la clave de Groq no sirve. Revísala en ⚙️ Ajustes.";
      if (estado === 429) return "Uf, hablamos mucho. Groq pide esperar un ratico.";
      if (estado === 0) {
        return enEscritorio
          ? "No pude llegar a Groq. ¿Hay internet?"
          : "No pude llegar a Groq. ¿Hay internet? En el navegador puede estar bloqueado: usa la app de escritorio.";
      }
      return `Algo falló con Groq (error ${estado}). Intentemos otra vez.`;
    },
  },

  iniciar(M, reglas) {
    const estilo = document.createElement("style");
    estilo.textContent = `
      .chat-log { display: grid; gap: 8px; margin: 0 0 12px; padding: 0; list-style: none; max-height: 46vh; overflow-y: auto; }
      .chat-msg { padding: 8px 11px; border-radius: 12px; overflow-wrap: anywhere; white-space: pre-wrap; max-width: 92%; }
      .chat-yo { justify-self: end; background: #e8f0ff; color: #13213a; }
      .chat-oreo { justify-self: start; background: #fff0fb; color: #3a1330; border: 1px solid #f5c4ea; }
      .chat-aviso { justify-self: center; color: var(--texto-suave, #667085); font-size: .9rem; }
      .chat-form { display: flex; gap: 8px; }
      .chat-campo { flex: 1; min-width: 0; min-height: 44px; padding: 10px 12px; border: 1px solid var(--borde, #cbd5e1); border-radius: 10px; font: inherit; resize: vertical; }
      .chat-btn { padding: 9px 12px; border: 0; border-radius: 10px; cursor: pointer; font: inherit; background: #c2187f; color: #fff; }
      .chat-btn[disabled] { opacity: .6; cursor: wait; }
      .chat-ajustes { margin-top: 14px; border-top: 1px solid var(--borde, #e2e8f0); padding-top: 10px; }
      .chat-ajustes label { display: block; margin: 10px 0 4px; font-size: .92rem; }
      .chat-ajustes input[type=password], .chat-ajustes select { width: 100%; padding: 8px 10px; border: 1px solid var(--borde, #cbd5e1); border-radius: 10px; font: inherit; }
      .chat-fila { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 6px; }
      .chat-suave { color: var(--texto-suave, #667085); font-size: .88rem; margin: 6px 0 0; }
      .chat-sec { background: transparent; color: inherit; border: 1px solid var(--borde, #cbd5e1); }
    `;
    document.head.append(estilo);

    const panel = M.panel("Chat con " + (M.nombre || "Oreo"));
    M.boton({
      etiqueta: "💬 Chat",
      titulo: "Conversar con tu mascota usando la IA de Groq",
      alPulsar: () => {
        panel.alternar();
        if (!panel.elemento.hidden) campo.focus();
      },
    });

    let historial = M.leer("chat-historial", []);
    if (!Array.isArray(historial)) historial = [];
    let background = M.leer("chat-background", null);
    let clave = M.leer("groq-clave", "");
    let modelo = M.leer("groq-modelo", reglas.modelos[0]);

    const crear = (tag, props = {}) => Object.assign(document.createElement(tag), props);

    // Conversación
    const log = crear("ul", { className: "chat-log" });
    log.setAttribute("aria-live", "polite");
    const form = crear("form", { className: "chat-form" });
    const campo = crear("textarea", { className: "chat-campo", rows: 2, maxLength: 2000, placeholder: "Escríbele a Oreo…" });
    campo.setAttribute("aria-label", "Mensaje para Oreo");
    const enviar = crear("button", { className: "chat-btn", type: "submit", textContent: "Enviar" });
    form.append(campo, enviar);

    // Ajustes
    const ajustes = crear("details", { className: "chat-ajustes" });
    ajustes.append(crear("summary", { textContent: "⚙️ Ajustes" }));

    const etClave = crear("label", { textContent: "Clave de Groq (empieza con gsk_)", htmlFor: "chat-clave" });
    const inClave = crear("input", { id: "chat-clave", type: "password", autocomplete: "off", placeholder: "gsk_…", value: clave });
    const filaClave = crear("div", { className: "chat-fila" });
    const btnClave = crear("button", { className: "chat-btn", type: "button", textContent: "Guardar clave" });
    const estadoClave = crear("span", { className: "chat-suave" });
    filaClave.append(btnClave, estadoClave);

    const etModelo = crear("label", { textContent: "Modelo", htmlFor: "chat-modelo" });
    const selModelo = crear("select", { id: "chat-modelo" });
    for (const m of reglas.modelos) selModelo.append(crear("option", { value: m, textContent: m }));
    if (!reglas.modelos.includes(modelo)) modelo = reglas.modelos[0];
    selModelo.value = modelo;

    const etFondo = crear("label", { textContent: "Background (.txt): lo que Oreo debe saber", htmlFor: "chat-fondo" });
    const inFondo = crear("input", { id: "chat-fondo", type: "file", accept: ".txt,text/plain" });
    const filaFondo = crear("div", { className: "chat-fila" });
    const estadoFondo = crear("span", { className: "chat-suave" });
    const btnQuitar = crear("button", { className: "chat-btn chat-sec", type: "button", textContent: "Quitar background" });
    filaFondo.append(estadoFondo, btnQuitar);

    const btnBorrar = crear("button", { className: "chat-btn chat-sec", type: "button", textContent: "Borrar conversación" });
    const nota = crear("p", {
      className: "chat-suave",
      textContent: "Tu clave, tu background y la conversación se guardan sólo en este equipo. Lo que escribes se envía a Groq para responder.",
    });
    ajustes.append(etClave, inClave, filaClave, etModelo, selModelo, etFondo, inFondo, filaFondo, crear("div", { className: "chat-fila" }), btnBorrar, nota);

    panel.cuerpo.replaceChildren(log, form, ajustes);

    function pintarEstado() {
      estadoClave.textContent = reglas.claveValida(clave) ? "✅ Clave guardada" : "Sin clave todavía";
      estadoFondo.textContent = background && background.texto
        ? `📄 ${background.nombre} (${background.texto.length.toLocaleString("es")} caracteres)`
        : "Sin background";
      btnQuitar.hidden = !(background && background.texto);
    }

    function agregar(clase, texto) {
      const li = crear("li", { className: "chat-msg " + clase });
      li.textContent = texto; // lo que llega de la persona o de la IA: siempre texto, nunca HTML
      log.append(li);
      log.scrollTop = log.scrollHeight;
    }

    function pintarHistorial() {
      log.replaceChildren();
      if (!historial.length) agregar("chat-aviso", "Escríbele algo a Oreo. Primero pon tu clave de Groq en ⚙️ Ajustes.");
      for (const m of historial) agregar(m.role === "user" ? "chat-yo" : "chat-oreo", m.content);
    }

    async function pedirAGroq(cuerpo) {
      const puente = window.oreoEscritorio && window.oreoEscritorio.groq;
      if (puente) return puente({ clave, cuerpo });
      try {
        const r = await fetch(reglas.url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + clave },
          body: JSON.stringify(cuerpo),
        });
        let datos = null;
        try { datos = await r.json(); } catch (e) { datos = null; }
        return { ok: r.ok, estado: r.status, datos };
      } catch (e) {
        return { ok: false, estado: 0, datos: null };
      }
    }

    let pensando = false;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pregunta = campo.value.trim();
      if (!pregunta || pensando) return;
      if (!reglas.claveValida(clave)) {
        ajustes.open = true;
        inClave.focus();
        M.decir("Necesito tu clave de Groq para hablar. Ponla en ⚙️ Ajustes.");
        return;
      }
      if (M.estaDormida()) M.despertar();

      if (!historial.length) log.replaceChildren();
      agregar("chat-yo", pregunta);
      campo.value = "";
      pensando = true;
      enviar.disabled = true;
      enviar.textContent = "Pensando…";
      M.concentrada(true); // cara de pensar

      const cuerpo = {
        model: modelo,
        messages: reglas.mensajes(typeof PERSONAJE !== "undefined" ? PERSONAJE : { nombre: M.nombre }, background && background.texto, historial, pregunta),
        temperature: 0.7,
        max_tokens: 600,
      };
      const r = await pedirAGroq(cuerpo);
      M.concentrada(false);
      pensando = false;
      enviar.disabled = false;
      enviar.textContent = "Enviar";

      const respuesta = r && r.ok ? reglas.leerRespuesta(r.datos) : null;
      if (!respuesta) {
        const aviso = reglas.explicarError(r ? r.estado : 0, !!window.oreoEscritorio);
        agregar("chat-aviso", aviso);
        M.decir(aviso);
        return;
      }
      historial.push({ role: "user", content: pregunta }, { role: "assistant", content: respuesta });
      historial = historial.slice(-reglas.maxHistorial * 2);
      M.guardar("chat-historial", historial);
      agregar("chat-oreo", respuesta);
      M.reaccionar("feliz", 1500);
      M.decir(reglas.paraBurbuja(respuesta));
      campo.focus();
    });

    campo.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });

    btnClave.addEventListener("click", () => {
      const nueva = inClave.value.trim();
      if (!reglas.claveValida(nueva)) {
        estadoClave.textContent = "Esa clave no parece de Groq (debe empezar con gsk_).";
        return;
      }
      clave = nueva;
      M.guardar("groq-clave", clave);
      pintarEstado();
      M.decir("¡Guau! Ya puedo hablar contigo.");
    });

    selModelo.addEventListener("change", () => {
      modelo = selModelo.value;
      M.guardar("groq-modelo", modelo);
    });

    inFondo.addEventListener("change", () => {
      const archivo = inFondo.files && inFondo.files[0];
      if (!archivo) return;
      const lector = new FileReader();
      lector.onload = () => {
        const { texto, recortado } = reglas.limpiarBackground(lector.result);
        if (!texto) {
          M.decir("Ese archivo está vacío.");
          return;
        }
        background = { nombre: archivo.name, texto };
        M.guardar("chat-background", background);
        pintarEstado();
        M.reaccionar("feliz", 1200);
        M.decir(recortado
          ? `Leí tu background, pero era largo: usé los primeros ${reglas.maxBackground.toLocaleString("es")} caracteres.`
          : "¡Leí tu background! Ya sé más de ti.");
        inFondo.value = "";
      };
      lector.onerror = () => M.decir("No pude leer ese archivo. ¿Es un .txt?");
      lector.readAsText(archivo, "utf-8");
    });

    btnQuitar.addEventListener("click", () => {
      background = null;
      M.guardar("chat-background", null);
      pintarEstado();
      M.decir("Listo, olvidé el background.");
    });

    btnBorrar.addEventListener("click", () => {
      historial = [];
      M.guardar("chat-historial", historial);
      pintarHistorial();
    });

    pintarEstado();
    pintarHistorial();
  },
});
