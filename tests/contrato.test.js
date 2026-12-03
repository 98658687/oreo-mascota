// Pruebas de CONTRATO: que las piezas encajen entre sí.
// Atrapan los errores que más comete una IA al agregar una función:
// crear el archivo y olvidar cargarlo, usar módulos o fetch (que fallan al
// abrir index.html con doble clic) o romper el personaje.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const N = require("../mascota/nucleo.js");

const RAIZ = path.join(__dirname, "..");
const leer = (rel) => fs.readFileSync(path.join(RAIZ, rel), "utf8");
const listar = (dir, ext) =>
  fs.existsSync(path.join(RAIZ, dir))
    ? fs.readdirSync(path.join(RAIZ, dir)).filter((f) => f.endsWith(ext)).sort()
    : [];

// Cuántas recetas trae el taller. Si una desaparece, esta prueba lo nota
// (una lista vacía también "pasaría" todas las demás comprobaciones).
const RECETAS_MINIMAS = 6;

test("el personaje de personaje/personaje.js es válido", () => {
  const personaje = require("../personaje/personaje.js");
  const { errores } = N.validarPersonaje(personaje);
  assert.deepEqual(errores, [], "personaje.js tiene errores:\n" + errores.join("\n"));
});

const scriptsDe = (html) => [...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);

test("index.html carga las piezas base en orden: personaje → núcleo → mascota", () => {
  const scripts = scriptsDe(leer("index.html"));
  const i = (s) => scripts.indexOf(s);
  for (const s of ["personaje/personaje.js", "mascota/nucleo.js", "mascota/mascota.js"]) {
    assert.ok(i(s) >= 0, `index.html no carga ${s}`);
  }
  assert.ok(i("personaje/personaje.js") < i("mascota/nucleo.js") && i("mascota/nucleo.js") < i("mascota/mascota.js"));
});

test("cada archivo de funciones/ está cargado en index.html, después de mascota.js", () => {
  const scripts = scriptsDe(leer("index.html"));
  const funciones = listar("funciones", ".js");
  assert.ok(funciones.length > 0, "no hay ninguna función en funciones/");
  for (const f of funciones) {
    const i = scripts.indexOf(`funciones/${f}`);
    assert.ok(i >= 0, `funciones/${f} existe pero index.html no lo carga: falta <script src="funciones/${f}"></script>`);
    assert.ok(i > scripts.indexOf("mascota/mascota.js"), `funciones/${f} se carga antes que mascota.js`);
  }
});

test("index.html y diagnostico.html no usan módulos (fallan al abrir con doble clic)", () => {
  for (const html of ["index.html", "diagnostico.html"]) {
    assert.doesNotMatch(leer(html), /type\s*=\s*["']module["']/i, `${html} usa type="module"`);
  }
});

const archivosDeCodigo = () => [
  ...listar("mascota", ".js").map((f) => `mascota/${f}`),
  ...listar("funciones", ".js").map((f) => `funciones/${f}`),
  ...listar("taller/soluciones", ".js").map((f) => `taller/soluciones/${f}`),
  "personaje/personaje.js",
];

test("nadie lee archivos locales con fetch (falla al abrir con doble clic)", () => {
  for (const rel of archivosDeCodigo()) {
    const local = leer(rel).match(/fetch\(\s*["'`](?!https:\/\/)[^"'`]*/);
    assert.equal(local, null, `${rel} hace fetch de algo local: ${local && local[0]}`);
  }
});

test("nadie usa import/export de módulos", () => {
  for (const rel of archivosDeCodigo()) {
    assert.doesNotMatch(leer(rel), /^\s*(import\s.+from\s|export\s)/m, `${rel} usa import/export`);
  }
});

test("cada función y cada solución se registran con Mascota.agregarFuncion", () => {
  const todas = [
    ...listar("funciones", ".js").map((f) => `funciones/${f}`),
    ...listar("taller/soluciones", ".js").map((f) => `taller/soluciones/${f}`),
  ];
  assert.ok(todas.length > 0, "no hay funciones ni soluciones que revisar");
  for (const rel of todas) {
    assert.match(leer(rel), /Mascota\.agregarFuncion\(/, `${rel} no llama a Mascota.agregarFuncion`);
  }
});

test(`el taller trae al menos ${RECETAS_MINIMAS} recetas, cada una con su solución y sus secciones`, () => {
  const recetas = listar("taller/recetas", ".md").filter((f) => /^\d\d-/.test(f));
  assert.ok(recetas.length >= RECETAS_MINIMAS, `hay ${recetas.length} recetas, se esperaban ${RECETAS_MINIMAS}`);
  for (const r of recetas) {
    const nombre = r.replace(/^\d\d-/, "").replace(/\.md$/, "");
    const texto = leer(`taller/recetas/${r}`);
    assert.ok(fs.existsSync(path.join(RAIZ, `taller/soluciones/${nombre}.js`)), `la receta ${r} no tiene taller/soluciones/${nombre}.js`);
    for (const seccion of ["## Funciona en", "## Pídeselo a tu IA", "## Cómo sabes que funciona"]) {
      assert.ok(texto.includes(seccion), `la receta ${r} no tiene la sección "${seccion}"`);
    }
  }
});

test("diagnostico.html valida el personaje con la misma regla que estas pruebas", () => {
  const scripts = scriptsDe(leer("diagnostico.html"));
  assert.ok(scripts.includes("personaje/personaje.js") && scripts.includes("mascota/nucleo.js"));
  assert.match(leer("diagnostico.html"), /validarPersonaje/);
});
