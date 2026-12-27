// Ejecuta Python (Pyodide) en un hilo aparte: si un programa no termina,
// la página sigue respondiendo y el hilo se puede cerrar.
const BASE = 'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/';
const LIMITE = 20000;

let bufer = '';
let enviados = 0;
let ultimoEnvio = 0;
const decodificador = new TextDecoder();

function vaciar() {
  if (bufer) postMessage({ tipo: 'texto', texto: bufer });
  bufer = '';
  ultimoEnvio = Date.now();
}

function escribir(texto) {
  if (enviados >= LIMITE) return;
  enviados += texto.length;
  bufer += texto;
  if (enviados >= LIMITE) bufer += '\n[La salida es muy larga y se cortó aquí]\n';
  if (Date.now() - ultimoEnvio > 50 || enviados >= LIMITE) vaciar();
}

const PREPARAR = `
import builtins, os, sys, tempfile
os.chdir(tempfile.mkdtemp())
def _preparar(entradas):
    pendientes = iter(entradas.splitlines())
    def input(mensaje=""):
        try:
            valor = next(pendientes)
        except StopIteration:
            raise EOFError("Faltan datos en el cuadro Entradas: escribe una respuesta por línea") from None
        print(f"{mensaje}{valor}")
        return valor
    builtins.input = input
_preparar
`;

const carga = (async () => {
  const { loadPyodide } = await import(BASE + 'pyodide.mjs');
  const python = await loadPyodide({ indexURL: BASE });
  const salida = { write(datos) { escribir(decodificador.decode(datos, { stream: true })); return datos.length; } };
  python.setStdout(salida);
  python.setStderr(salida);
  return python;
})();
carga.catch(() => {});

onmessage = async ({ data }) => {
  let python;
  try {
    python = await carga;
  } catch {
    postMessage({ tipo: 'sin-python' });
    return;
  }
  postMessage({ tipo: 'listo' });
  bufer = '';
  enviados = 0;
  let error = '';
  try {
    python.runPython(PREPARAR)(data.entradas);
    const globales = python.toPy({ __name__: '__main__' });
    python.runPython(data.codigo, { globals: globales, filename: 'programa.py' });
  } catch (e) {
    // Deja solo la parte del mensaje que habla del programa de la persona.
    const lineas = String(e.message).trimEnd().split('\n');
    const inicio = lineas.findIndex(l => l.includes('File "programa.py"'));
    error = (inicio >= 0 ? lineas.slice(inicio) : lineas.slice(-1)).join('\n');
  }
  try { python.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); } catch {}
  vaciar();
  postMessage({ tipo: 'fin', error });
};
