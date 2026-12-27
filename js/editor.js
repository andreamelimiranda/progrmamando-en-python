// Editor de código con colores, entradas y botón para ejecutar.

function crear(etiqueta, props = {}, ...hijos) {
  const nodo = Object.assign(document.createElement(etiqueta), props);
  nodo.append(...hijos);
  return nodo;
}

const escapar = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const TOKENS = /(#[^\n]*)|([frb]?"""[\s\S]*?"""|[frb]?"(?:\\.|[^"\\\n])*"?|[frb]?'(?:\\.|[^'\\\n])*'?)|\b(and|as|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b|\b(\d[\d_]*(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;

function colorear(codigo) {
  let html = '', fin = 0;
  for (const m of codigo.matchAll(TOKENS)) {
    const clase = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : 'f';
    html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
    fin = m.index + m[0].length;
  }
  return html + escapar(codigo.slice(fin)) + '\n';
}

// Hay un solo Python para toda la página y ejecuta un programa a la vez.
const Python = {
  hilo: null,
  listo: false,
  actual: null,

  ejecutar(codigo, entradas, avisos) {
    if (this.actual) this.detener();
    if (!this.hilo) {
      this.listo = false;
      this.hilo = new Worker('js/ejecutor.js', { type: 'module' });
      this.hilo.onmessage = ({ data }) => this.recibir(data);
      this.hilo.onerror = () => this.recibir({ tipo: 'sin-python' });
    }
    this.actual = avisos;
    avisos.estado(this.listo ? 'Ejecutando…' : 'Preparando Python (solo la primera vez)…');
    this.hilo.postMessage({ codigo, entradas });
  },

  recibir(data) {
    const avisos = this.actual;
    if (!avisos) return;
    if (data.tipo === 'listo') { this.listo = true; avisos.estado('Ejecutando…'); }
    if (data.tipo === 'texto') avisos.texto(data.texto);
    if (data.tipo === 'fin') { this.actual = null; avisos.fin(data.error); }
    if (data.tipo === 'sin-python') {
      this.cerrar();
      avisos.fin('No se pudo cargar Python. Revisa tu conexión a internet e intenta de nuevo.');
    }
  },

  detener() {
    const avisos = this.actual;
    this.cerrar();
    if (avisos) avisos.fin('Programa detenido.');
  },

  cerrar() {
    if (this.hilo) this.hilo.terminate();
    this.hilo = null;
    this.actual = null;
  }
};

function crearEditor({ codigo = '', entradas, nombre, alCambiar }) {
  const pintado = crear('pre', { ariaHidden: 'true' });
  const area = crear('textarea', { value: codigo, spellcheck: false, ariaLabel: nombre, title: 'Ctrl + Enter ejecuta. Esc y luego Tab sale del editor.' });
  area.setAttribute('autocapitalize', 'off');
  area.setAttribute('autocomplete', 'off');
  const ejecutar = crear('button', { type: 'button', className: 'principal', textContent: 'Ejecutar' });
  const detener = crear('button', { type: 'button', textContent: 'Detener', hidden: true });
  const restaurar = crear('button', { type: 'button', textContent: 'Restaurar', hidden: true });
  const estado = crear('span', { className: 'estado' });
  estado.setAttribute('role', 'status');
  const salida = crear('pre', { className: 'salida', hidden: true, tabIndex: 0, ariaLabel: 'Salida del programa' });
  const campo = crear('textarea', { rows: Math.max(2, (entradas || '').split('\n').length), value: entradas || '', spellcheck: false });
  const cuadro = crear('label', { className: 'entradas' }, 'Entradas para input(), una por línea', campo);
  const original = codigo;

  function pintar() {
    pintado.innerHTML = colorear(area.value);
    cuadro.hidden = entradas === undefined && !/\binput\s*\(/.test(area.value);
    restaurar.hidden = !original || area.value === original;
  }

  function insertar(texto) {
    area.setRangeText(texto, area.selectionStart, area.selectionEnd, 'end');
    area.dispatchEvent(new Event('input'));
  }

  function correr() {
    salida.textContent = '';
    salida.hidden = false;
    ejecutar.disabled = true;
    detener.hidden = false;
    Python.ejecutar(area.value, campo.value, {
      estado: t => { estado.textContent = t; },
      texto: t => { salida.append(t); salida.scrollTop = salida.scrollHeight; },
      fin: error => {
        ejecutar.disabled = false;
        detener.hidden = true;
        estado.textContent = error ? 'Terminó con un aviso' : 'Listo';
        if (error) salida.append(crear('span', { className: 'fallo', textContent: error }));
        else if (!salida.textContent) salida.textContent = 'El programa terminó sin mostrar nada. Usa print para ver resultados.';
      }
    });
  }

  let salirConTab = false;
  area.addEventListener('keydown', e => {
    if (e.key === 'Escape') { salirConTab = true; return; }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!ejecutar.disabled) correr();
    } else if (e.key === 'Tab' && !e.shiftKey && !salirConTab) {
      e.preventDefault();
      insertar('    ');
    } else if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      const linea = area.value.slice(0, area.selectionStart).split('\n').pop();
      insertar('\n' + linea.match(/^ */)[0] + (/:\s*(#.*)?$/.test(linea) ? '    ' : ''));
    }
    if (e.key !== 'Shift') salirConTab = false;
  });
  area.addEventListener('input', () => { pintar(); if (alCambiar) alCambiar(area.value); });
  area.addEventListener('scroll', () => { pintado.scrollLeft = area.scrollLeft; pintado.scrollTop = area.scrollTop; });
  ejecutar.onclick = correr;
  detener.onclick = () => Python.detener();
  restaurar.onclick = () => { area.value = original; pintar(); };
  pintar();

  return crear('div', { className: 'editor' },
    crear('div', { className: 'codigo' }, pintado, area),
    cuadro,
    crear('div', { className: 'controles' }, ejecutar, detener, restaurar, estado),
    salida);
}
