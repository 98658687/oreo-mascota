// Oreo como app flotante de escritorio: ventana sin marco, transparente, siempre
// encima de las demás y arrastrable. Carga la misma página de la mascota (app/).
const { app, BrowserWindow, ipcMain, screen, shell } = require("electron");
const path = require("path");
const fs = require("fs");

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const TAM_INICIAL = { width: 380, height: 580 };
let ventana = null;

const archivoPosicion = () => path.join(app.getPath("userData"), "ventana.json");
function leerPosicion() {
  try { return JSON.parse(fs.readFileSync(archivoPosicion(), "utf8")); } catch (e) { return null; }
}
function guardarPosicion() {
  if (!ventana || ventana.isDestroyed()) return;
  try { fs.writeFileSync(archivoPosicion(), JSON.stringify(ventana.getBounds())); } catch (e) {}
}
function dentroDeUnaPantalla(b) {
  return screen.getAllDisplays().some(({ workArea: w }) =>
    b.x + 60 > w.x && b.x < w.x + w.width - 60 && b.y + 40 > w.y && b.y < w.y + w.height - 40);
}

function crearVentana() {
  const area = screen.getPrimaryDisplay().workArea;
  const guardada = leerPosicion();
  const pos = guardada && dentroDeUnaPantalla(guardada)
    ? guardada
    : { ...TAM_INICIAL, x: area.x + area.width - TAM_INICIAL.width - 24, y: area.y + area.height - TAM_INICIAL.height - 24 };

  ventana = new BrowserWindow({
    ...pos,
    minWidth: 300,
    minHeight: 420,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: false,
    alwaysOnTop: true,
    resizable: true,
    title: "Oreo",
    icon: path.join(__dirname, "icono.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  ventana.setAlwaysOnTop(true, "floating");
  ventana.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  ventana.loadFile(path.join(__dirname, "app", "index.html"));

  // Los enlaces se abren en el navegador; la ventana nunca navega fuera de Oreo.
  ventana.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  ventana.webContents.on("will-navigate", (e) => e.preventDefault());

  let t = null;
  const guardarLuego = () => { clearTimeout(t); t = setTimeout(guardarPosicion, 400); };
  ventana.on("move", guardarLuego);
  ventana.on("resize", guardarLuego);
  ventana.on("closed", () => { ventana = null; });
}

// Groq: la pregunta sale desde la app (no desde la página), así no hay bloqueos CORS.
ipcMain.handle("groq", async (_e, pedido) => {
  const clave = pedido && typeof pedido.clave === "string" ? pedido.clave.trim() : "";
  const cuerpo = pedido && pedido.cuerpo;
  if (!/^gsk_[A-Za-z0-9]{20,}$/.test(clave) || !cuerpo || !Array.isArray(cuerpo.messages)) {
    return { ok: false, estado: 401, datos: null };
  }
  try {
    const r = await fetch(GROQ_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + clave },
      body: JSON.stringify({
        model: String(cuerpo.model || "llama-3.3-70b-versatile"),
        messages: cuerpo.messages,
        temperature: Number(cuerpo.temperature) || 0.7,
        max_tokens: Math.min(Number(cuerpo.max_tokens) || 600, 2000),
      }),
      signal: AbortSignal.timeout(45000),
    });
    let datos = null;
    try { datos = await r.json(); } catch (e) {}
    return { ok: r.ok, estado: r.status, datos };
  } catch (e) {
    return { ok: false, estado: 0, datos: null };
  }
});

ipcMain.on("ventana:cerrar", () => app.quit());
ipcMain.on("ventana:minimizar", () => ventana && ventana.minimize());
ipcMain.handle("ventana:fijar", (_e, encima) => {
  if (!ventana) return false;
  ventana.setAlwaysOnTop(!!encima, "floating");
  return ventana.isAlwaysOnTop();
});
ipcMain.on("ventana:tamano", (_e, { ancho, alto } = {}) => {
  if (!ventana) return;
  const w = Math.max(300, Math.min(900, Math.round(Number(ancho) || TAM_INICIAL.width)));
  const h = Math.max(420, Math.min(1000, Math.round(Number(alto) || TAM_INICIAL.height)));
  const b = ventana.getBounds();
  ventana.setBounds({ x: b.x + b.width - w, y: b.y + b.height - h, width: w, height: h });
});

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => { if (ventana) { ventana.show(); ventana.focus(); } });
  app.whenReady().then(crearVentana);
  app.on("window-all-closed", () => app.quit());
}
