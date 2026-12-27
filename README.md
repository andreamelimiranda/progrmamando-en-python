# Programando en Python

Curso gratuito de Python en español, desde cero. Se usa directamente en el navegador, sin instalar nada.

**[Abrir el curso](https://andreamelimiranda.github.io/progrmamando-en-python/)**

## Qué incluye

- 12 módulos con explicaciones breves y ejemplos que se pueden editar y ejecutar.
- 36 ejercicios con pista y solución.
- 36 preguntas de repaso con explicación.
- Buscador, modo oscuro y registro del avance. El avance y las respuestas se guardan solo en tu navegador.

## Módulos

1. Introducción
2. Números y cadenas
3. Decisiones
4. Bucles
5. Funciones
6. Listas
7. Archivos y excepciones
8. Conjuntos y diccionarios
9. Objetos y clases
10. Herencia
11. Recursión
12. Ordenamiento y búsqueda

## Cómo está hecho

Es una página estática, sin compilación ni dependencias que instalar.

| Archivo | Contenido |
| --- | --- |
| `js/modulos.js` | Los textos, ejemplos, ejercicios y preguntas |
| `js/app.js` | La navegación y el avance |
| `js/editor.js` | El editor de código |
| `js/ejecutor.js` | Ejecuta Python con [Pyodide](https://pyodide.org) |
| `css/estilos.css` | El diseño |

Para corregir o agregar contenido basta con editar `js/modulos.js`.

Para probarlo en tu computador, abre una terminal en esta carpeta, ejecuta `python -m http.server` y visita `http://localhost:8000`.
