// Puente seguro entre la página de la mascota y la app de escritorio.
// La página sólo ve estas funciones (window.oreoEscritorio), nada más de Node.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("oreoEscritorio", {
  esEscritorio: true,
  groq: (pedido) => ipcRenderer.invoke("groq", pedido),
  cerrar: () => ipcRenderer.send("ventana:cerrar"),
  minimizar: () => ipcRenderer.send("ventana:minimizar"),
  fijar: (encima) => ipcRenderer.invoke("ventana:fijar", !!encima),
  tamano: (ancho, alto) => ipcRenderer.send("ventana:tamano", { ancho, alto }),
});
