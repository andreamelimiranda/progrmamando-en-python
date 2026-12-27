// Navegación, avance y dibujo de cada módulo.
const $ = id => document.getElementById(id);
const dos = n => String(n).padStart(2, '0');
const sinTildes = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function leer(clave, defecto) {
  try { return JSON.parse(localStorage.getItem(clave)) ?? defecto; } catch { return defecto; }
}
function guardar(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* modo privado: no se guarda */ }
}

const TOTAL = MODULOS.length;
const valido = n => Number.isInteger(n) && n >= 0 && n < TOTAL;
// Las claves pep-* son las de la versión anterior: se conserva el avance ya guardado.
const hechos = new Set(leer('pep-done', []).filter(valido));
let actual = 0;

const indice = MODULOS.map(m => sinTildes([m.titulo, m.resumen, ...m.objetivos, ...m.secciones.map(s => s.titulo + ' ' + s.html.replace(/<[^>]+>/g, ' '))].join(' ')));

function dibujarLista() {
  const palabras = sinTildes($('buscar').value).split(/\s+/).filter(Boolean);
  const enlaces = MODULOS.flatMap((m, i) => {
    if (!palabras.every(p => indice[i].includes(p))) return [];
    const a = crear('a', { href: `#modulo-${i + 1}` },
      crear('span', { className: 'num', textContent: dos(i + 1) }),
      crear('span', { className: 'nombre', textContent: m.titulo }));
    if (hechos.has(i)) a.append(crear('span', { textContent: '✓', title: 'Completado', ariaLabel: 'Completado', role: 'img' }));
    if (i === actual) a.setAttribute('aria-current', 'page');
    return [a];
  });
  $('lista').replaceChildren(...(enlaces.length ? enlaces : [crear('p', { textContent: 'Ningún módulo trata ese tema.' })]));
  $('avance').textContent = `${hechos.size} de ${TOTAL} módulos completados`;
  $('relleno').style.width = `${hechos.size / TOTAL * 100}%`;
}

const lista = textos => crear('ul', {}, ...textos.map(t => crear('li', { innerHTML: t })));

function dibujarEjercicio(e, k) {
  const clave = `pep-ej-${actual + 1}-${k + 1}`;
  const solucion = crear('details', {}, crear('summary', { textContent: 'Ver una solución' }));
  // La solución se crea recién cuando se abre.
  solucion.addEventListener('toggle', () => {
    solucion.append(crearEditor({ codigo: e.solucion, entradas: e.entradas, nombre: `Solución del ejercicio ${k + 1}` }));
  }, { once: true });
  return crear('div', { className: 'tarjeta' },
    crear('h3', { textContent: `Ejercicio ${k + 1}` }),
    crear('p', { textContent: e.enunciado }),
    crear('details', {}, crear('summary', { textContent: 'Pista' }), crear('p', { textContent: e.pista })),
    crearEditor({ codigo: leer(clave, ''), entradas: e.entradas, nombre: `Tu respuesta al ejercicio ${k + 1}`, alCambiar: v => guardar(clave, v) }),
    solucion);
}

function dibujarPregunta(q, k) {
  const respuesta = crear('p', { hidden: true });
  const opciones = q.o.map((texto, i) => crear('button', {
    type: 'button', className: 'opcion', textContent: texto,
    onclick: ev => {
      opciones.forEach(b => { b.disabled = true; });
      opciones[q.c].classList.add('bien');
      if (i !== q.c) ev.currentTarget.classList.add('mal');
      respuesta.hidden = false;
      respuesta.textContent = (i === q.c ? 'Correcto. ' : `La respuesta es: ${q.o[q.c]}. `) + q.e;
    }
  }));
  return crear('fieldset', { className: 'tarjeta' },
    crear('legend', { textContent: `${k + 1}. ${q.p}` }), ...opciones,
    crear('div', { role: 'status' }, respuesta));
}

function dibujarModulo() {
  const m = MODULOS[actual];
  if (Python.actual) Python.detener();
  document.title = `${m.titulo} | Programando en Python`;

  const completar = crear('button', { type: 'button', className: 'principal' });
  const rotular = () => { completar.textContent = hechos.has(actual) ? '✓ Completado' : 'Marcar como completado'; };
  completar.onclick = () => {
    if (!hechos.delete(actual)) hechos.add(actual);
    guardar('pep-done', [...hechos]);
    rotular();
    dibujarLista();
  };
  rotular();

  const ir = (n, texto) => {
    const b = crear('button', { type: 'button', textContent: texto, disabled: !valido(n) });
    b.onclick = () => { location.hash = `modulo-${n + 1}`; };
    return b;
  };

  const partes = [
    crear('h1', { textContent: `${actual + 1}. ${m.titulo}` }),
    crear('p', { className: 'resumen', textContent: m.resumen }),
    crear('div', { className: 'objetivos' }, crear('h3', { textContent: 'Al terminar podrás' }), lista(m.objetivos))
  ];
  if (m.video) partes.push(crear('a', { className: 'video', href: `https://www.youtube.com/watch?v=${m.video.id}`, target: '_blank', rel: 'noopener', textContent: `▶ Ver la clase en YouTube: ${m.video.titulo}` }));
  for (const s of m.secciones) {
    partes.push(crear('h2', { textContent: s.titulo }), crear('div', { innerHTML: s.html }),
      crearEditor({ codigo: s.codigo, entradas: s.entradas, nombre: `Código de ejemplo: ${s.titulo}` }));
  }
  partes.push(crear('h2', { textContent: 'Errores comunes' }), lista(m.errores));
  partes.push(crear('h2', { textContent: 'Ejercicios' }), ...m.ejercicios.map(dibujarEjercicio));
  partes.push(crear('h2', { textContent: 'Repaso' }), ...m.preguntas.map(dibujarPregunta));
  partes.push(crear('div', { className: 'pie' }, ir(actual - 1, '← Anterior'), completar, ir(actual + 1, 'Siguiente →')));
  $('contenido').replaceChildren(...partes);
}

function cerrarMenu() {
  $('lateral').classList.remove('abierto');
  $('menu').setAttribute('aria-expanded', 'false');
}

function navegar(inicial) {
  const pedido = location.hash.match(/^#modulo-(\d+)$/);
  // Otros destinos, como «Saltar al contenido», no cambian de módulo.
  if (!pedido && !inicial) return;
  const n = pedido ? Number(pedido[1]) - 1 : leer('pep-current', 0);
  actual = valido(n) ? n : 0;
  guardar('pep-current', actual);
  dibujarLista();
  dibujarModulo();
  cerrarMenu();
  if (!inicial) {
    scrollTo(0, 0);
    $('contenido').focus({ preventScroll: true });
  }
}

function rotularTema() {
  $('tema').textContent = document.documentElement.dataset.theme === 'dark' ? 'Claro' : 'Oscuro';
  $('tema').title = 'Cambiar entre modo claro y oscuro';
}
$('tema').onclick = () => {
  const nuevo = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nuevo;
  guardar('pep-theme', nuevo);
  rotularTema();
};
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('lateral').classList.toggle('abierto'));
$('buscar').oninput = dibujarLista;
addEventListener('hashchange', () => navegar(false));
rotularTema();
navegar(true);
